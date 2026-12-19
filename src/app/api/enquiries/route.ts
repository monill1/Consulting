import { after } from 'next/server'
import { enquiryReady, enquirySchema, readSubmission, saveEnquiry, sendEnquiryEmails } from '@/lib/enquiries'

export async function POST(request: Request) {
  try {
    const parsed = enquirySchema.safeParse(await readSubmission(request))
    if (!parsed.success) return Response.json({ message: 'Check your details and enter at least 10 characters about your challenge.' }, { status: 400 })

    const { website, ...enquiry } = parsed.data
    if (website?.trim()) return Response.json({ message: 'Please review the form and try again.' }, { status: 400 })
    if (!enquiryReady) return Response.json({ message: 'The form is temporarily unavailable. Please email us directly.' }, { status: 503 })

    const result = await saveEnquiry(enquiry, request)
    if (result === -1) return Response.json({ message: 'This reference was used for a different submission. Please try again.' }, { status: 409 })
    if (result === 0) return Response.json({ message: 'Too many recent requests. Please try again later or email us directly.' }, { status: 429, headers: { 'Retry-After': '3600' } })
    if (result === 1) after(() => sendEnquiryEmails(enquiry))
    return Response.json({ reference: enquiry.id }, { status: result === 1 ? 201 : 200 })
  } catch (error) {
    if (error instanceof Response) return error
    console.error('Enquiry could not be saved')
    return Response.json({ message: 'We couldn’t confirm receipt. Please retry or email us directly.' }, { status: 503 })
  }
}
