import { countEvent, enquiryReady, eventSchema, readSubmission } from '@/lib/enquiries'

export async function POST(request: Request) {
  try {
    const event = eventSchema.safeParse(await readSubmission(request))
    if (!event.success) return new Response(null, { status: 400 })
    if (enquiryReady) await countEvent(event.data, request)
    return new Response(null, { status: 204 })
  } catch (error) {
    if (error instanceof Response) return error
    return new Response(null, { status: 503 })
  }
}
