export const services = [
  { id: 'strategy', title: 'AI Strategy & Roadmap', outcome: 'Know exactly where AI will pay off, and where it won’t.', text: 'We review how your team works, score each opportunity on value, effort, and risk, and turn the best ones into a phased plan with a budget and clear success measures.', offerings: ['AI readiness and workflow assessment', 'Opportunity scoring and ROI estimate', 'Build, buy, or skip recommendations'], deliverable: 'A prioritized roadmap with your first pilot fully scoped.' },
  { id: 'automation', title: 'Workflow Automation', outcome: 'Take repetitive, rule-based work off your team’s plate.', text: 'AI reads documents and emails, pulls out the details, checks them against your records, and routes exceptions to the right person, so staff only handle what needs judgment.', offerings: ['Invoice, form, and document processing', 'Data entry between apps and systems', 'Approvals and exception routing'], deliverable: 'A tested workflow running on your real data, with a human review step.' },
  { id: 'assistants', title: 'AI Assistants & Knowledge Search', outcome: 'Instant answers from your own documents, with sources attached.', text: 'Assistants that search your policies, manuals, and product information (retrieval-augmented generation, or RAG) and answer staff or customers with a link to the exact source.', offerings: ['Internal knowledge assistants', 'Customer support assistants with human handoff', 'Source citations and access controls'], deliverable: 'An assistant tested on your real questions, with measured answer accuracy.' },
  { id: 'custom', title: 'AI Agents & Integrations', outcome: 'Multi-step work done for you, with approval gates where it matters.', text: 'Agents that look things up, use your tools, and prepare actions across your CRM, ERP, inbox, or helpdesk. They stop for a person’s approval before anything important happens.', offerings: ['Task agents with approval steps', 'CRM, ERP, helpdesk, and API integrations', 'Logging, limits, and manual fallback'], deliverable: 'A working agent connected to your systems, with guardrails and documentation.' },
  { id: 'reporting', title: 'Data, Analytics & Reporting', outcome: 'One trusted view of the business, updated automatically.', text: 'We bring scattered spreadsheets and systems together, automate recurring reports, and add forecasting where your data supports it, with AI summaries that explain what changed.', offerings: ['Dashboards and automated reporting', 'Forecasting and predictive models', 'AI summaries of what changed and why'], deliverable: 'Live dashboards and reports your team no longer has to build by hand.' },
  { id: 'training', title: 'Team Training & AI Adoption', outcome: 'Teams that use AI confidently and know how to check it.', text: 'Hands-on, role-based training on the tasks each team actually does. People learn to use AI, spot its mistakes, and work safely, while managers get a way to track adoption.', offerings: ['Role-based workshops and practice scenarios', 'Leadership briefings and safe-use policy', 'Adoption tracking and follow-up coaching'], deliverable: 'Trained staff, a usage policy, and an adoption scorecard.' },
] as const

export const engagementFormats = [
  { title: 'AI Discovery & Assessment', format: 'Fixed-scope review', text: 'We map one or more workflows, measure today’s baseline, and score where AI fits.', bestFor: 'Teams unsure where to start', outcome: 'Roadmap and a scoped first pilot' },
  { title: 'Pilot Project', format: 'Fixed scope, agreed acceptance criteria', text: 'We build a small working version, test it on real examples, and compare it with how you work today.', bestFor: 'One clear, repetitive problem', outcome: 'Working pilot and measured results' },
  { title: 'Implementation', format: 'Milestone-based project', text: 'We connect the proven solution to your systems, add review steps, document it, and train your team.', bestFor: 'A pilot that passed its measures', outcome: 'A production solution and handover' },
  { title: 'Ongoing Advisory & Training', format: 'Monthly or per workshop', text: 'We review accuracy, adoption, and costs, run training, and plan the next workflow to improve.', bestFor: 'Keeping AI useful as you grow', outcome: 'Regular reviews and a living roadmap' },
] as const

export const aiStats = [
  { value: 88, suffix: '%', label: 'of organizations now use AI in at least one business function.', source: 'McKinsey, State of AI 2025', url: 'https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai-2025' },
  { value: 33, suffix: '%', label: 'say they are actually scaling AI across the organization. The rest are still experimenting.', source: 'McKinsey, State of AI 2025', url: 'https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai-2025' },
  { value: 95, suffix: '%', label: 'of organizations studied saw no measurable return from their generative AI pilots.', source: 'MIT NANDA, The GenAI Divide 2025', url: 'https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/' },
  { value: 36, suffix: '%', label: 'of employees feel they have had enough training to use AI well.', source: 'BCG, AI at Work 2025', url: 'https://www.bcg.com/publications/2025/ai-at-work-momentum-builds-but-gaps-remain' },
] as const

export const stallReasons = [
  ['Started with a tool, not a problem', 'We start from one costly workflow and measure it first.'],
  ['Never connected to real systems', 'We build into the tools your team already uses.'],
  ['Nobody was trained to use it', 'We train every role on its own day-to-day tasks.'],
  ['No way to tell if it worked', 'We agree pass/fail measures before we build.'],
] as const

