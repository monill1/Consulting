import type { Metadata } from 'next'
import { PolicyPage } from '@/components/portfolio/policy-page'
import { site } from '@/data/site'

export const metadata: Metadata = { title: `Privacy policy | ${site.name}` }

export default function PrivacyPage() {
  return (
    <PolicyPage title="Privacy policy">
      <p>{site.name} is an independent consultancy based in {site.location}. This policy covers this consulting website.</p>
      <section>
        <h2>Enquiries</h2>
        <p>We use the name, work email, company, service selection, and message you provide to respond, arrange a discovery call or demo, and follow up about your request. Please keep client records, passwords, and other sensitive information out of your message.</p>
      </section>
      <section>
        <h2>Service providers and retention</h2>
        <p>When online enquiries are enabled, the website sends submitted details to our hosting and storage providers. Where acknowledgement emails are enabled, an email delivery provider also processes the details needed to send them and notify us. The website’s enquiry records expire after 180 days. We retain related correspondence as needed to respond, manage an engagement, or meet applicable obligations. An external booking page handles any details you provide there under its own privacy terms.</p>
      </section>
      <section>
        <h2>Website chat and assessment</h2>
        <p>The guided business assessment runs in your browser. The conversation is kept in tab-session storage and you can clear it using the reset button. When AI-generated answers are enabled, the website may send your current question and topic to OpenAI to generate a reply. Please leave out personal and confidential details.</p>
      </section>
      <section>
        <h2>Website measurement</h2>
        <p>Where measurement is enabled, the website counts visits, booking clicks, and accepted enquiries by broad source to understand how visitors reach us. Analytics store aggregate counts. Where abuse protection is enabled, short-lived counters use a keyed version of the network address or submitted email to limit repeat requests.</p>
      </section>
      <section>
        <h2>Questions and requests</h2>
        <p>To ask about your personal data, correct it, request deletion, or raise a privacy concern, email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </section>
    </PolicyPage>
  )
}
