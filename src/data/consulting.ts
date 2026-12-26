export const services = [
  { id: 'strategy', title: 'Find your starting point', text: 'Choose a useful first project with a clear goal, budget, and plan.', offerings: ['Workflow review', 'Costs and expected benefits', 'Plan for getting started'] },
  { id: 'automation', title: 'Automate repetitive work', text: 'Read invoices, move data between apps, and send items for approval.', offerings: ['Document and invoice processing', 'Approvals and exceptions', 'Workflows across apps'] },
  { id: 'assistants', title: 'Build an AI assistant', text: 'Help staff find answers in company documents, with links to the source.', offerings: ['Answers linked to sources', 'AI agents with approval steps', 'Support with human handoff'] },
  { id: 'reporting', title: 'Make reporting easier', text: 'Bring scattered data into one dashboard and automate recurring reports.', offerings: ['Dashboards', 'Demand forecasts', 'Recurring reports'] },
  { id: 'training', title: 'Train your team', text: 'Practice everyday tasks with AI and learn how to check its answers.', offerings: ['Onboarding practice', 'Training by role', 'Coaching and usage reviews'] },
  { id: 'custom', title: 'Connect your tools', text: 'Add AI to the software your team already uses.', offerings: ['Custom apps and prototypes', 'ERP, CRM, and API integrations', 'Launch and ongoing support'] },
] as const

export const deliveryStages = [
  { title: 'Choose one task', text: 'Review how you work and agree what success looks like.', deliverable: 'A clear project plan.' },
  { title: 'Test a small version', text: 'Try real examples. Compare time, accuracy, and cost with today.', deliverable: 'A working pilot and measured results.' },
  { title: 'Put it to work', text: 'Connect your tools, train your team, and review performance.', deliverable: 'A working solution, training, and handover.' },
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
