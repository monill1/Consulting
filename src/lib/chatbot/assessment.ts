import { enquiryLink, industries, services } from '@/data/consulting'
import type { BotReply } from './engine'

export const assessmentStarter = 'Start a business assessment'
const challenges = [
  { label: 'Manual work and documents', match: /manual|document|invoice|paper|repetit|approval|rekey|automat|data entry/, interest: 'automation', pilot: 'Automate one document or approval workflow with a human review queue.', metrics: 'time per item, correction rate, and exceptions that need review' },
  { label: 'Knowledge and customer support', match: /knowledge|customer|support|answer|polic|help.?desk|faq|chatbot|sop/, interest: 'assistants', pilot: 'Test a source-grounded assistant on a small set of support or policy questions.', metrics: 'answer accuracy, resolution time, and correct handoffs' },
  { label: 'Reporting and forecasting', match: /report|forecast|dashboard|analytics|inventory|insight|predict/, interest: 'reporting', pilot: 'Bring one recurring report into a single view and reconcile it against the source data.', metrics: 'report preparation time, data freshness, and reconciliation errors' },
  { label: 'Training and AI adoption', match: /train|staff|adoption|onboard|workforce|employee|coach|upskill/, interest: 'training', pilot: 'Run a role-based workshop using representative tasks and a checklist for checking AI outputs.', metrics: 'task accuracy, time to proficiency, and adoption' },
  { label: 'Connecting tools and data', match: /connect|integrat|api|sync|erp|crm|spreadsheet|systems/, interest: 'custom', pilot: 'Prototype one handoff between systems using a limited dataset and explicit exception handling.', metrics: 'transfer accuracy, time saved per handoff, and failed transfers' },
  { label: 'Choosing where to start', match: /priorit|strategy|start|strategic|unsure|not sure/, interest: 'strategy', pilot: 'Map a few recurring workflows, estimate the effort and cost, and select one measurable opportunity.', metrics: 'current workload, implementation effort, and improvement against a baseline' },
] as const

export type AssessmentState =
  | { step: 'industry' }
  | { step: 'challenge'; industry?: string }
  | { step: 'systems'; industry?: string; interest?: string }

export function assessmentReply(input: string, state?: AssessmentState): { reply: BotReply; state?: AssessmentState } | undefined {
  if (input === assessmentStarter.toLowerCase() || /^(how (could|can) ai help my business|assess my business)$/.test(input)) {
    return {
      state: { step: 'industry' },
      reply: {
        text: 'Let’s find a workflow worth testing. I’ll ask about your industry, your biggest bottleneck, and the tools involved. Please leave out names, credentials, and confidential details.\n\n**What industry are you in?**',
        suggestions: [...industries.map(industry => industry.name), 'Other industry'],
      },
    }
  }

  if (!state) return
  if (/^(stop|cancel|end assessment|exit assessment)$/.test(input)) {
    return { reply: { text: 'Assessment ended. You can ask a question or start again.', suggestions: [assessmentStarter, 'What services do you offer?'] } }
  }

  if (state.step === 'industry') {
    const industry = industries.find(item => item.name.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/ +/g, ' ') === input)
      ?? industries.find(item => input.includes(item.id))
    return {
      state: { step: 'challenge', industry: industry?.id },
      reply: {
        text: industry ? `**What would you like to improve first in ${industry.name}?**` : '**What would you like to improve first?**',
        suggestions: challenges.map(item => item.label),
      },
    }
  }

  if (state.step === 'challenge') {
    const challenge = challenges.find(item => item.label.toLowerCase() === input)
      ?? challenges.find(item => item.match.test(input))
    return {
      state: { step: 'systems', industry: state.industry, interest: challenge?.interest },
      reply: {
        text: '**What tools are involved today?** A broad description such as spreadsheets, an ERP, a CRM, or a help desk is enough.',
        suggestions: ['Spreadsheets and email', 'ERP or accounting software', 'CRM or help desk', 'Mostly manual', 'Not sure'],
      },
    }
  }

  const industry = industries.find(item => item.id === state.industry)
  const challenge = challenges.find(item => item.interest === state.interest) ?? challenges[5]
  const service = services.find(item => item.id === challenge.interest)!
  const start = /manual|spreadsheet|email|not sure/.test(input)
    ? 'Start with a small set of representative records or tasks and agree how a person will review exceptions.'
    : 'Start with a read-only sample or sandbox and confirm what access and approvals an integration would need.'
  return {
    reply: {
      text: `**Suggested starting point: ${service.title}**\n\n${challenge.pilot}\n\n${start}\n\n${industry ? `**Another opportunity in ${industry.name}:** ${industry.pilot}\n\n` : ''}**Measure:** ${challenge.metrics}.\n\nA discovery call can confirm whether this is a good fit for your workflow. [Request a discovery call](${enquiryLink('chat', service.id)}).`,
      suggestions: ['How does a pilot project work?', 'How much does it cost?', assessmentStarter],
    },
  }
}
