import { enquiryReady } from '@/lib/enquiries'

export const chatGenerationEnabled = enquiryReady && Boolean(process.env.OPENAI_API_KEY?.trim())
