import { assessmentReply, assessmentStarter, type AssessmentState } from './assessment'
import { enquiryLink } from '@/data/consulting'
import { buildKnowledge, knowledgeSource, type BotContext, type BotSource, type KnowledgeEntry } from './knowledge'

export type BotReply = { text: string; suggestions: string[]; entryId?: string; sources?: BotSource[]; passages?: KnowledgeEntry[] }

const STOPWORDS = new Set('a an the and or but if then so to of in on at for from by with about as is are was were be been being am do does did doing have has had having i me my we us our you your it its this that these those there here what which who whom whose when where why how can could would should will shall may might must please hi just really very also any some all much many more most other such into over under than too not no yes ok okay get got let lets im ive id youre thats whats hows want need like know tell give show see look find use using new one thing things something make today wat wht whats u ur r pls plz kindly hey hello'.split(' '))

// Map words to a shared concept so different phrasings match.
const SYNONYMS: Record<string, string> = Object.create(null)
const groups: Record<string, string[]> = {
  price: ['price', 'prices', 'pricing', 'cost', 'costs', 'costing', 'fee', 'fees', 'charge', 'charges', 'budget', 'quote', 'quotation', 'rate', 'rates', 'expensive', 'cheap', 'affordable', 'afford', 'money', 'pay', 'paid', 'payment', 'package', 'packages', 'plan pricing'],
  contact: ['contact', 'email', 'mail', 'call', 'phone', 'whatsapp', 'meeting', 'meet', 'book', 'booking', 'schedule', 'appointment', 'reach', 'hire', 'consultation', 'touch'],
  chatbot: ['chatbot', 'chatbots', 'bot', 'bots', 'chat', 'assistant', 'assistants', 'copilot', 'helpdesk', 'virtual'],
  automation: ['automation', 'automate', 'automated', 'automating', 'automatic', 'automatically', 'repetitive', 'manual', 'rpa', 'zapier', 'workflow', 'workflows'],
  training: ['training', 'train', 'trained', 'workshop', 'workshops', 'teach', 'teaching', 'learn', 'learning', 'upskill', 'upskilling', 'course', 'courses', 'coaching', 'coach', 'educate'],
  report: ['report', 'reports', 'reporting', 'dashboard', 'dashboards', 'analytics', 'analysis', 'bi', 'powerbi', 'tableau', 'kpi', 'kpis', 'metrics', 'insight', 'insights', 'visualization'],
  forecast: ['forecast', 'forecasts', 'forecasting', 'predict', 'prediction', 'predictions', 'demand'],
  integration: ['integration', 'integrations', 'integrate', 'connect', 'connecting', 'api', 'apis', 'sync', 'crm', 'erp'],
  custom: ['custom', 'bespoke', 'tailored', 'build', 'develop', 'development', 'software', 'app', 'application', 'prototype', 'mvp'],
  privacy: ['privacy', 'private', 'security', 'secure', 'safe', 'safety', 'confidential', 'gdpr', 'compliance', 'protect', 'protection', 'sensitive'],
  timeline: ['timeline', 'timeframe', 'duration', 'weeks', 'week', 'months', 'month', 'days', 'deadline', 'quickly', 'fast', 'soon', 'long'],
  start: ['start', 'started', 'starting', 'begin', 'beginning', 'kickoff', 'first'],
  mistake: ['mistake', 'mistakes', 'error', 'errors', 'wrong', 'hallucinate', 'hallucination', 'hallucinations', 'accurate', 'accuracy', 'reliable', 'reliability', 'trust'],
  example: ['example', 'examples', 'portfolio', 'case', 'cases', 'demo', 'demos', 'showcase', 'projects', 'project'],
  location: ['location', 'located', 'based', 'where', 'country', 'city', 'office', 'remote', 'remotely'],
  llm: ['llm', 'llms', 'chatgpt', 'gpt', 'openai', 'claude', 'gemini', 'genai', 'generative'],
  ai: ['ai', 'artificial', 'intelligence', 'ml', 'machine'],
  document: ['document', 'documents', 'doc', 'docs', 'pdf', 'pdfs', 'invoice', 'invoices', 'form', 'forms', 'paperwork', 'receipts'],
  service: ['service', 'services', 'offer', 'offering', 'offerings', 'solutions', 'provide', 'capabilities'],
  lead: ['lead', 'leads', 'prospect', 'prospects', 'scoring', 'prioritize', 'prioritization'],
  staff: ['staff', 'employee', 'employees', 'team', 'teams', 'people', 'workers', 'hires', 'colleagues'],
}
for (const [concept, words] of Object.entries(groups)) for (const w of words) SYNONYMS[w] = concept