export const useCases = [
  { id: 'finance', name: 'Finance', icon: 'receipt', problem: 'Invoices arrive as PDFs and emails, and someone types every line into the accounting system.', today: ['Download each invoice', 'Type vendor, amounts, and dates', 'Match it to a purchase order by hand', 'Chase approvals over email'], withAi: ['AI reads every invoice as it arrives', 'Fields are extracted and matched to the PO', 'Mismatches are flagged with the reason', 'Finance reviews and approves in one click'], measures: ['Time per invoice', 'Field accuracy', 'Exceptions caught'] },
  { id: 'support', name: 'Customer support', icon: 'headset', problem: 'Agents answer the same questions all day and search several systems to find the right policy.', today: ['Read the ticket', 'Search the policy wiki and order system', 'Write a reply from scratch', 'Escalate when unsure'], withAi: ['Ticket is classified and prioritized', 'Order and policy details are pulled in', 'A reply is drafted with the source linked', 'Agent checks, edits, and sends'], measures: ['First response time', 'Answer accuracy', 'Tickets resolved per agent'] },
  { id: 'sales', name: 'Sales', icon: 'trending', problem: 'Reps spend hours researching accounts and writing follow-ups instead of talking to buyers.', today: ['Research each lead manually', 'Guess who to call first', 'Write every follow-up email', 'Update the CRM afterwards'], withAi: ['Leads are scored and ranked', 'An account brief is ready before the call', 'Follow-ups are drafted for the rep to review', 'CRM notes are logged automatically'], measures: ['Time to first contact', 'Meetings booked', 'CRM completeness'] },
  { id: 'operations', name: 'Operations', icon: 'boxes', problem: 'Weekly reports are stitched together from spreadsheets, and problems are noticed days late.', today: ['Export data from each system', 'Copy it into a spreadsheet', 'Fix totals that don’t match', 'Email the report on Monday'], withAi: ['Data syncs from every system nightly', 'Totals are reconciled and checked', 'AI summarizes what changed and why', 'Alerts fire as soon as something drifts'], measures: ['Report prep time', 'Data freshness', 'Issues caught early'] },
  { id: 'hr', name: 'HR & onboarding', icon: 'users', problem: 'New hires rely on busy colleagues to find policies and learn how things are done.', today: ['Hand over a folder of documents', 'Shadow a senior colleague', 'Ask the same questions repeatedly', 'Learn exceptions the hard way'], withAi: ['An assistant answers from approved policies', 'Practice scenarios mirror real tasks', 'Managers see progress on each skill', 'Gaps in documentation are flagged'], measures: ['Time to proficiency', 'Questions to colleagues', 'Policy accuracy'] },
  { id: 'legal', name: 'Contracts & compliance', icon: 'scale', problem: 'Reviewing contracts and checking them against your standards takes hours per document.', today: ['Read the full contract', 'Compare clauses to your playbook', 'Note risky terms manually', 'Send to legal for a final view'], withAi: ['Key clauses are extracted and summarized', 'Deviations from your playbook are highlighted', 'Risk notes are drafted with clause links', 'Legal reviews only what was flagged'], measures: ['Review time per contract', 'Clauses missed', 'Turnaround time'] },
] as const

export const faqs = [
  ['Where should we start?', 'With one task your team repeats every week that follows clear rules, such as processing invoices, answering common questions, or building a recurring report. Bring a few sample inputs and we will tell you honestly whether AI, simpler automation, or no change is the right fit.'],
  ['Do we need clean data or an in-house tech team?', 'No. Part of the assessment is checking what data you have and what shape it is in. We build around the tools you already use and hand over documentation your team can maintain.'],
  ['How much does it cost?', 'It depends on the task, data, integrations, and support you need. We agree the scope and a fixed fee before work begins, and we state up front any ongoing software or AI usage costs and who pays them.'],
  ['How long does a project take?', 'We agree a timeline once we have reviewed your workflow and data access. Every engagement starts with a small pilot, so you see working results before committing to a wider rollout.'],
  ['What if the AI makes a mistake?', 'We plan for it. We test on real and messy examples, show sources wherever possible, and agree which steps always need a person’s approval. If a pilot doesn’t meet its measures, we tell you and decide together whether to revise or stop.'],
  ['Is our data safe?', 'We agree up front what data the system may use, where it is stored, who can access it, and how long it is kept. Access follows your existing permissions, and nothing is used beyond what you approve.'],
  ['Will AI replace our staff?', 'Our aim is to remove the repetitive parts of the job so your people spend more time on work that needs judgment. People stay in control of decisions, and we train them to use and check AI confidently.'],
  ['Do you work with clients outside India?', 'Yes. We are based in Ahmedabad, India, and work with clients internationally, remotely or on-site when needed.'],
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
