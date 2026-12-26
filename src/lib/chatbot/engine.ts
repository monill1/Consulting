import { assessmentReply, assessmentStarter, type AssessmentState } from './assessment'
import { enquiryLink } from '@/data/consulting'
import { buildKnowledge, type BotContext, type KnowledgeEntry } from './knowledge'

export type BotReply = { text: string; suggestions: string[]; entryId?: string }

const STOPWORDS = new Set('a an the and or but if then so to of in on at for from by with about as is are was were be been being am do does did doing have has had having i me my we us our you your it its this that these those there here what which who whom whose when where why how can could would should will shall may might must please hi just really very also any some all much many more most other such into over under than too not no yes ok okay get got let lets im ive id youre thats whats hows want need like know tell give show see look find use using new one thing things something make today wat wht whats u ur r pls plz kindly hey hello'.split(' '))

// Map words to a shared concept so different phrasings match.
const SYNONYMS: Record<string, string> = {}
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

const normalize = (text: string) => text.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim()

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
  private misses = 0
  assessment: AssessmentState | undefined

  constructor(private ctx: BotContext) {
    const entries = buildKnowledge(ctx)
    this.byId = new Map(entries.map(e => [e.id, e]))
    this.byQuestion = new Map(entries.map(e => [normalize(e.question), e]))

    this.docs = entries.map(entry => {
      const tf = new Map<string, number>()
      const add = (text: string, weight: number) => tokenize(text).forEach(t => tf.set(t, (tf.get(t) ?? 0) + weight))
      add(entry.question, 3)
      entry.alternates.forEach(a => add(a, 2))
      entry.keywords.forEach(k => add(k, 3))
      add(entry.answer.replace(/\(#?[^)]*\)/g, ''), 0.5)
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
    this.misses = 0
    this.assessment = undefined
  }

  /** Correct typos against the knowledge-base vocabulary. */
  private correct(token: string) {
    if (this.idf.has(token) || token.length < 4) return token
    const max = token.length >= 8 ? 2 : 1
    let best = token
    let bestDist = max + 1
    for (const v of this.vocab) {
      const d = editDistance(token, v, max)
      if (d < bestDist) { best = v; bestDist = d }
    }
    // Also check the raw synonym words ("pricng" -> "pricing" -> price concept).
    for (const [word, concept] of Object.entries(SYNONYMS)) {
      if (word.length < 4) continue
      const d = editDistance(token, word, max)
      if (d < bestDist) { best = concept; bestDist = d }
    }
    return bestDist <= max ? best : token
  }

  private score(tokens: string[], normalizedQuery: string) {
    const k1 = 1.2
    const b = 0.6
    return this.docs
      .map(doc => {
        let s = 0
        for (const t of new Set(tokens)) {
          const f = doc.tf.get(t)
          if (!f) continue
          s += (this.idf.get(t) ?? 0) * ((f * (k1 + 1)) / (f + k1 * (1 - b + (b * doc.length) / this.avgLength)))
        }
        // Bonus when the visitor's wording closely matches a known phrasing.
        for (const phrase of doc.phrases) {
          if (phrase.length > 3 && (normalizedQuery.includes(phrase) || (phrase.includes(normalizedQuery) && normalizedQuery.length > 8))) { s += 2.5; break }
        }
        return { entry: doc.entry, score: s }
      })
      .sort((a, b) => b.score - a.score)
  }

  private suggestionsFor(entry: KnowledgeEntry) {
    return entry.related.map(id => this.byId.get(id)?.question).filter((q): q is string => !!q).slice(0, 3)
  }

  private answer(entry: KnowledgeEntry, prefix = ''): BotReply {
    this.lastEntryId = entry.id
    this.misses = 0
    return { text: prefix + entry.answer, suggestions: this.suggestionsFor(entry), entryId: entry.id }
  }

  private smallTalk(q: string): BotReply | null {
    const { businessName } = this.ctx
    if (/^(hi+|hello+|hey+|hiya|yo|greetings|namaste|good (morning|afternoon|evening)|howdy)\b[\s!.]*$/.test(q)) {
      return { text: `Hello! 👋 I’m the ${businessName} assistant. What would you like to know? I can tell you about our services, how we work, or where AI could help your business.`, suggestions: this.starters }
    }
    if (/^(how are you|how r u|hows it going|how is it going)/.test(q)) {
      return { text: 'I’m doing great, thanks for asking! How can I help you today?', suggestions: this.starters }
    }
    if (/^(thanks|thank you|thx|ty|cheers|great|awesome|perfect|cool|nice|got it|ok(ay)?|helpful)\b/.test(q) && q.split(' ').length <= 5) {
      return { text: 'You’re welcome! Is there anything else you’d like to know?', suggestions: ['How do I get started?', 'How can I contact you?', 'Can I see examples of your work?'] }
    }
    if (/^(bye|goodbye|see you|see ya|good night|later)\b/.test(q)) {
      return { text: `Thanks for stopping by! If you’d like to talk about a project, the [discovery request](${enquiryLink('chat')}) is the quickest way to reach us. Have a great day! 👋`, suggestions: [] }
    }
    if (/^(help|what can you do|what can i ask|menu|options)\b/.test(q)) {
      return { text: 'I can answer questions about:\n\n- **Our services**: strategy, automation, chatbots, reporting, training, custom builds\n- **How we work**: assessment, pilot, rollout\n- **Pricing, timelines and getting started**\n- **General AI questions**: LLMs, RAG, agents, accuracy\n\nWhat would you like to know?', suggestions: this.starters }
    }
    return null
  }

  reply(input: string): BotReply {
    const q = normalize(input)
    if (!q) return { text: 'Could you type your question? I’m happy to help.', suggestions: this.starters }

    const assessment = assessmentReply(q, this.assessment)
    const isFAQ = this.byQuestion.has(q) || /^(how much|what does it cost|how long|book a call|request a discovery call|can i book)\b/.test(q)
    if (assessment && !isFAQ) {
      this.assessment = assessment.state
      return assessment.reply
    }
    if (/^(book a call|request a discovery call|can i book)\b/.test(q)) return this.answer(this.byId.get('contact')!)

    // Exact suggestion-chip match.
    const exact = this.byQuestion.get(q)
    if (exact) return this.answer(exact)

    const talk = this.smallTalk(q)
    if (talk) return talk

    // "Tell me more" style follow-ups.
    const last = this.lastEntryId ? this.byId.get(this.lastEntryId) : undefined
    if (last && /^(tell me more|more|more info|more details|go on|continue|explain|elaborate|details|and|what else|example|examples please|like what|such as)\b/.test(q) && q.split(' ').length <= 5) {
      if (last.more) {
        this.lastEntryId = last.id
        return { text: last.more, suggestions: this.suggestionsFor(last), entryId: last.id }
      }
      return { text: 'That’s the main detail I have on that. Here are some related topics:', suggestions: this.suggestionsFor(last), entryId: last.id }
    }

    const tokens = tokenize(input).map(t => this.correct(t))
    let results = this.score(tokens, q)

    // Short or vague follow-ups ("how much does it cost?", "is that expensive?") borrow context from the last topic.
    if (last && (tokens.length <= 2 || /\b(it|that|this|those|them|they)\b/.test(q))) {
      const contextual = this.score([...tokens, ...tokenize(last.question)], q)
      if (contextual[0].score > results[0].score * 1.15 && contextual[0].entry.id !== last.id) results = contextual
    }

    const [top, second] = results
    const CONFIDENT = 2.2

    if (!top || top.score < CONFIDENT) {
      this.misses++
      const hints = (top && top.score >= 1.2 ? results.filter(r => r.score >= top.score * 0.6) : []).slice(0, 3).map(r => r.entry.question)
      if (hints.length) {
        return { text: 'I’m not completely sure I understood. Did you mean one of these?', suggestions: hints }
      }
      const handoff = this.misses >= 2
        ? `I don’t have an answer for that in my knowledge base. A person can help: use the [discovery request](${enquiryLink('chat')}) or email [${this.ctx.email}](mailto:${this.ctx.email}).`
        : 'Sorry, I don’t have an answer for that yet. I can help with our services, how we work, pricing, examples, or general AI questions. Could you rephrase, or pick a topic below?'
      return { text: handoff, suggestions: this.misses >= 2 ? ['How can I contact you?', 'What services do you offer?'] : this.starters }
    }

    const reply = this.answer(top.entry)
    // If a second topic is also a strong match, offer it.
    if (second && second.score >= CONFIDENT && second.score >= top.score * 0.8 && !reply.suggestions.includes(second.entry.question)) {
      reply.suggestions = [second.entry.question, ...reply.suggestions].slice(0, 3)
    }
    return reply
  }
}