function stem(word: string) {
  if (word.length <= 4) return word
  if (word.endsWith('ies')) return word.slice(0, -3) + 'y'
  if (word.endsWith('ing') && word.length > 6) return word.slice(0, -3)
  if (word.endsWith('ed') && word.length > 5) return word.slice(0, -2)
  if (word.endsWith('es') && word.length > 5) return word.slice(0, -2)
  if (word.endsWith('s') && !word.endsWith('ss')) return word.slice(0, -1)
  return word
}

const normalize = (text: string) => text.normalize('NFKD').toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim()

function tokenize(text: string): string[] {
  return normalize(text)
    .split(' ')
    .filter(w => w && !STOPWORDS.has(w))
    .map(w => SYNONYMS[w] ?? stem(w))
}

function editDistance(a: string, b: string, max: number) {
  if (Math.abs(a.length - b.length) > max) return max + 1
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    const cur = [i]
    let rowMin = i
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
      rowMin = Math.min(rowMin, cur[j])
    }
    if (rowMin > max) return max + 1
    prev = cur
  }
  return prev[b.length]
}

type IndexedDoc = { entry: KnowledgeEntry; tf: Map<string, number>; length: number; phrases: string[] }

export class ChatEngine {
  private docs: IndexedDoc[]
  private idf = new Map<string, number>()
  private avgLength: number
  private vocab: string[]
  private byId: Map<string, KnowledgeEntry>
  private byQuestion: Map<string, KnowledgeEntry>
  private lastEntryId: string | undefined
  assessment: AssessmentState | undefined

  constructor(private ctx: BotContext) {
    const entries = buildKnowledge(ctx)
    this.byId = new Map(entries.map(e => [e.id, e]))
    this.byQuestion = new Map(entries.flatMap(entry => [entry.question, ...entry.alternates]
      .map(question => [normalize(question), entry] as const)))

    this.docs = entries.map(entry => {
      const tf = new Map<string, number>()
      const add = (text: string, weight: number) => tokenize(text).forEach(t => tf.set(t, (tf.get(t) ?? 0) + weight))
      add(entry.question, 3)
      entry.alternates.forEach(a => add(a, 2))
      entry.keywords.forEach(k => add(k, 3))
      const length = [...tf.values()].reduce((s, v) => s + v, 0)
      const phrases = [entry.question, ...entry.alternates, ...entry.keywords.filter(k => k.includes(' '))].map(normalize)
      return { entry, tf, length, phrases }
    })

    this.avgLength = this.docs.reduce((s, d) => s + d.length, 0) / this.docs.length
    const df = new Map<string, number>()
    this.docs.forEach(d => d.tf.forEach((_, t) => df.set(t, (df.get(t) ?? 0) + 1)))
    const n = this.docs.length
    df.forEach((count, t) => this.idf.set(t, Math.log(1 + (n - count + 0.5) / (count + 0.5))))
    this.vocab = [...df.keys()]
  }

  get starters() {
    return [assessmentStarter, 'What services do you offer?', 'How does a pilot project work?', 'How much does it cost?']
  }

  reset() {
    this.lastEntryId = undefined
    this.assessment = undefined
  }

  /** Correct typos against the knowledge-base vocabulary. */
  private correct(token: string) {
    if (this.idf.has(token) || token.length < 5) return token
    const max = 1
    const matches = new Set<string>()
    for (const word of this.vocab) {
      if (editDistance(token, word, max) === 1) matches.add(word)
    }
    for (const [word, concept] of Object.entries(SYNONYMS)) {
      if (editDistance(token, word, max) === 1) matches.add(concept)
    }
    return matches.size === 1 ? [...matches][0] : token
  }

