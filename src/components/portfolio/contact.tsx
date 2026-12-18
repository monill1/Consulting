'use client'

import { motion } from 'framer-motion'
import { Mail, MapPin, Github, Linkedin, Twitter, Send, Copy, Check, CalendarDays } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import type { Profile } from '@/hooks/use-portfolio-data'

export function Contact({ profile }: { profile: Profile | null }) {
  const email = profile?.email || ''
  const location = profile?.location || 'Earth'
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      toast.success('Email copied to clipboard')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error('Could not copy email')
    }
  }

  return (
    <section id="contact" className="relative py-24 px-4">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="glass-strong rounded-3xl p-8 sm:p-12 relative overflow-hidden"
        >
          {/* Decorative gradient */}
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-accent/20 blur-3xl" />

          <div className="relative grid md:grid-cols-2 gap-10 items-center">
            {/* Left: text */}
            <div>
              <p className="text-primary text-sm font-mono mb-3">06 / Contact</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
                What would you like{' '}
                <span className="gradient-text">your team to do better?</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Tell us what you want to improve, build, or teach your team. We’ll talk through where AI could help and suggest a practical first step.
              </p>

              <div className="space-y-3 mb-6">
                {email && <div className="flex items-center gap-3 text-muted-foreground">
                  <span className="w-9 h-9 rounded-full glass flex items-center justify-center">
                    <Mail className="h-4 w-4" />
                  </span>
                  <a
                    href={`mailto:${email}`}
                    className="text-sm hover:text-primary hover:underline transition-colors"
                    aria-label="Email the consultancy"
                  >
                    Email the consultancy
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    title="Copy email address"
                    className="rounded-md p-1.5 hover:bg-primary/10 hover:text-primary transition-colors"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-primary" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>}
                <div className="flex items-center gap-3 text-muted-foreground">
                  <span className="w-9 h-9 rounded-full glass flex items-center justify-center">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span className="text-sm">{location}</span>
                </div>
              </div>

              <div className="flex gap-2">
                {email && <SocialBtn href={`mailto:${email}?subject=AI%20consulting%20enquiry`} label="Discuss a project by email"><CalendarDays className="h-4 w-4" /></SocialBtn>}
                {profile?.githubUrl && (
                  <SocialBtn href={profile.githubUrl} label="GitHub">
                    <Github className="h-4 w-4" />
                  </SocialBtn>
                )}
                {profile?.linkedinUrl && (
                  <SocialBtn href={profile.linkedinUrl} label="LinkedIn">
                    <Linkedin className="h-4 w-4" />
                  </SocialBtn>
                )}
                {profile?.twitterUrl && (
                  <SocialBtn href={profile.twitterUrl} label="Twitter">
                    <Twitter className="h-4 w-4" />
                  </SocialBtn>
                )}
              </div>
            </div>

            {/* Right: form */}
            <ContactForm recipientEmail={email} />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function SocialBtn({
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
      className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-primary hover:scale-110 transition-all"
    >
      {children}
    </a>
  )
}

function ContactForm({ recipientEmail }: { recipientEmail: string }) {
  const [sending, setSending] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!recipientEmail) return

    const name = form.name.trim()
    const email = form.email.trim()
    const message = form.message.trim()
    if (!name || !email || !message) {
      toast.error('Please fill in all fields')
      return
    }
    setSending(true)
    try {
      // Open user's mail client with prefilled email
      const subject = encodeURIComponent(`AI consulting enquiry from ${name}`)
      const body = encodeURIComponent(
        `${message}\n\n— ${name}\n${email}`
      )
      window.location.href = `mailto:${recipientEmail}?subject=${subject}&body=${body}`
      toast.info('Review and send your message in your email app.')
    } catch {
      toast.error('Something went wrong')
    } finally {
      setSending(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <Input
        aria-label="Your name"
        placeholder="Your name"
        autoComplete="name"
        disabled={!recipientEmail}
        required
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        className="bg-background/50"
      />
      <Input
        type="email"
        aria-label="Your work email"
        placeholder="Your work email"
        autoComplete="email"
        disabled={!recipientEmail}
        required
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        className="bg-background/50"
      />
      <Textarea
        aria-label="What would you like help with?"
        placeholder="What would you like help with?"
        disabled={!recipientEmail}
        required
        rows={4}
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        className="bg-background/50 resize-none"
      />
      <Button
        type="submit"
        disabled={sending || !recipientEmail}
        className="w-full rounded-full"
      >
        <Send className="h-4 w-4 mr-2" />
        {sending ? 'Opening...' : 'Open email draft'}
      </Button>
      {!recipientEmail && <p className="text-sm text-muted-foreground">Online enquiries will open when our business inbox is ready.</p>}
    </form>
  )
}
