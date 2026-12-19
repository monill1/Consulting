import Link from 'next/link'
import { ContentPage, pageMetadata } from '@/components/consulting/content-page'

const title = 'How to choose your first AI workflow'
const description = 'Pick a small, repeatable workflow that has enough examples and a clear way to check the results.'

export const metadata = pageMetadata(title, description, '/insights/choose-your-first-workflow')

export default function FirstWorkflowArticle() {
  return (
    <ContentPage title={title} intro={description} backHref="/insights" backLabel="Insights" booking>
      <section>
        <h2>Choose a recurring handoff</h2>
        <p>Start where people copy the same information, wait for a review, or look up the same rule. Supplier invoice intake is a useful example because the input, fields, and next step are easy to name.</p>
      </section>
      <section>
        <h2>Watch the work before building</h2>
        <p>Follow a set of ordinary cases and a few awkward ones. Record the time per item and why records get returned. That baseline gives you a better measure than how quickly a demo generates an answer.</p>
      </section>
      <section>
        <h2>Keep an approval point</h2>
        <p>Have the pilot prepare a draft or a structured record. A reviewer compares it with the source and handles exceptions before anything is posted or sent. Expand once the people doing the work can tell you where it saves time and where it still needs their judgment.</p>
      </section>
      <p>Use the <Link href="/checklist">AI readiness checklist</Link> to capture the baseline, owners, and approval rules.</p>
    </ContentPage>
  )
}
