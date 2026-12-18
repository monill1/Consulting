import type { Metadata } from 'next'
import './globals.css'
import { consultancyName } from '@/data/portfolio'
import { Toaster } from '@/components/ui/toaster'
import { Toaster as SonnerToaster } from '@/components/ui/sonner'
import { ThemeProvider } from '@/components/theme-provider'

const serviceTitle = 'AI Consulting for Businesses'
const siteTitle = consultancyName === 'AI Consulting' ? serviceTitle : `${serviceTitle} | ${consultancyName}`
const siteDescription = 'Independent AI consulting for businesses. Get help choosing AI tools, automating routine work, building assistants, improving reporting, and training your team.'

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    siteName: consultancyName,
    type: 'website',
  },
  twitter: { title: siteTitle, description: siteDescription },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning className="dark">
    <body className="antialiased bg-background text-foreground min-h-screen">
      <ThemeProvider>{children}<Toaster /><SonnerToaster /></ThemeProvider>
    </body>
  </html>
}
