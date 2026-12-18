'use client'

import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, Github, Linkedin, Twitter, Mail, Sparkles, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Profile } from '@/hooks/use-portfolio-data'

export function Hero({ profile }: { profile: Profile | null }) {
  const title = profile?.title || 'AI consulting'
  const tagline = profile?.tagline
  const email = profile?.email
  const available = profile?.available ?? true

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
  }
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-4 pt-24 pb-16"
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-4xl mx-auto text-center"
      >
        {/* Availability badge */}
        <motion.div variants={item} className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            {available ? 'Available for new projects' : 'Currently booked'}
          </div>
        </motion.div>

        {/* Greeting */}
        <motion.p
          variants={item}
          className="text-muted-foreground text-sm sm:text-base mb-4 flex items-center justify-center gap-2"
        >
          <Sparkles className="h-4 w-4 text-primary" />
          Independent AI consulting
        </motion.p>

        {/* Name */}
        <motion.h1
          variants={item}
          className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight mb-6 leading-[0.95]"
        >
          Make AI work{' '}
          <span className="hero-neon-spectrum">for your business.</span>
        </motion.h1>

        {/* Title */}
        <motion.h2
          variants={item}
          className="text-xl sm:text-2xl md:text-3xl font-medium text-foreground/90 mb-6"
        >
          {title}
        </motion.h2>

        {/* Tagline */}
        <motion.p
          variants={item}
          className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          {tagline}
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          variants={item}
          className="flex flex-wrap items-center justify-center gap-3 mb-10"
        >
          <Button asChild size="lg" className="rounded-full group">
            <a href="#contact">
              Discuss a project
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="rounded-full glass"
          >
            <a href="#projects">See examples</a>
          </Button>
        </motion.div>

        <motion.div variants={item} className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-8 text-sm text-muted-foreground">
          {['Find the right opportunities', 'Build and test solutions', 'Train your team'].map((point) => (
            <span key={point} className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary" />{point}
            </span>
          ))}
        </motion.div>

        {/* Social links */}
        <motion.div
          variants={item}
          className="flex items-center justify-center gap-3"
        >
          {profile?.githubUrl && (
            <SocialIcon href={profile.githubUrl} label="GitHub">
              <Github className="h-4 w-4" />
            </SocialIcon>
          )}
          {profile?.linkedinUrl && (
            <SocialIcon href={profile.linkedinUrl} label="LinkedIn">
              <Linkedin className="h-4 w-4" />
            </SocialIcon>
          )}
          {profile?.twitterUrl && (
            <SocialIcon href={profile.twitterUrl} label="Twitter">
              <Twitter className="h-4 w-4" />
            </SocialIcon>
          )}
          {email && <SocialIcon href={`mailto:${email}`} label="Email">
            <Mail className="h-4 w-4" />
          </SocialIcon>}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="text-muted-foreground/60"
        >
          <ArrowDown className="h-5 w-5" />
        </motion.div>
      </motion.div>
    </section>
  )
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string
  label: string
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-primary hover:scale-110 transition-all duration-200"
    >
      {children}
    </a>
  )
}
