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

export default function Home() {
  return <div className="relative min-h-screen flex flex-col">
    <BackgroundOrbs />
    <Navigation name={profile.name} />
    <main className="flex-1">
      <Hero profile={profile} />
      <Services />
      <About profile={profile} />
      <Projects projects={consultingProjects} />
      <Expertise />
      <Skills profile={profile} />
      <Contact profile={profile} />
    </main>
    <Footer profile={profile} />
    <ChatWidget businessName={profile.name} email={profile.email} />
  </div>
}
