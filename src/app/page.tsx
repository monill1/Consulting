import type { Metadata } from 'next'
import { Navigation } from '@/components/portfolio/navigation'
import { Hero } from '@/components/portfolio/hero'
import { About } from '@/components/portfolio/about'
import { Projects } from '@/components/portfolio/projects'
import { Contact } from '@/components/portfolio/contact'
import { Services } from '@/components/portfolio/services'
import { Expertise } from '@/components/portfolio/expertise'
import { Footer } from '@/components/portfolio/footer'
import { ChatWidget } from '@/components/portfolio/chat-widget'
import { profile, consultingProjects } from '@/data/portfolio'
import { site } from '@/data/site'
import { chatGenerationEnabled } from '@/lib/chatbot/config'
import { enquiryReady } from '@/lib/enquiries'
import { SiteMetrics } from '@/components/portfolio/site-metrics'
import { ConsultingFaq } from '@/components/portfolio/consulting-faq'

export const metadata: Metadata = { alternates: site.url ? { canonical: site.url } : undefined }

export default function Home() {
  return <div className="relative min-h-screen flex flex-col">
    <Navigation name={profile.name} />
    <main id="main-content" className="flex-1">
      <Hero />
      <Services />
      <Projects projects={consultingProjects} />
      <Expertise />
      <About />
      <ConsultingFaq />
      <Contact email={site.email} location={site.location} bookingUrl={site.bookingUrl} online={enquiryReady} />
    </main>
    <Footer />
    {enquiryReady && <SiteMetrics />}
    <ChatWidget businessName={profile.name} email={profile.email} bookingUrl={site.bookingUrl} generationEnabled={chatGenerationEnabled} />
  </div>
}
