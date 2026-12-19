function httpsUrl(value: string | undefined) {
  if (!value) return undefined
  try {
    const url = new URL(value.trim())
    if (url.protocol === 'https:' && !url.username && !url.password) return url.href
  } catch {
    return undefined
  }
}

export const site = {
  name: process.env.CONSULTING_BUSINESS_NAME?.trim() || 'Tandem Process AI',
  email: process.env.CONSULTING_CONTACT_EMAIL?.trim() || 'panchalmonil22@gmail.com',
  location: 'Ahmedabad, India',
  availability: 'Available for international engagements',
  url: httpsUrl(process.env.CONSULTING_SITE_URL),
  bookingUrl: httpsUrl(process.env.CONSULTING_BOOKING_URL),
  linkedinUrl: httpsUrl(process.env.CONSULTING_LINKEDIN_URL),
}
