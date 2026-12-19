'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Moon, Sun } from 'lucide-react'
import { enquiryLink } from '@/data/consulting'
import { Button } from '@/components/ui/button'
import { useTheme } from '@/components/theme-provider'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Examples' },
  { href: '#expertise', label: 'Approach' },
  { href: '#contact', label: 'Contact' },
]

const subscribeToHydration = () => () => {}

export function Navigation({ name }: { name: string }) {
  const initials = name.split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('#home')
  const mounted = useSyncExternalStore(subscribeToHydration, () => true, () => false)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    if (!mobileOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(
      Boolean
    ) as Element[]
    if (!sections.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={cn(
          'fixed top-0 left-0 right-0 z-40 transition-all duration-300',
          scrolled ? 'py-2' : 'py-4'
        )}
      >
        <div className="container mx-auto px-3 sm:px-4">
          <div
            className={cn(
              'flex items-center justify-between rounded-full px-3.5 sm:px-6 py-2 transition-all duration-300',
              scrolled ? 'glass-strong shadow-lg shadow-black/10' : 'bg-transparent'
            )}
          >
            {/* Logo */}
            <a
              href="#home"
              className="flex items-center gap-2 group"
              aria-label={`${name} home`}
            >
              <div className="relative w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center font-bold text-primary-foreground text-sm transition-transform group-hover:scale-110">
                {initials}
              </div>
              <span className="max-w-[42vw] truncate text-sm font-semibold md:max-w-40 lg:max-w-none">{name}</span>
            </a>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href === '#contact' ? enquiryLink('navigation') : link.href}
                  className={cn(
                    'px-3 py-1.5 text-sm rounded-full transition-all',
                    activeSection === link.href
                      ? 'text-foreground bg-muted/60'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/40'
                  )}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className="rounded-full h-9 w-9"
              >
                {!mounted ? (
                  <span className="h-4 w-4" aria-hidden="true" />
                ) : theme === 'dark' ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden rounded-full h-10 w-10"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation"
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 bg-background/20 backdrop-blur-[2px] md:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="absolute top-[4.75rem] left-3 right-3 grid grid-cols-2 gap-2 rounded-3xl border border-white/10 bg-background/45 p-3 shadow-2xl shadow-black/30 backdrop-blur-xl"
              onClick={(event) => event.stopPropagation()}
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href === '#contact' ? enquiryLink('navigation') : link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'flex min-h-12 items-center justify-center rounded-2xl px-4 py-3 text-sm font-medium transition-colors',
                    activeSection === link.href
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-white/[0.045] text-foreground/75 hover:bg-white/[0.09] hover:text-foreground'
                  )}
                >
                  {link.label}
                </a>
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
