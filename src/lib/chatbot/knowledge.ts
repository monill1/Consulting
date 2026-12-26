import { deliveryStages, engagementFormats, enquiryLink, industries, services, useCaseDetails, workforceExamples } from '@/data/consulting'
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

export type BotContext = { businessName: string; email: string; bookingUrl?: string }

export type BotSource = { label: string; href: string }

export function knowledgeSource(id: string): BotSource | undefined {
  if (services.some(service => service.id === id) || id === 'services') return { label: 'Services', href: '#services' }
  if (['approach', 'pilot', 'roi', 'support', 'accuracy', 'privacy', 'engagements', 'existing-tools'].includes(id)) return { label: 'How we work', href: '#expertise' }
  if (['docufig', 'docufig-demo'].includes(id)) return { label: 'DocuFig', href: '#docufig' }
  if (['examples', 'onboarding-example', 'reporting-example', 'lead-scoring'].includes(id)) return { label: 'Examples', href: '#projects' }
  if (['about', 'location'].includes(id)) return { label: 'About', href: '#about' }
  if (['contact', 'get-started', 'pricing', 'timeline', 'project-specific'].includes(id)) return { label: 'Contact', href: '#contact' }
  if (id === 'chat-privacy' || id === 'this-bot') return { label: 'Privacy policy', href: '/privacy' }
}

