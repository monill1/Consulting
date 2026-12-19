import Link from 'next/link'
import { ContentPage, pageMetadata } from '@/components/consulting/content-page'

const description = 'Practical notes on choosing, testing, and handing over AI workflows for finance and operations teams.'

export const metadata = pageMetadata('Insights for finance and operations teams', description, '/insights')

export default function InsightsPage() {
  return (
    <ContentPage title="Make the first pilot count." intro={description}>
      <section>
        <h2><Link href="/insights/choose-your-first-workflow">How to choose your first AI workflow</Link></h2>
        <p>Look for recurring work with a clear owner, a reliable baseline, and a review step your team can test.</p>
      </section>
    </ContentPage>
  )
}
