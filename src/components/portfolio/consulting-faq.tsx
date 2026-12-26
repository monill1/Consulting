const questions = [
  ['Where should we start?', 'Bring one repetitive task, the tools you use, and a few sample inputs. We will discuss whether AI or simpler automation is a good fit.'],
  ['How much does it cost?', 'Pricing depends on the task, data, integrations, and support you need. We agree the scope and fee before work begins, including any ongoing software costs.'],
  ['How long does a project take?', 'We agree a timeline after reviewing your workflow and access to data. Start with a small pilot before committing to a wider rollout.'],
  ['What if AI makes a mistake?', 'We test with representative examples, link answers to sources where possible, and agree which steps need human approval. AI outputs still need appropriate checks.'],
] as const

export function ConsultingFaq() {
  return <section aria-labelledby="faq-title" className="border-t border-border px-5 py-16 sm:py-20">
    <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1fr_1.5fr]">
      <div><h2 id="faq-title" className="text-3xl font-semibold tracking-tight">Before we start</h2><p className="mt-3 max-w-xs text-sm text-muted-foreground">A clear scope, a small first step, and a team ready to use it.</p></div>
      <div className="divide-y divide-border border-y border-border">
        {questions.map(([question, answer]) => <details key={question} className="group py-5">
          <summary className="cursor-pointer rounded-sm pr-3 font-medium focus-visible:outline-2 focus-visible:outline-primary">{question}</summary>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">{answer}</p>
        </details>)}
      </div>
    </div>
  </section>
}
