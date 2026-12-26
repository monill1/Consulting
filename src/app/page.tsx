import type { Metadata } from 'next'
import { BackgroundOrbs } from '@/components/portfolio/background-orbs'
import { Navigation } from '@/components/portfolio/navigation'
import { Hero } from '@/components/portfolio/hero'
import { AiGap } from '@/components/portfolio/ai-gap'
import { Services } from '@/components/portfolio/services'
import { UseCases } from '@/components/portfolio/use-cases'
import { Process } from '@/components/portfolio/process'
import { Engagement } from '@/components/portfolio/engagement'
import { Trust } from '@/components/portfolio/trust'
import { About } from '@/components/portfolio/about'
import { Skills } from '@/components/portfolio/skills'
import { Faq } from '@/components/portfolio/faq'
import { Contact } from '@/components/portfolio/contact'
import { Footer } from '@/components/portfolio/footer'
import { ChatWidget } from '@/components/portfolio/chat-widget'
import { MotionProvider } from '@/components/portfolio/motion-provider'
import { profile } from '@/data/portfolio'
import { site } from '@/data/site'
import { enquiryReady } from '@/lib/enquiries'
import { SiteMetrics } from '@/components/portfolio/site-metrics'

export const metadata: Metadata = { alternates: site.url ? { canonical: site.url } : undefined }

export default function Home() {
  return <div className="relative min-h-screen flex flex-col">
    <BackgroundOrbs />
    <Navigation name={profile.name} />
    <MotionProvider>
      <main id="main-content" className="flex-1">
        <Hero profile={profile} />
        <AiGap />
        <Services />
        <UseCases />
        <Process />
        <Engagement />
        <Trust />
        <About profile={profile} />
        <Skills />
        <Faq />
        <Contact email={site.email} location={site.location} bookingUrl={site.bookingUrl} online={enquiryReady} />
      </main>
    </MotionProvider>
    <Footer />
    {enquiryReady && <SiteMetrics />}
    <ChatWidget businessName={profile.name} email={profile.email} />
  </div>
}
