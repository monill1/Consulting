import Image from 'next/image'
import Link from 'next/link'
import { BookingLink } from '@/components/consulting/site-actions'
import { DiscoveryForm } from '@/components/consulting/discovery-form'
import { pageMetadata } from '@/components/consulting/content-page'
import { discoverySteps, docuFig, faqs, homeDescription, homeTitle, servicePages } from '@/data/minimal-site'
import { site } from '@/data/site'
import { enquiryReady } from '@/lib/enquiries'

export const metadata = pageMetadata('AI automation for finance and operations', homeDescription, '/')

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
}

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="site-shell hero" aria-labelledby="home-title">
        <h1 id="home-title">{homeTitle}</h1>
        <p className="lead">{homeDescription}</p>
        <div className="hero-actions">
          <BookingLink source="hero" url={site.bookingUrl} measure={enquiryReady} className="button" />
          <a className="text-link" href="#work">See DocuFig in action <span aria-hidden="true">→</span></a>
        </div>
        <p className="hero-note">Ahmedabad · Founder-led · International engagements</p>
      </section>

      <section className="proof-bar" aria-label="Teams we work with">
        <ul className="site-shell proof-list">
          <li>Finance &amp; operations</li>
          <li>Manufacturing &amp; logistics</li>
          <li>Professional services</li>
        </ul>
      </section>

      <section id="services" className="site-shell site-section" aria-labelledby="services-title">
        <h2 id="services-title">Improve the way work gets done.</h2>
        <div className="services-grid">
          {servicePages.map(service => (
            <article key={service.slug}>
              <h3><Link href={`/services/${service.slug}`} className="service-link">{service.name} <span aria-hidden="true">↗</span></Link></h3>
              <p>{service.summary}</p>
              <ul>{service.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section id="work" className="case-section" aria-labelledby="work-title">
        <div className="site-shell site-section case-layout">
          <div>
            <p className="section-label">DocuFig</p>
            <h2 id="work-title">{docuFig.title}</h2>
            <dl className="case-details">
              <div><dt>Problem</dt><dd>{docuFig.problem}</dd></div>
              <div><dt>What we built</dt><dd>{docuFig.built}</dd></div>
              <div><dt>Result</dt><dd>{docuFig.result}</dd></div>
            </dl>
            <Link className="text-link" href="/work/docufig">Read the DocuFig case study <span aria-hidden="true">→</span></Link>
          </div>
          <figure className="product-shot">
            <Image src={docuFig.image} width={1904} height={948} sizes="(max-width: 760px) 100vw, 640px" alt={docuFig.imageAlt} unoptimized />
          </figure>
        </div>
      </section>

      <section id="process" className="site-shell site-section" aria-labelledby="process-title">
        <h2 id="process-title">Start with one workflow.</h2>
        <ol className="process-list">
          {discoverySteps.map(([step, description]) => <li key={step}><h3>{step}</h3><p>{description}</p></li>)}
        </ol>
        <p className="section-note">We agree where data is processed and which actions need human approval.</p>
      </section>

      <section id="about" className="site-shell site-section founder-layout" aria-labelledby="founder-title">
        <Image src="/founder.webp" width={400} height={400} sizes="(max-width: 550px) 132px, 200px" alt="Portrait of Monil Panchal" unoptimized className="founder-photo" />
        <div>
          <p className="section-label">Founder</p>
          <h2 id="founder-title">Work directly with Monil Panchal.</h2>
          <p className="founder-bio">I’m an AI engineer and data analytics consultant. I built DocuFig and work directly with the people who will run each workflow.</p>
          <a className="text-link" href={site.founderLinkedinUrl}>Find Monil on LinkedIn <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <section id="contact" className="contact-section" aria-labelledby="contact-title">
        <div className="site-shell site-section">
          <div className="contact-layout">
            <div>
              <h2 id="contact-title">Find one workflow worth automating.</h2>
              <p className="contact-intro">In 30 minutes, we’ll identify one workflow worth testing and what it would take.</p>
              {site.discoveryFrom && <p className="section-note">Paid discovery engagements from {site.discoveryFrom}.</p>}
              {site.bookingUrl && <BookingLink source="contact" url={site.bookingUrl} measure={enquiryReady} className="button" />}
              <a className="contact-email text-link" href={`mailto:${site.email}`}>{site.email}</a>
            </div>
            <DiscoveryForm online={enquiryReady} email={site.email} />
          </div>

          <div className="faq">
            <h3>Questions before you book</h3>
            {faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}<span aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }} />
    </main>
  )
}
