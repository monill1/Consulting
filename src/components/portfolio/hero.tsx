'use client'

import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, CheckCircle2, Linkedin, Mail, Sparkles } from 'lucide-react'
import { enquiryLink } from '@/data/consulting'
import { Button } from '@/components/ui/button'
import type { Profile } from '@/hooks/use-portfolio-data'
import { HeroFlow } from './hero-flow'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } } }

export function Hero({ profile }: { profile: Profile | null }) {
  return (
    <section id="home" className="relative flex min-h-screen items-center px-4 pb-16 pt-28">
      <div className="container mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
        <motion.div variants={container} initial="hidden" animate="show" className="text-center lg:text-left">
          <motion.p variants={item} className="mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm glass">
            <Sparkles className="h-4 w-4 text-primary" />
            AI consulting · Strategy, build, and training
          </motion.p>

          <motion.h1 variants={item} className="mb-6 text-4xl font-bold leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl">
            Put AI to work where it{' '}
            <span className="hero-neon-spectrum">actually pays off.</span>
          </motion.h1>

          <motion.p variants={item} className="mx-auto mb-9 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
            We find the repetitive work slowing your team down, build AI that handles it with your people still in control, and train your staff to use it with confidence. Start with one workflow, measure it, and scale what works.
          </motion.p>

          <motion.div variants={item} className="mb-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Button asChild size="lg" className="group rounded-full">
              <a href={enquiryLink('hero')}>
                Request a discovery call
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full glass">
              <a href="#how">See how it works</a>
            </Button>
          </motion.div>

          <motion.ul variants={item} className="mb-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground lg:justify-start">
            {['One workflow first', 'Human review built in', 'Measured against today'].map(point => (
              <li key={point} className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" />{point}</li>
            ))}
          </motion.ul>

          <motion.div variants={item} className="flex items-center justify-center gap-3 lg:justify-start">
            {profile?.linkedinUrl && <SocialIcon href={profile.linkedinUrl} label="LinkedIn"><Linkedin className="h-4 w-4" /></SocialIcon>}
            {profile?.email && <SocialIcon href={`mailto:${profile.email}`} label="Email"><Mail className="h-4 w-4" /></SocialIcon>}
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}>
          <HeroFlow />
        </motion.div>
      </div>

      <motion.a href="#why" aria-label="Scroll to next section" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.8 }} className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-muted-foreground/60 sm:block">
        <motion.span className="block" animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}>
          <ArrowDown className="h-5 w-5" />
        </motion.span>
      </motion.a>
    </section>
  )
}

function SocialIcon({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-10 w-10 items-center justify-center rounded-full glass text-muted-foreground transition-all duration-200 hover:scale-110 hover:text-primary">
      {children}
    </a>
  )
}
