'use client'

import { useRef, useState, type FormEvent } from 'react'
import Link from 'next/link'
import { enquirySources } from '@/data/consulting'
import { getChannel } from '@/lib/site-metrics'

export function DiscoveryForm({ online, email }: { online: boolean; email: string }) {
  const pending = useRef<{ id: string; fields: string } | null>(null)
  const sending = useRef(false)
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')
  const [received, setReceived] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending.current) return
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') ?? '').trim()
    const workEmail = String(form.get('email') ?? '').trim()
    const message = String(form.get('message') ?? '').trim()

    setError('')
    setStatus('')
    if (name.length < 2 || message.length < 10 || !workEmail.includes('@')) {
      setError('Enter your name, work email, and at least 10 characters about the bottleneck.')
      return
    }

    if (!online) {
      if (String(form.get('website') ?? '').trim()) return
      const body = encodeURIComponent(`${message}\n\n${name}\n${workEmail}`)
      window.location.href = `mailto:${email}?subject=Discovery%20call%20request&body=${body}`
      setStatus('Send the draft from your email app to complete your request.')
      return
    }

    let selectedSource: string | null = null
    try { selectedSource = sessionStorage.getItem('consulting:form-source') } catch {}
    const source = enquirySources.find(item => item === selectedSource) ?? 'contact'
    const company = workEmail.split('@').at(-1) ?? ''
    const payload = { name, email: workEmail, company, message, source, interest: 'unsure', channel: getChannel(), website: form.get('website') }
    const fields = JSON.stringify(payload)
    if (pending.current?.fields !== fields) pending.current = { id: crypto.randomUUID(), fields }
    sending.current = true
    setBusy(true)

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, id: pending.current.id }),
        signal: AbortSignal.timeout(12000),
      })
      const result = await response.json()
      if (response.status === 409) pending.current = null
      if (!response.ok || typeof result.reference !== 'string') {
        setError(result.message || 'We couldn’t confirm receipt. Retry or email us directly.')
        return
      }
      setReceived(true)
      setStatus('Request received. We’ll reply to your work email to arrange a time.')
    } catch {
      setError('We couldn’t confirm receipt. Retry or email us directly.')
    } finally {
      sending.current = false
      setBusy(false)
    }
  }

  return (
    <div>
      {!received && <form className="discovery-form" onSubmit={submit} aria-busy={busy}>
        <fieldset disabled={busy}>
          <label>Your name<input name="name" autoComplete="name" required minLength={2} maxLength={100} /></label>
          <label>Company email<input name="email" type="email" autoComplete="email" required maxLength={160} /></label>
          <label>What’s your biggest bottleneck?<textarea name="message" rows={3} required minLength={10} maxLength={2500} /></label>
          <div hidden><label>Leave blank<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        </fieldset>
        <button className="button" disabled={busy} type="submit">{busy ? 'Sending…' : online ? 'Request a discovery call' : 'Open email draft'}</button>
        <p className="form-note">We use your details to reply. <Link href="/privacy">Privacy</Link></p>
      </form>}
      {status && <p className="form-status" role="status">{status}</p>}
      {error && <p className="form-status" role="alert">{error}</p>}
    </div>
  )
}
