export const homeTitle = 'We automate document‑heavy operations — and train your team to run them.'
export const homeDescription = 'AI strategy, implementation, and workforce training for finance and operations teams. Start with one workflow, measure it, then scale.'

export const servicePages = [
  {
    slug: 'automate', name: 'Automate', title: 'Spend less time rekeying invoices.',
    summary: 'Turn incoming documents into structured records your team can review and use.',
    bullets: ['Capture key fields', 'Flag exceptions for review', 'Send approved records to your systems'],
    details: [
      ['Start with a document you see every day', 'Choose one stream such as supplier invoices or intake forms. We look at how the documents arrive, which fields get rekeyed, and who handles exceptions.'],
      ['Keep a reviewer in control', 'Extract the fields into a review queue. Show the source alongside each record, flag missing or inconsistent values, and route approved records into the next system.'],
      ['Measure the change', 'Compare review time, correction rate, and missed exceptions with the current workflow before deciding whether to expand.'],
    ],
  },
  {
    slug: 'build', name: 'Build', title: 'Find answers and move work forward.',
    summary: 'Give teams assistants and tools that work with the systems they already use.',
    bullets: ['Answers with sources', 'Agents with approval steps', 'ERP, CRM, and API integrations'],
    details: [
      ['Start with a question or a handoff', 'Pick a recurring question that has an authoritative source, or a handoff that regularly stalls between systems.'],
      ['Build around existing access', 'An assistant can search approved documents and cite its sources. A connected workflow can prepare the next action for approval without giving every user broader access.'],
      ['Check the answers and the handoffs', 'Compare answers with a reviewed set of examples. Check permissions, escalation, and how people recover when a system is unavailable.'],
    ],
  },
  {
    slug: 'train', name: 'Train', title: 'Help your team use AI with confidence.',
    summary: 'Teach people to use AI in their own roles and verify the results before relying on them.',
    bullets: ['Practice on real tasks', 'Check outputs and escalate errors', 'Coach and track adoption'],
    details: [
      ['Practice by role', 'Finance staff can review captured invoice fields, operations teams can test an SOP assistant, and managers can practice reviewing exceptions.'],
      ['Write down what good looks like', 'Create a short checklist for source checks, sensitive data, and when to escalate. Use it in guided tasks and follow-up practice.'],
      ['See what people can do independently', 'Review task accuracy, how often people need help, and whether the workflow is still in use after the training.'],
    ],
  },
] as const

export const discoverySteps = [
  ['Discovery', 'Choose one workflow and agree on the baseline.'],
  ['Pilot', 'Test it with the people who use it and measure the change.'],
  ['Rollout', 'Connect the tools, train the team, and hand over ownership.'],
] as const

export const docuFig = {
  title: 'From invoices to records you can use.',
  description: 'DocuFig turns business documents into structured records, traceable answers, and invoice views.',
  image: '/projects/docufig/document-extraction.webp',
  imageAlt: 'DocuFig document workspace with an Add Source control for PDFs, images, and spreadsheets.',
  problem: 'Invoice details are often retyped, and supporting files are scattered.',
  built: 'DocuFig captures fields, answers questions with sources, and tracks invoices.',
  result: 'Teams can review source documents and invoice records in one workspace.',
}

export const faqs = [
  ['What happens on the discovery call?', 'We spend 30 minutes identifying one workflow worth automating and what it would take to test it.'],
  ['How much does an engagement cost?', 'We agree on the scope and price before any paid work starts. A focused pilot gives us a clear boundary for the first quote.'],
  ['Can you work with our existing systems?', 'Yes. We start with the tools you already use and check what data, access, and integrations are actually needed.'],
  ['How do you handle sensitive data?', 'We agree where data can be processed, who can access it, and which actions require human approval before a pilot starts.'],
] as const

export const checklist = [
  ['Choose one workflow', 'Name the task, its owner, and the next person or system that receives the output.'],
  ['Collect representative examples', 'Include ordinary inputs and exceptions. Remove sensitive information before sharing samples outside approved systems.'],
  ['Measure today’s work', 'Record the current time per item, correction rate, and how often work needs to be handed back.'],
  ['Set a review rule', 'Decide what a person must check, what triggers escalation, and who can approve records or actions.'],
  ['Check access and integration', 'Identify the systems involved, the people who can grant access, and a safe place to run the pilot.'],
  ['Agree when to expand', 'Choose the improvement the pilot must show and who will own it if it goes live.'],
] as const

export const indexablePaths = ['/services/automate', '/services/build', '/services/train', '/work/docufig', '/checklist', '/insights', '/insights/choose-your-first-workflow', '/privacy', '/terms']
