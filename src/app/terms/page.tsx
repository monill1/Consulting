import type { Metadata } from 'next'
import { PolicyPage } from '@/components/portfolio/policy-page'
import { site } from '@/data/site'

export const metadata: Metadata = { title: `Website terms | ${site.name}` }

export default function TermsPage() {
  return (
    <PolicyPage title="Website terms">
      <p>This website describes consulting services from {site.name} and helps you start a conversation about your business needs.</p>
      <section>
        <h2>Examples and the assessment assistant</h2>
        <p>Product demonstrations, illustrative scenarios, and automated assessment suggestions are provided for exploration. Validate recommendations in your own workflow before relying on them for business decisions.</p>
      </section>
      <section>
        <h2>Consulting engagements</h2>
        <p>A discovery request or demo booking starts a conversation. The scope, fees, timetable, responsibilities, and deliverables for any paid engagement are agreed in writing before work begins.</p>
      </section>
      <section>
        <h2>Using the site</h2>
        <p>Use the enquiry and booking tools for legitimate business requests. Share only information you are authorized to provide. Contact <a href={`mailto:${site.email}`}>{site.email}</a> about these terms or the services described here.</p>
      </section>
    </PolicyPage>
  )
}
