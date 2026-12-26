'use client'

import { motion } from 'framer-motion'
import { CalendarDays, Mail, MapPin, Send } from 'lucide-react'
import { useCallback, useRef, useState, type FormEvent } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { enquiryInterests, enquirySources } from '@/data/consulting'
import { getChannel, recordEvent } from '@/lib/site-metrics'

function requestContext() {
  const params = new URLSearchParams(window.location.search)
  const via = params.get('via')
  const interest = params.get('interest')
  return {
    source: enquirySources.find(source => source === via) ?? 'contact',
    interest: enquiryInterests.find(item => item.id === interest)?.id ?? '',
  }
}

export function Contact({ email, location, bookingUrl, online }: {
  email: string; location: string; bookingUrl?: string; online: boolean
}) {
  return (
    <section id="contact" className="relative px-4 py-24">
      <div className="container mx-auto max-w-5xl">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-strong relative overflow-hidden rounded-3xl p-6 sm:p-12">
          <div aria-hidden="true" className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
          <div className="relative grid items-center gap-10 md:grid-cols-2">
            <div>
              <p className="mb-3 font-mono text-sm text-primary">Contact</p>
              <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">Where could AI make <span className="gradient-text">the biggest difference?</span></h2>
              <p className="mb-6 leading-relaxed text-muted-foreground">Tell us what’s slowing your team down, what you’d like to improve, and what you’ve tried. We’ll use the discovery call to identify a practical next step.</p>
              <div className="space-y-3 text-sm text-muted-foreground">
                <a href={`mailto:${email}`} className="flex w-fit items-center gap-3 break-all hover:text-primary"><Mail className="h-4 w-4 shrink-0" />{email}</a>
                <p className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0" />{location} · International engagements</p>
              </div>
              {bookingUrl && (
                <Button asChild variant="outline" className="mt-6 rounded-full">
                  <a href={bookingUrl} target="_blank" rel="noopener noreferrer" onClick={() => online && recordEvent('booking-click')}><CalendarDays className="mr-2 h-4 w-4" />Book a time</a>
                </Button>
              )}
            </div>
            {online ? <ContactForm /> : (
              <div className="rounded-2xl border border-border bg-background/40 p-6">
                <h3 className="mb-2 text-lg font-semibold">Request a discovery call</h3>
                <p className="mb-4 text-sm text-muted-foreground">Send your name, company, and a short description of what you’d like to improve.</p>
                <Button asChild className="rounded-full"><a href={`mailto:${email}?subject=Discovery%20call%20enquiry`}><Mail className="mr-2 h-4 w-4" />Email to get started</a></Button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function ContactForm() {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [reference, setReference] = useState('')
  const pending = useRef(false)
  const submission = useRef<{ id: string; fields: string } | null>(null)

  // Use a stable server value and apply a CTA's selection before interaction.
  const selectRef = useCallback((element: HTMLSelectElement | null) => {
    if (element && !element.value) element.value = requestContext().interest
  }, [])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending.current) return
    const fields = Object.fromEntries(new FormData(event.currentTarget))
    const context = requestContext()
    const data = { ...fields, source: context.source, channel: getChannel() }
    const serialized = JSON.stringify(data)
    if (submission.current?.fields !== serialized) {
      submission.current = { id: crypto.randomUUID(), fields: serialized }
    }
    pending.current = true
    setBusy(true)
    setError('')
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, id: submission.current.id }),
        signal: AbortSignal.timeout(12000),
      })
      const result = await response.json()
      if (response.status === 409) submission.current = null
      if (!response.ok || typeof result.reference !== 'string') {
        setError(result.message || 'We couldn’t confirm receipt. Please retry or email us directly.')
        return
      }
      setReference(result.reference)
    } catch {
      setError('We couldn’t confirm receipt. Please retry or email us directly.')
    } finally {
      pending.current = false
      setBusy(false)
    }
  }

  if (reference) {
    return (
      <div role="status" className="rounded-2xl border border-primary/25 bg-primary/5 p-6">
        <h3 className="mb-2 text-lg font-semibold">Enquiry received</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">We’ll reply to your work email to discuss next steps. Your reference is <span className="break-all font-mono">{reference}</span>.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} aria-busy={busy} className="space-y-4">
      <h3 className="text-lg font-semibold">Request a discovery call</h3>
      <fieldset disabled={busy} className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-medium">Full name<Input name="name" placeholder="Your name" autoComplete="name" required minLength={2} maxLength={100} className="bg-background/50" /></label>
        <label className="grid gap-1.5 text-sm font-medium">Work email<Input name="email" type="email" placeholder="you@company.com" autoComplete="email" required maxLength={254} className="bg-background/50" /></label>
        <label className="grid gap-1.5 text-sm font-medium">Company<Input name="company" placeholder="Company name" autoComplete="organization" required maxLength={160} className="bg-background/50" /></label>
        <label className="grid min-w-0 gap-1.5 text-sm font-medium">
          Area of interest
          <select ref={selectRef} name="interest" defaultValue="" required className="h-9 w-full min-w-0 rounded-md border border-input bg-background px-2 text-base focus-visible:outline-2 focus-visible:outline-ring md:text-sm">
            <option value="" disabled>Select a service</option>
            {enquiryInterests.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}
          </select>
        </label>
        <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
          What would you like to improve?
          <Textarea name="message" placeholder="Describe the workflow, challenge, or outcome you have in mind." required rows={4} minLength={10} maxLength={2500} className="bg-background/50" />
        </label>
        <div hidden><label>Leave this field blank <input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      </fieldset>
      <p className="text-xs leading-relaxed text-muted-foreground">We use your details to respond to your enquiry. Please leave out confidential information. Read our <Link href="/privacy" className="underline underline-offset-2">privacy policy</Link>.</p>
      {error && <p role="alert" className="rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm">{error}</p>}
      <Button type="submit" disabled={busy} className="w-full rounded-full"><Send className="mr-2 h-4 w-4" />{busy ? 'Sending…' : 'Request discovery call'}</Button>
    </form>
  )
}
