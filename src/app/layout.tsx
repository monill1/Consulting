import type { Metadata } from 'next'
import './globals.css'
import { site } from '@/data/site'
import { Toaster } from '@/components/ui/toaster'
import { Toaster as SonnerToaster } from '@/components/ui/sonner'
import { ThemeProvider } from '@/components/theme-provider'

const siteTitle = `${site.name} | AI Consulting, Automation & Training`
const siteDescription = 'Founder-led AI consulting for businesses. Assess where AI can help, automate workflows, build assistants and dashboards, and train your workforce.'

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  metadataBase: site.url ? new URL(site.url) : undefined,
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    siteName: site.name,
    url: site.url,
    type: 'website',
  },
  twitter: { title: siteTitle, description: siteDescription },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning className="dark">
    <body className="antialiased bg-background text-foreground min-h-screen">
      <ThemeProvider><a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-md focus:bg-background focus:p-3">Skip to content</a>{children}<Toaster /><SonnerToaster /></ThemeProvider>
    </body>
  </html>
}
