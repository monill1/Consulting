import { checklist } from '@/data/minimal-site'
import { site } from '@/data/site'

export const dynamic = 'force-static'

export function GET() {
  const list = checklist.map(([title, body], index) => `${index + 1}. [ ] ${title}\n   ${body}`).join('\n\n')
  return new Response(`${site.name}\nAI readiness checklist\n\n${list}\n`, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Content-Disposition': 'attachment; filename="ai-readiness-checklist.txt"',
    },
  })
}
