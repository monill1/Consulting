import Image from 'next/image'
import { ContentPage, pageMetadata } from '@/components/consulting/content-page'
import { docuFig } from '@/data/minimal-site'

export const metadata = pageMetadata('DocuFig case study', docuFig.description, '/work/docufig')

export default function DocuFigPage() {
  return (
    <ContentPage title={docuFig.title} intro={docuFig.description} backHref="/#work" backLabel="Work" booking>
      <figure className="product-shot"><Image src={docuFig.image} alt={docuFig.imageAlt} width={1904} height={948} sizes="(max-width: 800px) 100vw, 760px" unoptimized /></figure>
      <section>
        <h2>Stop looking in two places for one answer</h2>
        <p>Invoice fields often end up in spreadsheets while the source files stay in inboxes and folders. It takes another pass through the paperwork when a reviewer needs to check a value.</p>
      </section>
      <section>
        <h2>Keep the record and the source together</h2>
        <p>DocuFig captures selected fields from documents, lets people trace answers to their source, and brings invoices into one view for tracking and follow-up.</p>
      </section>
      <section>
        <h2>Give reviewers one place to check the work</h2>
        <p>{docuFig.result} To evaluate a similar deployment, compare handling time per document, the share of fields that need correction, and how reliably exceptions reach a reviewer.</p>
      </section>
    </ContentPage>
  )
}
