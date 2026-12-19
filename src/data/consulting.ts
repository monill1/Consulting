export const services = [
  { id: 'strategy', title: 'AI Strategy', text: 'Decide where AI can help and what to try first.', offerings: ['Workflow review', 'Costs and expected benefits', 'Plan for getting started'] },
  { id: 'automation', title: 'Workflow Automation', text: 'Cut repetitive data entry and manual handoffs.', offerings: ['Document and invoice processing', 'Approvals and exceptions', 'Workflows across apps'] },
  { id: 'assistants', title: 'AI Assistants & Agents', text: 'Find answers in company documents and carry out approved tasks.', offerings: ['Answers linked to sources', 'AI agents with approval steps', 'Support with human handoff'] },
  { id: 'reporting', title: 'Data & Reporting', text: 'Bring your data together so you can spot changes sooner.', offerings: ['Dashboards', 'Demand forecasts', 'Recurring reports'] },
  { id: 'training', title: 'Team AI Training', text: 'Help staff use AI in daily work and check the results.', offerings: ['Onboarding practice', 'Training by role', 'Coaching and usage reviews'] },
  { id: 'custom', title: 'Custom AI & Integrations', text: 'Build AI tools that work with your existing systems.', offerings: ['Custom apps and prototypes', 'ERP, CRM, and API integrations', 'Launch and ongoing support'] },
] as const

export const engagementFormats = [
  { title: 'AI Discovery & Assessment', format: 'Scoped project', text: 'Get a prioritized plan for where to use AI.' },
  { title: 'Corporate AI Training', format: 'Workshop or recurring program', text: 'Practice real tasks and give managers a coaching plan.' },
  { title: 'AI Implementation', format: 'Milestone-based project', text: 'Get a tested solution connected to your systems.' },
  { title: 'Ongoing AI Advisory', format: 'Monthly engagement', text: 'Review usage, reliability, and costs each month.' },
] as const

export const industries = [
  { id: 'manufacturing', name: 'Manufacturing', text: 'Track production, process invoices, and guide shop-floor tasks.', pilot: 'Route invoice exceptions for review or automate the weekly production report.' },
  { id: 'accounting', name: 'Finance & Accounting', text: 'Capture invoice data and reconcile payments.', pilot: 'Extract invoice fields and send uncertain entries to a reviewer before posting.' },
  { id: 'professional', name: 'Professional Services', text: 'Route client requests and find internal guidance.', pilot: 'Build an assistant that cites approved policies and flags gaps for an owner to review.' },
  { id: 'logistics', name: 'Logistics & Supply Chain', text: 'Process orders and spot shipment delays.', pilot: 'Summarize shipment exceptions from order and carrier records in one queue.' },
  { id: 'retail', name: 'Retail & Commerce', text: 'Track stock and answer common customer questions.', pilot: 'Answer routine order questions using current policies and hand exceptions to support.' },
  { id: 'technology', name: 'Technology & SaaS', text: 'Add AI features to existing products.', pilot: 'Test a source-grounded support assistant on common product questions.' },
] as const

export const workforceExamples = [
  ['New hires', 'Practice common tasks before doing them alone.'],
  ['Sales', 'Research accounts and draft follow-ups.'],
  ['Finance', 'Check invoice data and flag mismatches.'],
  ['HR', 'Find policies and prepare onboarding guides.'],
  ['Operations', 'Find work instructions and handle exceptions.'],
  ['Managers and leaders', 'Set AI rules and track usage and accuracy.'],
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
    ['Business challenge', 'New hires rely on senior staff for routine policy questions.'],
    ['Proposed solution', 'An assistant finds the right policy and gives staff practice cases.'],
    ['Implementation', 'Practice a late-order reply using a cited policy. A manager checks the response.'],
    ['Potential business value', 'Faster onboarding and fewer interruptions for senior staff.'],
    ['Success metrics', 'Time to work independently and accuracy of replies.'],
  ],
  'pizza-sales': [
    ['Business challenge', 'Managers manually combine sales figures.'],
    ['Proposed solution', 'One dashboard for revenue, orders, and product sales.'],
    ['Implementation', 'Check totals against the source and assign a report owner.'],
    ['Potential business value', 'Less time preparing reports and earlier visibility into changes.'],
    ['Success metrics', 'Report preparation time, data freshness, and errors.'],
  ],
  'lead-scoring': [
    ['Business challenge', 'Sales teams have more enquiries than time to follow up.'],
    ['Proposed solution', 'Rank leads so staff can decide who to contact first.'],
    ['Implementation', 'Test the ranking against the current queue and check which leads it misses.'],
    ['Potential business value', 'Faster follow-up on promising enquiries.'],
    ['Success metrics', 'Time to first contact, conversion, and missed qualified leads.'],
  ],
}
