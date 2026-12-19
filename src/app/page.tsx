import type { Metadata } from 'next'
import { BackgroundOrbs } from '@/components/portfolio/background-orbs'
import { Navigation } from '@/components/portfolio/navigation'
import { Hero } from '@/components/portfolio/hero'
import { About } from '@/components/portfolio/about'
import { Skills } from '@/components/portfolio/skills'
import { Projects } from '@/components/portfolio/projects'
import { Contact } from '@/components/portfolio/contact'
import { Services } from '@/components/portfolio/services'
import { Expertise } from '@/components/portfolio/expertise'
import { Footer } from '@/components/portfolio/footer'
import { ChatWidget } from '@/components/portfolio/chat-widget'
import { profile, consultingProjects } from '@/data/portfolio'
import { site } from '@/data/site'
import { enquiryReady } from '@/lib/enquiries'
import { SiteMetrics } from '@/components/portfolio/site-metrics'

export const metadata: Metadata = { alternates: site.url ? { canonical: site.url } : undefined }

export default function Home() {
  return <div className="relative min-h-screen flex flex-col">
    <BackgroundOrbs />
    <Navigation name={profile.name} />
    <main id="main-content" className="flex-1">
      <Hero profile={profile} />
      <Services />
      <About profile={profile} />
      <Projects projects={consultingProjects} />
      <Expertise />
      <Skills />
      <Contact email={site.email} location={site.location} bookingUrl={site.bookingUrl} online={enquiryReady} />
    </main>
    <Footer />
    {enquiryReady && <SiteMetrics />}
    <ChatWidget businessName={profile.name} email={profile.email} />
  </div>
}
