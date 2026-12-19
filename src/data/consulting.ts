export const services = [
  { id: 'strategy', title: 'AI Strategy & Transformation', text: 'Identify where AI can remove bottlenecks, assess the costs and benefits, and turn the strongest opportunities into a phased roadmap.', offerings: ['AI readiness and workflow assessment', 'Opportunity and ROI evaluation', 'Prioritized adoption roadmap'] },
  { id: 'automation', title: 'Intelligent Automation', text: 'Reduce rekeying, manual handoffs, and delays across finance, sales, and operations.', offerings: ['Document and invoice processing', 'Approvals and exception routing', 'Multi-step workflows across systems'] },
  { id: 'assistants', title: 'Generative AI & AI Agents', text: 'Give teams assistants that can find answers in company knowledge and carry out approved tasks with clear escalation rules.', offerings: ['Source-grounded knowledge assistants', 'AI agents with approval steps', 'Customer support and human handoff'] },
  { id: 'reporting', title: 'Data Intelligence & Analytics', text: 'Bring disconnected data together so teams can spot changes, forecast demand, and make decisions sooner.', offerings: ['Business intelligence dashboards', 'Forecasting and predictive analytics', 'Recurring and AI-assisted reporting'] },
  { id: 'training', title: 'Workforce Enablement & AI Adoption', text: 'Help new hires learn core tasks, employees use AI in their own workflows, and managers coach and track adoption.', offerings: ['Scenario-based onboarding', 'Role-specific training and leadership workshops', 'Output checks and adoption reviews'] },
  { id: 'custom', title: 'Custom AI Solutions & Integration', text: 'Build and deploy AI applications that fit your business processes and connect to the systems you already use.', offerings: ['Custom applications and prototypes', 'ERP, CRM, and API integrations', 'Deployment, documentation, and ongoing support'] },
] as const

export const engagementFormats = [
  { title: 'AI Discovery & Assessment', format: 'Scoped project', text: 'Assess readiness, prioritize opportunities, and walk away with a roadmap.' },
  { title: 'Corporate AI Training', format: 'Workshop or recurring program', text: 'Practice with role-specific scenarios and give managers a way to coach and measure adoption.' },
  { title: 'AI Implementation', format: 'Milestone-based project', text: 'Build a pilot, validate it against agreed measures, and integrate it into daily work.' },
  { title: 'Ongoing AI Advisory', format: 'Monthly engagement', text: 'Review reliability, adoption, and costs, then prioritize the next improvements.' },
] as const

export const industries = [
  { id: 'manufacturing', name: 'Manufacturing', text: 'Production reporting, invoice processing, and guided SOPs on the shop floor.', pilot: 'Route invoice exceptions for review or automate the weekly production report.' },
  { id: 'accounting', name: 'Finance & Accounting', text: 'Invoice extraction, reconciliation, and payables reporting.', pilot: 'Extract invoice fields and send uncertain entries to a reviewer before posting.' },
  { id: 'professional', name: 'Professional Services', text: 'Search internal knowledge, route client intake, and onboard employees.', pilot: 'Build an assistant that cites approved policies and flags gaps for an owner to review.' },
  { id: 'logistics', name: 'Logistics & Supply Chain', text: 'Order processing, shipment exceptions, and demand forecasting.', pilot: 'Summarize shipment exceptions from order and carrier records in one queue.' },
  { id: 'retail', name: 'Retail & Commerce', text: 'Inventory visibility, sales reporting, and customer support.', pilot: 'Answer routine order questions using current policies and hand exceptions to support.' },
  { id: 'technology', name: 'Technology & SaaS', text: 'AI features, support assistants, and product integrations.', pilot: 'Test a source-grounded support assistant on common product questions.' },
] as const

export const workforceExamples = [
  ['New hires', 'Practice common tasks with guided scenarios and coaching.'],
  ['Sales', 'Research accounts and draft follow-ups for review.'],
  ['Finance', 'Review extracted invoice fields and resolve reconciliation exceptions.'],
  ['HR', 'Find approved policies and prepare role-specific onboarding material.'],
  ['Operations', 'Use SOP assistants and flag workflow exceptions.'],
  ['Managers and leaders', 'Set safe-use rules and track adoption, task accuracy, and time to proficiency.'],
] as const

export const enquiryInterests = [
  ...services.map(({ id, title }) => ({ id, title })),
  { id: 'docufig', title: 'DocuFig product demo' },
  { id: 'unsure', title: 'Help choosing a starting point' },
]

export const enquirySources = ['contact', 'hero', 'approach', 'chat', 'docufig', 'services', 'navigation'] as const
export type EnquirySource = (typeof enquirySources)[number]

export function enquiryLink(source: EnquirySource, interest?: string) {
  return `/?via=${source}${interest ? `&interest=${interest}` : ''}#contact`
}

export const useCaseDetails: Record<string, readonly [string, string][]> = {
  'team-onboarding': [
    ['Business challenge', 'New support hires depend on experienced colleagues to find policies and handle exceptions.'],
    ['Proposed solution', 'An onboarding assistant retrieves approved guidance and presents realistic practice scenarios.'],
    ['Implementation', 'Start with late-order cases. The assistant cites the relevant policy, a colleague demonstrates how to check the reply, and managers review practice cases before sign-off.'],
    ['Potential business value', 'Shorter onboarding, fewer interruptions for experienced staff, and more consistent customer replies.'],
    ['Success metrics', 'Time to proficiency, policy accuracy, scenario completion, and employee adoption.'],
  ],
  'pizza-sales': [
    ['Business challenge', 'Managers spend time assembling sales figures from different records and may discover changes late.'],
    ['Proposed solution', 'A single operations dashboard for revenue, order volume, and product performance.'],
    ['Implementation', 'Use SQL to define and reconcile measures, then publish the Power BI report and agree who owns refreshes and exceptions.'],
    ['Potential business value', 'Less manual report preparation and earlier visibility into changes worth investigating.'],
    ['Success metrics', 'Time spent preparing reports, freshness of the data, reconciliation errors, and dashboard adoption.'],
  ],
  'lead-scoring': [
    ['Business challenge', 'A sales team receives more enquiries than it can follow up with at the same speed.'],
    ['Proposed solution', 'A lead score helps staff decide who to contact first while leaving the final decision with the team.'],
    ['Implementation', 'The example uses historical education-sector data. A pilot would compare a logistic regression model with the current queue on held-out data and review how the score treats different groups.'],
    ['Potential business value', 'Faster follow-up on high-priority enquiries and more consistent triage.'],
    ['Success metrics', 'Time to first contact, conversion among prioritized leads, and qualified prospects ranked too low.'],
  ],
}