export function buildKnowledge({ businessName, email, bookingUrl }: BotContext): KnowledgeEntry[] {
  const contactLine = `You can [request a discovery call](${enquiryLink('chat')}) or email [${email}](mailto:${email}).`
  const projectsById = Object.fromEntries(consultingProjects.map(p => [p.id, p]))
  const p = (id: string) => projectsById[id]

  const serviceAnswer = (id: (typeof services)[number]['id']) => {
    const service = services.find(item => item.id === id)!
    return `**${service.title}.** ${service.text}\n\n${service.offerings.map(item => `- ${item}`).join('\n')}`
  }
  const entries: KnowledgeEntry[] = [
    // ── About the business ─────────────────────────────────────────────
    {
      id: 'about',
      question: 'Who are you?',
      alternates: ['what do you do', 'tell me about your company', 'what is this business', 'who is behind this', 'about you', 'what kind of consultancy', 'introduce yourself'],
      keywords: ['about', 'company', 'consultancy', 'consultant', 'business', 'who', 'independent', 'agency', 'firm'],
      answer: `**${businessName}** is a founder-led AI consultancy based in ${profile.location}. We work directly with businesses in India and internationally to choose where to use AI, build tools around their workflows, and train their teams.`,
      more: `We always start by asking what you want to improve and how the work gets done today. From there we can help you **choose a tool**, **build a solution**, or **train your team**: new hires get guided practice, experienced staff learn to use AI and check its work, and managers get clear ways to coach and track progress.`,
      related: ['services', 'approach', 'get-started'],
    },
    {
      id: 'services',
      question: 'What services do you offer?',
      alternates: ['what can you help with', 'how can you help my business', 'list your services', 'what do you offer', 'your offerings', 'what kind of work do you do', 'what solutions'],
      keywords: ['services', 'offer', 'offerings', 'help', 'solutions', 'provide', 'capabilities'],
      answer: `We offer six services:\n\n${services.map((service, index) => `${index + 1}. **${service.title}** · ${service.text}`).join('\n')}`,
      related: ['strategy', 'automation', 'assistants', 'reporting', 'training', 'custom'],
    },
    {
      id: 'strategy',
      question: 'Tell me about AI strategy & tool selection',
      alternates: ['where should we use ai', 'which ai tool should i use', 'help me choose a tool', 'ai roadmap', 'compare ai tools', 'ai consulting advice', 'which tool is best for my team', 'where to start with ai'],
      keywords: ['strategy', 'roadmap', 'tool selection', 'choose', 'compare', 'tools', 'recommend', 'advice', 'opportunities', 'plan'],
      answer: serviceAnswer('strategy'),
      more: `The aim is a clear, low-risk first step rather than a big plan on paper. We look at what your team already uses and whether an existing tool can do the job before suggesting anything custom.`,
      related: ['approach', 'existing-tools', 'get-started'],
    },
    {
      id: 'automation',
      question: 'Tell me about workflow automation',
      alternates: ['too much paperwork', 'process documents automatically', 'automate repetitive tasks', 'save time on manual work', 'automate my invoices', 'automate data entry', 'process forms automatically', 'automate approvals', 'reduce manual work'],
      keywords: ['automation', 'automate', 'paperwork', 'workflow', 'repetitive', 'manual', 'invoices', 'forms', 'approvals', 'data entry', 'routing', 'process'],
      answer: serviceAnswer('automation'),
      more: `A good place to start is a task your team repeats every day that follows clear rules. We test the automation on real work first, check where it makes mistakes, and decide when a person needs to step in. Our [DocuFig](#projects) example shows document and invoice processing in practice.`,
      related: ['docufig', 'approach', 'accuracy'],
    },
    {
      id: 'assistants',
      question: 'Tell me about AI assistants & chatbots',
      alternates: ['build a chatbot for my website', 'customer support bot', 'internal knowledge assistant', 'chatbot for my company', 'answer customer questions automatically', 'ai assistant for employees', 'faq bot'],
      keywords: ['chatbot', 'assistant', 'customer support', 'knowledge', 'answers', 'faq', 'support', 'helpdesk', 'virtual assistant'],
      answer: serviceAnswer('assistants'),
      more: `A useful assistant answers from **your** information (policies, guides, product details) rather than guessing, and knows when to pass the conversation to a person. We pilot it with the people who will use it and check its answers before a wider rollout.`,
      related: ['rag', 'accuracy', 'this-bot'],
    },
    {
      id: 'reporting',
      question: 'Tell me about data & reporting',
      alternates: ['build a dashboard', 'power bi dashboard', 'sales reports', 'forecast demand', 'combine data from different systems', 'kpi tracking', 'business intelligence'],
      keywords: ['data', 'reporting', 'reports', 'dashboard', 'dashboards', 'analytics', 'forecast', 'forecasts', 'kpi', 'power bi', 'tableau', 'insights', 'metrics'],
      answer: serviceAnswer('reporting'),
      more: `Our [Operations Reporting Dashboard](#projects) example uses SQL and Power BI to bring revenue, order volume and product performance into one view. The same pattern works for tracking recurring work and spotting where to look more closely.`,
      related: ['reporting-example', 'lead-scoring', 'tools'],
    },
    {
      id: 'training',
      question: 'Can you train my team to use AI?',
      alternates: ['employee ai training', 'ai workshop for staff', 'teach my team ai', 'onboarding new hires with ai', 'upskill employees', 'ai course for managers', 'training program'],
      keywords: ['training', 'train', 'workshop', 'workshops', 'teach', 'learn', 'upskill', 'onboarding', 'staff', 'employees', 'course', 'coaching', 'managers'],
      answer: serviceAnswer('training'),
      more: workforceExamples.map(([role, example]) => `- **${role}:** ${example}`).join('\n'),
      related: ['onboarding-example', 'accuracy', 'replace-staff'],
    },
    {
      id: 'custom',
      question: 'Do you build custom solutions?',
      alternates: ['custom software', 'integrate ai with our systems', 'connect our apps', 'build an internal tool', 'prototype', 'api integration', 'develop a custom ai app'],
      keywords: ['custom', 'integration', 'integrations', 'integrate', 'connect', 'build', 'develop', 'internal tool', 'prototype', 'api', 'software', 'app'],
      answer: serviceAnswer('custom'),
      more: `We only build custom when an existing tool can’t do the job well. Our flagship example, [DocuFig](#projects), is a full document intelligence product built end to end.`,
      related: ['docufig', 'tools', 'support'],
    },

    // ── How we work ────────────────────────────────────────────────────
    {
      id: 'approach',
      question: 'How do you work?',
      alternates: ['what is your process', 'what are the steps', 'how does a project work', 'your methodology', 'how do you run a project', 'what happens after i contact you'],
      keywords: ['process', 'approach', 'steps', 'methodology', 'how', 'work', 'stages', 'phases'],
      answer: deliveryStages.map((stage, index) => `${index + 1}. **${stage.title}.** ${stage.text}`).join('\n'),
      more: deliveryStages.map(stage => `- **${stage.title}:** ${stage.deliverable}`).join('\n'),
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
      answer: `${bookingUrl ? `[Book a time](${bookingUrl}) or use the discovery request below. ` : ''}${contactLine}\n\nShare the workflow you want to improve and the systems involved.`,
      related: ['get-started', 'pricing', 'location'],
    },
    {
      id: 'pricing',
      question: 'How much does it cost?',
      alternates: ['how much', 'whats the price', 'what are your prices', 'what is your rate', 'is it expensive', 'how much do you charge', 'what is the budget', 'get a quote', 'fees'],
      keywords: ['price', 'cost', 'pricing', 'charge', 'fee', 'budget', 'quote', 'rate', 'expensive', 'cheap', 'afford', 'money'],
      answer: `Pricing depends on the scope of the work, so we don’t publish fixed prices. After discovery we can outline a pilot, its cost, and what we would measure before expanding.\n\nFor a tailored estimate, ${contactLine.charAt(0).toLowerCase() + contactLine.slice(1)}`,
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
      answer: `We’re based in **${profile.location}** and available for international engagements. ${contactLine}`,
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
      answer: `Yes. We provide handover and can scope **ongoing support**. During rollout we also agree who on your side will manage the tools day to day and train them to do it.`,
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
      answer: `Our work fits repeatable workflows across ${industries.map(industry => industry.name).join(', ')}. Tell us what you want to improve and we can discuss fit.`,
      more: industries.map(industry => `- **${industry.name}:** ${industry.pilot}`).join('\n'),
      related: ['services', 'examples', 'contact'],
    },

    // ── Examples ───────────────────────────────────────────────────────
    {
      id: 'examples',
      question: 'Can I see examples of your work?',
      alternates: ['portfolio', 'case studies', 'past projects', 'show me your work', 'demos', 'what have you built'],
      keywords: ['examples', 'example', 'portfolio', 'case study', 'projects', 'work', 'demo', 'built'],
      answer: `Explore [DocuFig](#docufig), our in-house product, and three [examples](#projects) of how the work can look:\n\n${consultingProjects.map(x => `- **${x.title}** (${x.category}): ${x.description}`).join('\n')}`,
      related: ['docufig', 'onboarding-example', 'reporting-example', 'lead-scoring'],
    },
  ]

  const projectEntry = (id: string, entryId: string, question: string, alternates: string[], keywords: string[], related: string[]): KnowledgeEntry | null => {
    const project = p(id)
    if (!project) return null
    const details = useCaseDetails[id]
    return {
      id: entryId,
      question,
      alternates,
      keywords,
      answer: `**${project.title}** (${project.category})\n\n${project.longDescription}`,
      more: details?.map(([label, value]) => `- **${label}:** ${value}`).join('\n'),
      related,
    }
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
      answer: `**RAG (retrieval-augmented generation)** means the AI first **searches your own documents** for the relevant passages, then answers using them. That keeps answers grounded in your real policies and data instead of general knowledge.\n\nIt’s the usual approach for company knowledge assistants and support chatbots, and we’ve used it in DocuFig.`,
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
      answer: `I’m an automated assistant. I guide you through a short assessment and answer from this website’s knowledge base. Guided assessment answers are processed in your browser. See the [privacy policy](/privacy) for how chat questions are handled. For anything specific to your business, a person will be happy to help: ${contactLine.charAt(0).toLowerCase() + contactLine.slice(1)}`,
      related: ['assistants', 'rag', 'contact'],
    },
  )

  entries.push(
    {
      id: 'engagements',
      question: 'What engagement options do you offer?',
      alternates: ['ways to work together', 'monthly advisory', 'retainer', 'one off workshops', 'engagement formats'],
      keywords: ['retainer', 'advisory', 'engagement', 'ongoing advice', 'engagement models'],
      answer: engagementFormats.map(item => `- **${item.title}** (${item.format.toLowerCase()}). ${item.text}`).join('\n'),
      related: ['pricing', 'approach', 'contact'],
    },
    {
      id: 'docufig-demo',
      question: 'Can I book a DocuFig demo?',
      alternates: ['see docufig demo', 'request a product demo', 'try docufig', 'demo of docufig'],
      keywords: ['docufig demo', 'product demo', 'trial of docufig'],
      answer: `Yes. [Request a DocuFig demo](${enquiryLink('chat', 'docufig')}) or view the [product gallery](#docufig).`,
      related: ['docufig', 'examples', 'contact'],
    },
    {
      id: 'project-specific',
      question: 'Can you confirm project-specific requirements?',
      alternates: ['are you soc 2 certified', 'do you have an sla', 'can i speak to a reference', 'can you sign an nda', 'where is our data hosted'],
      keywords: ['certification', 'soc 2', 'iso 27001', 'nda', 'sla', 'data residency', 'client references', 'guarantees', 'on premise', 'self hosted'],
      answer: `Our team can confirm certifications, contractual terms, references, and deployment options for your project during discovery. ${contactLine}`,
      related: ['privacy', 'contact', 'approach'],
    },
    {
      id: 'chat-privacy',
      question: 'Do you store my chat messages?',
      alternates: ['where does this chat data go', 'is this chat private', 'how do i clear the chat'],
      keywords: ['chat history', 'store chat', 'session storage', 'save conversation', 'chat privacy'],
      answer: 'The conversation is kept in tab-session storage. Use the reset button to clear it. Where AI-generated replies are enabled, questions eligible for generation and a topic label may be sent to the AI provider. Guided assessment responses are processed in your browser. See our [privacy policy](/privacy).',
      related: ['this-bot', 'privacy', 'contact'],
    },
    ...industries.map(industry => ({
      id: `industry-${industry.id}`,
      question: `How can AI help ${industry.name}?`,
      alternates: [industry.name, `do you work with ${industry.name}`],
      keywords: [industry.name, industry.id],
      answer: `**${industry.name}.** ${industry.text} A pilot could start here: ${industry.pilot} [Discuss your workflow](${enquiryLink('chat')}).`,
      related: ['industries', 'pilot', 'get-started'],
    })),
  )

  return entries
}
