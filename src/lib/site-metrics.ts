const channelKey = 'consulting:channel'

export function getChannel() {
  const medium = new URLSearchParams(location.search).get('utm_medium')?.toLowerCase()
  let referrer = ''
  try { referrer = new URL(document.referrer).hostname } catch {}
  const externalReferrer = referrer && referrer !== location.hostname
  const channel = medium
    ? /^(email|newsletter)$/.test(medium) ? 'email' : /social/.test(medium) ? 'social' : /^(organic|search|cpc|ppc)$/.test(medium) ? 'search' : 'campaign'
    : externalReferrer
      ? /(^|\.)(google|bing|duckduckgo)\./.test(referrer) ? 'search' : /(^|\.)(linkedin|facebook|instagram|reddit|twitter|x)\.com$/.test(referrer) ? 'social' : 'referral'
      : 'direct'
  try {
    if (channel !== 'direct') sessionStorage.setItem(channelKey, channel)
    return sessionStorage.getItem(channelKey) ?? channel
  } catch {
    return channel
  }
}

export function recordEvent(event: 'visit' | 'booking-click') {
  const body = JSON.stringify({ id: crypto.randomUUID(), event, channel: getChannel() })
  if (!navigator.sendBeacon?.('/api/metrics', new Blob([body], { type: 'application/json' }))) {
    void fetch('/api/metrics', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, keepalive: true }).catch(() => {})
  }
}