  private score(tokens: string[], normalizedQuery: string) {
    const k1 = 1.2
    const b = 0.6
    const queryTerms = new Set(tokens)
    return this.docs
      .map(doc => {
        let s = 0
        for (const t of queryTerms) {
          const f = doc.tf.get(t)
          if (!f) continue
          s += (this.idf.get(t) ?? 0) * ((f * (k1 + 1)) / (f + k1 * (1 - b + (b * doc.length) / this.avgLength)))
        }
        // Whole phrases carry more evidence than individual terms.
        for (const phrase of doc.phrases) {
          if (phrase.length > 3 && ` ${normalizedQuery} `.includes(` ${phrase} `)) { s += 2.5; break }
        }
        return { entry: doc.entry, score: s }
      })
      .sort((a, b) => b.score - a.score)
  }

  private suggestionsFor(entry: KnowledgeEntry) {
    return entry.related.map(id => this.byId.get(id)?.question).filter((q): q is string => !!q).slice(0, 3)
  }

  get topic() { return this.lastEntryId }

  set topic(id: string | undefined) {
    this.lastEntryId = id && this.byId.has(id) ? id : undefined
  }

  private match(query: string, context?: KnowledgeEntry) {
    const exact = this.byQuestion.get(query)
    if (exact) return exact
    if (/\b(?:book|request|see|try)\b.*\bdemo\b/.test(query)) return this.byId.get('docufig-demo')
    if (context?.id === 'docufig' && /\b(?:feature|capabilit|extract|spreadsheet|invoice|file|access)\w*\b/.test(query) && /\b(it|its|that|the product)\b/.test(query)) return context

    const intents: [string, RegExp][] = [
      ['chat-privacy', /\b(chat history|store (my |our )?(chat|messages)|save (my |this )?chat|data from this chat|is this chat private)\b/],
      ['project-specific', /\b(certif\w*|soc ?2|iso 27001|nda|non disclosure|sla|service level agreement|references|guarantee\w*|data residency|hosted|hosting|on premise|on premises|self hosted|hipaa|gdpr compliant)\b/],
      ['docufig-demo', /\bdocufig\b.*\b(demo|try|book|trial)\b|\b(demo|try|book|trial)\b.*\bdocufig\b/],
      ['pricing', /\b(how much|pric\w*|costs?|fees?|budget|quote|rates?|charg\w*|expensive|afford\w*)\b/],
      ['timeline', /\b(how long|how soon|timeline|timeframe|how many weeks|how quickly|how fast|turnaround|duration|deadline|done in a week|ready by)\b/],
      ['contact', /\b(book a call|book a time|discovery call|phone number|email address|talk to (a person|a human|someone)|speak to (you|someone)|contact you)\b/],
      ['docufig', /\bdocufig\b/],
      ['support', /\b(maintenance|post launch|after (launch|go live|rollout)|ongoing support)\b/],
      ['privacy', /\b(privacy|security|confidential\w*|data protection|who can access|who can see)\b/],
      ['accuracy', /\b(hallucinat\w*|wrong answers?|false answers?|human review|human in the loop|ai makes mistakes|verify (the |ai )?(outputs?|answers?))\b/],
      ['location', /\b(based|located|international|overseas|abroad|remotely|location|time zones?)\b|\b(work with|serve|clients?|companies|businesses)\b.{0,45}\b(?:in|from|across) (?:the )?(?:us|usa|uk|uae|europe|canada|australia|india|dubai|singapore)\b/],
      ['engagements', /\b(retainers?|advisory|engagement (formats?|options?|models?))\b/],
      ['existing-tools', /\b(keep|replace|switch|buy)\b.{0,28}\b(tools?|software|systems?|platforms?)\b/],
      ['pilot', /\b(proof of concept|pilot project|test before|pilot (involve|include|work)\w*)\b/],
      ['approach', /\b(what happens in discovery|discovery (process|stage|phase)|implementation process)\b/],
      ['training', /\b(train(?:ing)?|workshops?|onboarding)\b/],
      ['automation', /\b(automat\w*|data entry|invoice processing|process invoices)\b/],
      ['assistants', /\b(chatbots?|ai assistants?|knowledge assistants?|ai agents?)\b/],
      ['reporting', /\b(dashboards?|forecast\w*|reporting)\b/],
      ['custom', /\b(integrat\w*|crm|erp|custom ai)\b/],
    ]
    const intent = intents.find(([, pattern]) => pattern.test(query))
    if (intent) return this.byId.get(intent[0])

    const tokens = tokenize(query).map(token => this.correct(token))
    const [top, next] = this.score(tokens, query)
    if (top.score >= 2.6 && top.score >= next.score * 1.24) return top.entry
  }

