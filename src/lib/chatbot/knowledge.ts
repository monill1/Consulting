import { consultingProjects, profile } from '@/data/portfolio'

export type KnowledgeEntry = {
  id: string
  /** Short label, also used for suggestion chips. */
  question: string
  /** Other ways a visitor might ask (used for retrieval). */
  alternates: string[]
  /** Strong signal words and phrases. */
  keywords: string[]
  /** Markdown answer. */
  answer: string
  /** Answer for "tell me more". */
  more?: string
  /** ids of related entries, shown as follow-up chips. */
  related: string[]
}

export type BotContext = { businessName: string; email: string }

export function buildKnowledge({ businessName, email }: BotContext): KnowledgeEntry[] {
  const contactLine = `You can reach us through the [contact form](#contact) or by email at [${email}](mailto:${email}).`
  const projectsById = Object.fromEntries(consultingProjects.map(p => [p.id, p]))
  const p = (id: string) => projectsById[id]

  const entries: KnowledgeEntry[] = [
    // ── About the business ─────────────────────────────────────────────
    {
      id: 'about',
      question: 'Who are you?',
      alternates: ['what do you do', 'tell me about your company', 'what is this business', 'who is behind this', 'about you', 'what kind of consultancy', 'introduce yourself'],
      keywords: ['about', 'company', 'consultancy', 'consultant', 'business', 'who', 'independent', 'agency', 'firm'],
      answer: `**${businessName}** is an independent AI consultancy based in ${profile.location}.\n\nWe help businesses decide where AI can help, build and test solutions, and train the people who will use them. You might want to answer customer questions faster, make company knowledge easier to find, take repetitive tasks off your team’s plate, or get more from the data you already collect.`,
      more: `We always start by asking what you want to improve and how the work gets done today. From there we can help you **choose a tool**, **build a solution**, or **train your team**: new hires get guided practice, experienced staff learn to use AI and check its work, and managers get clear ways to coach and track progress.`,
      related: ['services', 'approach', 'get-started'],
    },
    {
      id: 'services',
      question: 'What services do you offer?',
      alternates: ['what can you help with', 'how can you help my business', 'list your services', 'what do you offer', 'your offerings', 'what kind of work do you do', 'what solutions'],
      keywords: ['services', 'offer', 'offerings', 'help', 'solutions', 'provide', 'capabilities'],
      answer: `We offer six services:\n\n1. **AI Strategy & Tool Selection**: decide where AI could help and what to test first\n2. **Workflow Automation**: cut repetitive work in sales, support, finance and operations\n3. **AI Assistants & Chatbots**: answers for employees and customers\n4. **Data & Reporting**: dashboards, recurring reports and forecasts\n5. **Employee AI Training**: onboarding, role-based workshops, checking AI outputs\n6. **Custom Solutions & Integrations**: tools that connect to the systems you already use\n\nWhich one sounds closest to what you need?`,
      related: ['strategy', 'automation', 'assistants', 'reporting', 'training', 'custom'],
    },
    {
      id: 'strategy',
      question: 'Tell me about AI strategy & tool selection',
      alternates: ['where should we use ai', 'which ai tool should i use', 'help me choose a tool', 'ai roadmap', 'compare ai tools', 'ai consulting advice', 'which tool is best for my team', 'where to start with ai'],
      keywords: ['strategy', 'roadmap', 'tool selection', 'choose', 'compare', 'tools', 'recommend', 'advice', 'opportunities', 'plan'],
      answer: `**AI Strategy & Tool Selection** helps you decide where AI could help, which tools fit your team, and what to test first.\n\nIt includes:\n- Reviewing how your team works today\n- Comparing tools and their costs\n- Planning a small first project`,
      more: `The aim is a clear, low-risk first step rather than a big plan on paper. We look at what your team already uses and whether an existing tool can do the job before suggesting anything custom.`,
      related: ['approach', 'existing-tools', 'get-started'],
    },
    {
      id: 'automation',
      question: 'Tell me about workflow automation',
      alternates: ['too much paperwork', 'process documents automatically', 'automate repetitive tasks', 'save time on manual work', 'automate my invoices', 'automate data entry', 'process forms automatically', 'automate approvals', 'reduce manual work'],
      keywords: ['automation', 'automate', 'paperwork', 'workflow', 'repetitive', 'manual', 'invoices', 'forms', 'approvals', 'data entry', 'routing', 'process'],
      answer: `**Workflow Automation** cuts down repetitive work across sales, customer support, finance, and operations.\n\nTypical examples:\n- Routing enquiries and approvals to the right person\n- Moving data between tools\n- Processing forms and invoices`,
      more: `A good place to start is a task your team repeats every day that follows clear rules. We test the automation on real work first, check where it makes mistakes, and decide when a person needs to step in. Our [DocuFig](#projects) example shows document and invoice processing in practice.`,
      related: ['docufig', 'approach', 'accuracy'],
    },
    {
      id: 'assistants',
      question: 'Tell me about AI assistants & chatbots',
      alternates: ['build a chatbot for my website', 'customer support bot', 'internal knowledge assistant', 'chatbot for my company', 'answer customer questions automatically', 'ai assistant for employees', 'faq bot'],
      keywords: ['chatbot', 'assistant', 'customer support', 'knowledge', 'answers', 'faq', 'support', 'helpdesk', 'virtual assistant'],
      answer: `**AI Assistants & Chatbots** help employees find answers in company guides and give customers a quicker way to get help.\n\nWe build:\n- Company knowledge assistants\n- Customer support chatbots\n- Hand-off to a person when the bot shouldn’t answer`,
      more: `A useful assistant answers from **your** information (policies, guides, product details) rather than guessing, and knows when to pass the conversation to a person. We pilot it with the people who will use it and check its answers before a wider rollout.`,
      related: ['rag', 'accuracy', 'this-bot'],
    },
    {
      id: 'reporting',
      question: 'Tell me about data & reporting',
      alternates: ['build a dashboard', 'power bi dashboard', 'sales reports', 'forecast demand', 'combine data from different systems', 'kpi tracking', 'business intelligence'],
      keywords: ['data', 'reporting', 'reports', 'dashboard', 'dashboards', 'analytics', 'forecast', 'forecasts', 'kpi', 'power bi', 'tableau', 'insights', 'metrics'],
      answer: `**Data & Reporting** brings information from different systems together so your team can see what is changing and where to act.\n\nIt includes:\n- Sales and service dashboards\n- Recurring reports\n- Demand and workload forecasts`,
      more: `Our [Operations Reporting Dashboard](#projects) example uses SQL and Power BI to bring revenue, order volume and product performance into one view. The same pattern works for tracking recurring work and spotting where to look more closely.`,
      related: ['reporting-example', 'lead-scoring', 'tools'],
    },
    {
      id: 'training',
      question: 'Can you train my team to use AI?',
      alternates: ['employee ai training', 'ai workshop for staff', 'teach my team ai', 'onboarding new hires with ai', 'upskill employees', 'ai course for managers', 'training program'],
      keywords: ['training', 'train', 'workshop', 'workshops', 'teach', 'learn', 'upskill', 'onboarding', 'staff', 'employees', 'course', 'coaching', 'managers'],
      answer: `Yes. **Employee AI Training** helps new hires practice key tasks, existing staff use AI in daily work, and managers coach their teams.\n\nIt includes:\n- New-hire onboarding\n- Workshops for each role\n- How to check AI outputs and handle errors`,
      more: `Training is practical and tied to real tasks. Our [AI-Assisted Team Onboarding](#projects) scenario shows the idea: a new support hire practices with an AI assistant, a colleague shows them how to check the answer, and a manager reviews when they’re ready.`,
      related: ['onboarding-example', 'accuracy', 'replace-staff'],
    },
    {
      id: 'custom',
      question: 'Do you build custom solutions?',
      alternates: ['custom software', 'integrate ai with our systems', 'connect our apps', 'build an internal tool', 'prototype', 'api integration', 'develop a custom ai app'],
      keywords: ['custom', 'integration', 'integrations', 'integrate', 'connect', 'build', 'develop', 'internal tool', 'prototype', 'api', 'software', 'app'],
      answer: `Yes. **Custom Solutions & Integrations** means tools that fit the way you work and connect to the systems your team already uses.\n\nIt includes:\n- Internal tools and prototypes\n- Connecting apps and data\n- Handover and ongoing support`,
      more: `We only build custom when an existing tool can’t do the job well. Our flagship example, [DocuFig](#projects), is a full document intelligence product built end to end.`,
      related: ['docufig', 'tools', 'support'],
    },

    // ── How we work ────────────────────────────────────────────────────
    {
      id: 'approach',
      question: 'How do you work?',
      alternates: ['what is your process', 'what are the steps', 'how does a project work', 'your methodology', 'how do you run a project', 'what happens after i contact you'],
      keywords: ['process', 'approach', 'steps', 'methodology', 'how', 'work', 'stages', 'phases'],
      answer: `We start with a goal and test before expanding:\n\n1. **Assessment**: agree on what should improve, such as quicker customer replies, fewer errors, or faster onboarding.\n2. **Pilot**: try the idea on everyday tasks with the people who will use it, and check where it works, where it makes mistakes, and when a person needs to step in.\n3. **Rollout & training**: if the results justify it, connect the tools, train staff, and agree who manages them day to day.`,
      related: ['pilot', 'get-started', 'roi'],
    },
    {
      id: 'pilot',
      question: 'How does a pilot project work?',
      alternates: ['what is a pilot', 'can we test first', 'trial project', 'proof of concept', 'poc', 'small test before committing'],
      keywords: ['pilot', 'trial', 'test', 'proof of concept', 'poc', 'experiment', 'small'],
      answer: `A **pilot** is a small, real-world trial. We agree up front what it should prove, then try the idea on everyday tasks with the people who will use it.\n\nWe check where it works, where it makes mistakes, and when a person needs to step in, then compare the results with how your team works today. You only expand if the results justify it.`,
      related: ['approach', 'roi', 'get-started'],
    },
    {
      id: 'get-started',
      question: 'How do I get started?',
      alternates: ['how do i start', 'how do we start', 'what is the first step', 'i want to start a project', 'how to begin', 'we are new to ai', 'next steps', 'i want to work with you', 'can you help us'],
      keywords: ['start', 'started', 'begin', 'first step', 'next step', 'new to ai', 'kick off', 'onboard'],
      answer: `The easiest first step is to tell us **what you’d like your team to do better**, for example answer customers faster, cut manual data entry, or onboard new hires quicker.\n\nWe’ll talk through where AI could help and suggest a practical first step. ${contactLine}`,
      related: ['contact', 'approach', 'pricing'],
    },
    {
      id: 'contact',
      question: 'How can I contact you?',
      alternates: ['email address', 'book a call', 'talk to a person', 'speak to someone', 'schedule a meeting', 'get in touch', 'hire you', 'phone number', 'talk to a human'],
      keywords: ['contact', 'email', 'call', 'meeting', 'book', 'reach', 'touch', 'hire', 'human', 'person', 'phone', 'schedule', 'appointment', 'consultation'],
      answer: `We’d love to hear from you. ${contactLine}\n\nTell us what you want to improve, build, or teach your team, and we’ll suggest a practical first step.`,
      related: ['get-started', 'pricing', 'location'],
    },
    {
      id: 'pricing',
      question: 'How much does it cost?',
      alternates: ['how much', 'whats the price', 'what are your prices', 'what is your rate', 'is it expensive', 'how much do you charge', 'what is the budget', 'get a quote', 'fees'],
      keywords: ['price', 'cost', 'pricing', 'charge', 'fee', 'budget', 'quote', 'rate', 'expensive', 'cheap', 'afford', 'money', 'invoice'],
      answer: `Pricing depends on the scope of the work, so we don’t publish fixed prices. A small pilot is the usual starting point, which keeps the first investment modest and lets you see results before expanding.\n\nFor a tailored estimate, ${contactLine.charAt(0).toLowerCase() + contactLine.slice(1)}`,
      related: ['pilot', 'timeline', 'contact'],
    },
    {
      id: 'timeline',
      question: 'How long does a project take?',
      alternates: ['timeline', 'how quickly can you deliver', 'how many weeks', 'how fast', 'duration of a project', 'when will it be ready'],
      keywords: ['timeline', 'long', 'weeks', 'months', 'duration', 'fast', 'quickly', 'deadline', 'time', 'ready'],
      answer: `It depends on what we’re building. We start small on purpose: a focused pilot on a few everyday tasks gives you results to judge before any wider rollout.\n\nOnce we understand your goal, we can give you a realistic timeline. ${contactLine}`,
      related: ['pilot', 'pricing', 'approach'],
    },
    {
      id: 'location',
      question: 'Where are you based?',
      alternates: ['where are you located', 'do you work remotely', 'which country', 'can you work with clients abroad', 'office location'],
      keywords: ['location', 'located', 'based', 'country', 'city', 'remote', 'remotely', 'office', 'india', 'ahmedabad', 'abroad', 'international'],
      answer: `We’re based in **${profile.location}**. If you’re somewhere else, get in touch and we can talk about how to work together. ${contactLine}`,
      related: ['contact', 'about'],
    },
    {
      id: 'tools',
      question: 'What technologies do you use?',
      alternates: ['tech stack', 'which tools and frameworks', 'do you use python', 'what platforms do you know', 'technical skills', 'programming languages'],
      keywords: ['technology', 'technologies', 'stack', 'tools', 'framework', 'python', 'langchain', 'aws', 'azure', 'docker', 'power bi', 'sql', 'skills'],
      answer: `We pick tools that fit the job and your existing systems. Our experience includes:\n\n${profile.skills.split(',').map(s => s.trim()).join(' · ')}`,
      related: ['existing-tools', 'custom', 'examples'],
    },
    {
      id: 'existing-tools',
      question: 'Do we need to replace our current tools?',
      alternates: ['do we need new software', 'do we have to buy new tools', 'work with our existing software', 'keep our current systems', 'use tools we already have', 'compatible with our systems'],
      keywords: ['existing', 'current', 'replace', 'already', 'compatible', 'systems', 'software'],
      answer: `Not necessarily. We look at what your team already uses first, and whether an existing tool can do the job. When you need something custom, we build it to fit and connect to your current systems.`,
      related: ['custom', 'strategy', 'tools'],
    },
    {
      id: 'support',
      question: 'Do you offer support after launch?',
      alternates: ['maintenance', 'ongoing support', 'what happens after the project', 'handover', 'who maintains it'],
      keywords: ['support', 'maintenance', 'maintain', 'after', 'handover', 'ongoing', 'launch', 'help later'],
      answer: `Yes. Custom work includes **handover and ongoing support**. During rollout we also agree who on your side will manage the tools day to day and train them to do it.`,
      related: ['custom', 'training', 'contact'],
    },
    {
      id: 'privacy',
      question: 'What about data privacy and security?',
      alternates: ['is my data safe', 'confidential information', 'data protection', 'gdpr', 'who can see our data', 'secure ai'],
      keywords: ['privacy', 'security', 'secure', 'safe', 'confidential', 'gdpr', 'protection', 'sensitive', 'access'],
      answer: `It’s an important question to settle early. When choosing and building tools we look at what data they need, where it is stored, and who can access it. Our DocuFig product, for example, includes secure role-based access.\n\nTell us your requirements and we’ll take them into account from the start. ${contactLine}`,
      related: ['strategy', 'contact', 'accuracy'],
    },
    {
      id: 'accuracy',
      question: 'What if the AI makes mistakes?',
      alternates: ['is ai accurate', 'hallucinations', 'can we trust ai', 'wrong answers', 'human in the loop', 'quality control', 'reliability'],
      keywords: ['mistakes', 'accurate', 'accuracy', 'errors', 'hallucination', 'hallucinations', 'trust', 'wrong', 'reliable', 'quality', 'check', 'oversight'],
      answer: `AI can make mistakes, so we plan for it:\n\n- In the **pilot**, we check where it works, where it makes mistakes, and when a person needs to step in.\n- Assistants can **hand off to a person** when needed.\n- **Training** teaches staff how to check AI outputs and handle errors.`,
      related: ['pilot', 'training', 'assistants'],
    },
    {
      id: 'roi',
      question: 'How do you measure success?',
      alternates: ['return on investment', 'roi', 'is it worth it', 'how do we know it works', 'results', 'benefits of ai'],
      keywords: ['roi', 'success', 'measure', 'results', 'worth', 'benefit', 'benefits', 'value', 'impact', 'improve'],
      answer: `We agree on what should improve **before** building anything: for example quicker customer replies, fewer errors, or faster onboarding. The pilot then compares results with how your team works today, so the decision to expand is based on evidence.`,
      related: ['pilot', 'approach', 'get-started'],
    },
    {
      id: 'industries',
      question: 'Which industries do you work with?',
      alternates: ['do you work with small businesses', 'is this for my industry', 'who are your clients', 'what size of company', 'startups'],
      keywords: ['industry', 'industries', 'sector', 'small business', 'startup', 'enterprise', 'clients', 'customers', 'size'],
      answer: `Our services cover common business work: **sales, customer support, finance, operations, reporting, and staff training**. That applies to many kinds of businesses. The best way to check fit is to tell us about your team and what you want to improve. ${contactLine}`,
      related: ['services', 'examples', 'contact'],
    },

    // ── Examples ───────────────────────────────────────────────────────
    {
      id: 'examples',
      question: 'Can I see examples of your work?',
      alternates: ['portfolio', 'case studies', 'past projects', 'show me your work', 'demos', 'what have you built'],
      keywords: ['examples', 'example', 'portfolio', 'case study', 'projects', 'work', 'demo', 'built'],
      answer: `Sure! Here are a few from the [Examples](#projects) section:\n\n${consultingProjects.map(x => `- **${x.title}** (${x.category}): ${x.description}`).join('\n')}`,
      related: ['docufig', 'onboarding-example', 'reporting-example', 'lead-scoring'],
    },
  ]

  const projectEntry = (id: string, entryId: string, question: string, alternates: string[], keywords: string[], related: string[]): KnowledgeEntry | null => {
    const project = p(id)
    if (!project) return null
    return { id: entryId, question, alternates, keywords, answer: `**${project.title}** (${project.category})\n\n${project.longDescription}`, related }
  }
  ;[
    projectEntry('docufig', 'docufig', 'What is DocuFig?', ['document processing example', 'invoice extraction', 'document ai', 'extract data from pdfs'], ['docufig', 'document', 'documents', 'invoice', 'extraction', 'pdf'], ['automation', 'custom', 'examples']),
    projectEntry('team-onboarding', 'onboarding-example', 'Show me the onboarding example', ['ai assisted onboarding', 'new hire example', 'training scenario'], ['onboarding', 'new hire', 'scenario'], ['training', 'accuracy', 'examples']),
    projectEntry('pizza-sales', 'reporting-example', 'Show me the reporting dashboard example', ['operations dashboard', 'power bi example', 'sales dashboard example'], ['operations', 'dashboard', 'revenue', 'orders'], ['reporting', 'examples']),
    projectEntry('lead-scoring', 'lead-scoring', 'Tell me about lead prioritization', ['lead scoring', 'rank leads', 'sales leads model', 'which leads to follow up'], ['lead', 'leads', 'scoring', 'prioritization', 'sales'], ['reporting', 'pilot', 'examples']),
  ].forEach(e => e && entries.push(e))

  // ── General AI questions ─────────────────────────────────────────────
  entries.push(
    {
      id: 'what-is-ai',
      question: 'What can AI actually do for a business?',
      alternates: ['can ai help', 'can ai help my business', 'can ai help my company', 'what is ai', 'how can ai help', 'is ai useful for my business', 'ai use cases', 'examples of ai in business', 'is my business ready for ai'],
      keywords: ['ai', 'artificial intelligence', 'use cases', 'useful', 'ready', 'business'],
      answer: `In everyday business, AI is most useful for:\n\n- **Answering questions** from documents, policies and product info\n- **Handling repetitive work** like sorting enquiries or extracting data from forms and invoices\n- **Spotting patterns** in data: forecasts, lead scoring, reports\n- **Drafting** replies, summaries and documents for a person to check\n\nThe best results come from starting with one clear problem and testing it on real work.`,
      related: ['services', 'get-started', 'pilot'],
    },
    {
      id: 'llm',
      question: 'What is an LLM?',
      alternates: ['large language model', 'what is chatgpt', 'how does chatgpt work', 'generative ai', 'gpt', 'claude', 'gemini'],
      keywords: ['llm', 'large language model', 'chatgpt', 'gpt', 'generative', 'genai', 'claude', 'gemini', 'openai'],
      answer: `A **large language model (LLM)** is an AI model trained on a huge amount of text so it can understand and write language. Tools like ChatGPT, Claude and Gemini are built on LLMs.\n\nThey’re great at drafting, summarizing and answering questions, but they can sound confident while being wrong, so for business use they work best when connected to your own information and checked by people.`,
      related: ['rag', 'accuracy', 'assistants'],
    },
    {
      id: 'rag',
      question: 'What is RAG?',
      alternates: ['retrieval augmented generation', 'how do chatbots use company documents', 'ai on our own data', 'knowledge base ai', 'vector database'],
      keywords: ['rag', 'retrieval', 'augmented', 'knowledge base', 'vector', 'embeddings', 'own data', 'documents'],
      answer: `**RAG (retrieval-augmented generation)** means the AI first **searches your own documents** for the relevant passages, then answers using them. That keeps answers grounded in your real policies and data instead of general knowledge.\n\nIt’s the usual approach for company knowledge assistants and support chatbots, and we’ve used it in products like DocuFig.`,
      related: ['assistants', 'docufig', 'this-bot'],
    },
    {
      id: 'agents',
      question: 'What is an AI agent?',
      alternates: ['ai agents', 'agentic ai', 'autonomous ai', 'langgraph', 'crewai'],
      keywords: ['agent', 'agents', 'agentic', 'autonomous', 'langgraph', 'crewai'],
      answer: `An **AI agent** is an AI system that can take steps on its own, such as looking things up, calling other tools, and deciding what to do next, rather than only answering one question.\n\nAgents are powerful for multi-step workflows, but they need clear limits and human checkpoints. We usually start with a simpler, well-tested automation and add autonomy only where it proves reliable.`,
      related: ['automation', 'accuracy', 'custom'],
    },
    {
      id: 'replace-staff',
      question: 'Will AI replace my staff?',
      alternates: ['will ai take jobs', 'replace employees', 'job loss', 'will my team lose their jobs'],
      keywords: ['replace', 'jobs', 'job', 'staff', 'employees', 'redundant'],
      answer: `Our focus is helping your team, not replacing it: taking repetitive tasks off people’s plates so they can spend time on work that needs judgment. People stay in the loop to check AI outputs and step in when needed, and we train them to do that confidently.`,
      related: ['training', 'accuracy', 'automation'],
    },
    {
      id: 'website',
      question: 'Do you build websites?',
      alternates: ['make me a website', 'web design', 'build a website', 'redesign my site', 'seo', 'marketing', 'social media'],
      keywords: ['website', 'websites', 'web design', 'seo', 'marketing', 'social media', 'logo', 'branding'],
      answer: `Website design and marketing aren’t among our services. We focus on AI: strategy, automation, chatbots, reporting, training, and custom AI tools. We can, for example, add an **AI assistant to your existing website** or automate the enquiries it receives.`,
      related: ['assistants', 'automation', 'services'],
    },
    {
      id: 'languages',
      question: 'Which languages do you support?',
      alternates: ['can it handle hindi', 'do you speak gujarati', 'other languages', 'multilingual chatbot', 'can you reply in hindi'],
      keywords: ['language', 'languages', 'hindi', 'gujarati', 'multilingual', 'english', 'translate', 'translation', 'spanish', 'french', 'arabic'],
      answer: `This assistant answers in English. If your customers or staff use other languages, tell us during the assessment and we’ll factor it into choosing and testing the solution. ${contactLine}`,
      related: ['assistants', 'contact'],
    },
    {
      id: 'this-bot',
      question: 'How does this chatbot work?',
      alternates: ['are you ai', 'are you a real person', 'are you a bot', 'are you human', 'what are you', 'how do you answer'],
      keywords: ['bot', 'human', 'real person', 'robot', 'this chatbot', 'you'],
      answer: `I’m an automated assistant. I search a knowledge base built from this website and reply with the best matching answer, so I don’t send your messages anywhere. For anything specific to your business, a person will be happy to help: ${contactLine.charAt(0).toLowerCase() + contactLine.slice(1)}`,
      related: ['assistants', 'rag', 'contact'],
    },
  )

  return entries
}
