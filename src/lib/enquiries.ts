import { createHmac } from 'node:crypto'
import { z } from 'zod'
import { enquiryInterests, enquirySources } from '@/data/consulting'
import { site } from '@/data/site'

export const channels = ['direct', 'search', 'social', 'email', 'campaign', 'referral'] as const
const id = z.uuid()
export const enquirySchema = z.object({
  id,
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().max(254).pipe(z.email()),
  company: z.string().trim().min(1).max(160),
  interest: z.string().refine(value => enquiryInterests.some(item => item.id === value)),
  message: z.string().trim().min(10).max(2500),
  source: z.enum(enquirySources),
  channel: z.enum(channels),
  website: z.string().max(250).optional(),
})
export const eventSchema = z.object({ id, event: z.enum(['visit', 'booking-click']), channel: z.enum(channels) })

type Enquiry = Omit<z.infer<typeof enquirySchema>, 'website'>
export const enquiryReady = Boolean(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN && process.env.CONSULTING_RATE_SECRET)
const prefix = 'consulting:v1'
const day = () => new Date().toISOString().slice(0, 10)
const retention = 180 * 86400

export async function readSubmission(request: Request) {
  const requestUrl = new URL(request.url)
  const origin = request.headers.get('origin')
  const expectedHost = request.headers.get('host') ?? requestUrl.host
  const expectedProtocol = process.env.VERCEL ? 'https:' : requestUrl.protocol
  const fetchSite = request.headers.get('sec-fetch-site')
  if ((origin && origin !== `${expectedProtocol}//${expectedHost}`) || fetchSite === 'cross-site' || fetchSite === 'same-site') {
    throw new Response(null, { status: 403 })
  }
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') {
    throw new Response(null, { status: 415 })
  }
  const reader = request.body?.getReader()
  if (!reader) throw new Response(null, { status: 400 })
  const decoder = new TextDecoder()
  let text = ''
  let bytes = 0
  for (;;) {
    const { value, done } = await reader.read()
    if (done) break
    bytes += value.byteLength
    if (bytes > 16384) {
      await reader.cancel()
      throw new Response(null, { status: 413 })
    }
    text += decoder.decode(value, { stream: true })
  }
  try {
    return JSON.parse(text + decoder.decode()) as unknown
  } catch {
    throw new Response(null, { status: 400 })
  }
}

async function redis(...command: (string | number)[]) {
  const response = await fetch(process.env.UPSTASH_REDIS_REST_URL!, {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(command),
    cache: 'no-store',
    signal: AbortSignal.timeout(4500),
  })
  if (!response.ok) throw new Error(`Storage HTTP ${response.status}`)
  const data: { result: number; error?: string } = await response.json()
  if (data.error || !Number.isInteger(data.result)) throw new Error('Storage command failed')
  return data.result
}

function rateKey(kind: string, value: string) {
  const digest = createHmac('sha256', process.env.CONSULTING_RATE_SECRET!).update(value).digest('hex')
  return `${prefix}:rate:${kind}:${digest}`
}

function clientAddress(request: Request) {
  return (process.env.VERCEL ? request.headers.get('x-vercel-forwarded-for') : null)?.split(',')[0].trim() || 'unknown'
}

const chatLimitScript = `
  for i = 1, 2 do
    local count = redis.call('INCR', KEYS[i])
    if count == 1 then redis.call('EXPIRE', KEYS[i], tonumber(ARGV[i])) end
    if count > tonumber(ARGV[i + 2]) then return 0 end
  end
  return 1
`

export async function allowChatGeneration(request: Request) {
  return (await redis('EVAL', chatLimitScript, 2,
    rateKey('chat-ip', clientAddress(request)), `${prefix}:rate:chat-total`, 3600, 86400, 20, 300)) === 1
}

// Store and count a new enquiry atomically. A repeat ID with edited details is a conflict.
const saveScript = `
  local existing = redis.call('GET', KEYS[1])
  if existing then
    local saved = cjson.decode(existing)
    if saved.fingerprint == ARGV[1] then return 2 end
    return -1
  end
  for i = 2, 3 do
    local count = redis.call('INCR', KEYS[i])
    if count == 1 then redis.call('EXPIRE', KEYS[i], 3600) end
    if count > tonumber(ARGV[i + 3]) then return 0 end
  end
  redis.call('SET', KEYS[1], ARGV[2], 'EX', ARGV[3])
  redis.call('HINCRBY', KEYS[4], ARGV[4], 1)
  redis.call('EXPIRE', KEYS[4], 31536000)
  return 1
`

export async function saveEnquiry(enquiry: Enquiry, request: Request) {
  const fingerprint = createHmac('sha256', process.env.CONSULTING_RATE_SECRET!).update(JSON.stringify(enquiry)).digest('hex')
  const stored = JSON.stringify({ ...enquiry, fingerprint, receivedAt: new Date().toISOString() })
  return redis('EVAL', saveScript, 4, `${prefix}:enquiry:${enquiry.id}`,
    rateKey('submit-ip', clientAddress(request)), rateKey('submit-email', enquiry.email.toLowerCase()),
    `${prefix}:counts:${day()}`, fingerprint, stored, retention,
    `enquiry:${enquiry.source}:${enquiry.channel}`, 12, 3)
}

const eventScript = `
  local count = redis.call('INCR', KEYS[1])
  if count == 1 then redis.call('EXPIRE', KEYS[1], 60) end
  if count > 120 then return 0 end
  if not redis.call('SET', KEYS[2], '1', 'EX', 86400, 'NX') then return 0 end
  redis.call('HINCRBY', KEYS[3], ARGV[1], 1)
  redis.call('EXPIRE', KEYS[3], 31536000)
  return 1
`

export function countEvent(event: z.infer<typeof eventSchema>, request: Request) {
  return redis('EVAL', eventScript, 3, rateKey('event', clientAddress(request)),
    `${prefix}:event:${event.id}`, `${prefix}:counts:${day()}`, `${event.event}:${event.channel}`)
}

export async function sendEnquiryEmails(enquiry: Enquiry) {
  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.CONSULTING_EMAIL_FROM
  if (!apiKey || !from) return

  const title = enquiryInterests.find(item => item.id === enquiry.interest)?.title
  const messages = [
    {
      kind: 'acknowledgement', to: enquiry.email, replyTo: site.email,
      subject: `We received your enquiry | ${site.name}`,
      text: `Thanks for getting in touch with ${site.name}. We received your enquiry and will reply to this address.\n\nReference: ${enquiry.id}`,
    },
    {
      kind: 'notification', to: site.email, replyTo: enquiry.email,
      subject: `New consulting enquiry | ${site.name}`,
      text: `Reference: ${enquiry.id}\nName: ${enquiry.name}\nEmail: ${enquiry.email}\nCompany: ${enquiry.company}\nInterest: ${title}\nSource: ${enquiry.source} / ${enquiry.channel}\n\n${enquiry.message}`,
    },
  ]
  await Promise.all(messages.map(async ({ kind, to, replyTo, subject, text }) => {
    for (let attempt = 0; attempt < 2; attempt += 1) {
      try {
        const response = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json',
            'Idempotency-Key': `consulting/${kind}/${enquiry.id}`,
          },
          body: JSON.stringify({ from, to: [to], reply_to: replyTo, subject, text }),
          signal: AbortSignal.timeout(3500),
        })
        if (response.ok) return
        if (response.status >= 400 && response.status < 500 && response.status !== 429) break
      } catch {
        // Retry the same provider request with the same idempotency key.
      }
    }
    console.error(`Enquiry ${kind} delivery failed`, enquiry.id)
  }))
}