  reply(input: string): BotReply {
    const raw = input.trim().slice(0, 1000)
    const q = normalize(raw)
    if (!q) return { text: 'Type a question about our services or choose a topic below.', suggestions: this.starters }

    const assessment = assessmentReply(q, this.assessment)
    const control = /^(start a business assessment|assess my business|how (could|can) ai help my business|stop|cancel|end assessment|exit assessment)$/.test(q)
    const isQuestion = /\?/.test(raw) || /^(what|which|who|where|when|why|how|can|could|do you|does|is|are|will|would|tell me|show me|book a call|request a discovery call)\b/.test(q)
    if (assessment && (control || !isQuestion)) {
      this.assessment = assessment.state
      return assessment.reply
    }

    if (/^(hi+|hello+|hey+|hiya|namaste|good (morning|afternoon|evening)|help|menu)$/.test(q)) {
      return { text: `I can answer questions about ${this.ctx.businessName} or help you choose a workflow to test.`, suggestions: this.starters }
    }
    if (/^(thanks( a lot)?|thank you( very much)?|great|got it|okay|ok|bye|goodbye)$/.test(q)) {
      return { text: 'You’re welcome. Choose a topic below if you have another question.', suggestions: this.starters }
    }

    const last = this.lastEntryId ? this.byId.get(this.lastEntryId) : undefined
    if (last && /^(tell me more( about (it|that|this))?|more( detail| details| info)?|explain( that| it)?|elaborate|more examples|and an example)$/.test(q)) {
      return {
        text: last.more ?? last.answer,
        suggestions: this.suggestionsFor(last),
        entryId: last.id,
        sources: this.sources([last]),
      }
    }

    const clauses = raw.split(/\?\s*|\n+|\b(?:and|also)\s+(?=(?:what|which|who|where|when|how|can|do|is|are|will|pricing|costs?|timeline|train(?:ing)?|support|security|integrat\w*)\b)/i)
      .map(normalize).filter(Boolean).slice(0, 3)
    const matches: (KnowledgeEntry | undefined)[] = []
    for (const clause of clauses) {
      matches.push(this.match(clause, matches.at(-1) ?? last))
    }
    const entries = [...new Set(matches.filter((entry): entry is KnowledgeEntry => Boolean(entry)))]

    if (!entries.length) {
      return {
        text: `I don’t have enough information to answer that confidently. [Contact us](${enquiryLink('chat')}) for a specific answer, or choose a related topic below.`,
        suggestions: this.starters,
      }
    }

    const focus = entries[entries.length - 1]
    const subject = entries.filter(entry => !['pricing', 'timeline', 'contact'].includes(entry.id)).at(-1)
    this.lastEntryId = subject?.id ?? last?.id ?? focus.id
    const unanswered = matches.some(entry => !entry)
    const text = entries.length === 1 ? focus.answer : entries.map(entry => `**${entry.question}**\n\n${entry.answer}`).join('\n\n')
    return {
      text: unanswered ? `${text}\n\nI couldn’t confirm the rest. [Ask us directly](${enquiryLink('chat')}).` : text,
      suggestions: this.suggestionsFor(focus),
      entryId: focus.id,
      sources: this.sources(entries),
      passages: entries,
    }
  }

  private sources(entries: KnowledgeEntry[]): BotSource[] {
    const links = entries.map(entry => knowledgeSource(entry.id)).filter((source): source is BotSource => Boolean(source))
    return [...new Map(links.map(source => [source.href, source])).values()]
  }
}
