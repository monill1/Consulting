'use client'

import { useState, useMemo, useRef, type MouseEvent } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Github, Star, Calendar, Tag, X, ArrowUpRight, ScanText, MessageSquareText, ChartNoAxesCombined, Workflow, Check, Sparkles, Maximize2, ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { Project } from '@/hooks/use-portfolio-data'
import { enquiryLink, useCaseDetails } from '@/data/consulting'
import { cn } from '@/lib/utils'
import { ProjectVisual, hasProjectVisual } from './project-visuals'

export function Projects({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<string>('All')
  const [selected, setSelected] = useState<Project | null>(null)
  const projectTrigger = useRef<HTMLButtonElement>(null)

  const flagship = projects.find((project) => project.id === 'docufig')
  const standardProjects = useMemo(
    () => projects.filter((project) => project.id !== 'docufig'),
    [projects]
  )

  const categories = useMemo(() => {
    const set = new Set<string>(standardProjects.map((p) => p.category))
    return ['All', ...Array.from(set)]
  }, [standardProjects])

  const filtered = useMemo(() => {
    if (filter === 'All') return standardProjects
    return standardProjects.filter((p) => p.category === filter)
  }, [standardProjects, filter])

  // Featured first
  const sorted = useMemo(
    () =>
      [...filtered].sort(
        (a, b) => Number(b.featured) - Number(a.featured) || a.order - b.order
      ),
    [filtered]
  )

  return (
    <section id="projects" className="relative py-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-primary text-sm font-mono mb-3">Examples</p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
            Solutions in action
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Explore DocuFig, our in-house platform, and see how similar approaches could help with onboarding, sales follow-up, and operations reporting.
          </p>
        </motion.div>

        {flagship && <DocuFigShowcase />}

        {/* Filter tabs */}
        {categories.length > 1 && (
          <div className="flex flex-wrap justify-center gap-2 mb-10 mt-16">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                aria-pressed={filter === cat}
                className={cn(
                  'px-4 py-1.5 rounded-full text-sm font-medium transition-all',
                  filter === cat
                    ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20'
                    : 'glass text-muted-foreground hover:text-foreground'
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Grid */}
        {sorted.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            <p className="text-lg">No examples in this category.</p>
            <p className="text-sm mt-2">
              Select another category to see more work.
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence mode="popLayout">
              {sorted.map((project, i) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={i}
                  onClick={event => { projectTrigger.current = event.currentTarget; setSelected(project) }}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Detail modal */}
      <ProjectModal
        project={selected}
        onClose={() => setSelected(null)}
        onRestoreFocus={() => projectTrigger.current?.focus()}
      />
    </section>
  )
}

function DocuFigShowcase() {
  const [featuredIndex, setFeaturedIndex] = useState(0)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const galleryTrigger = useRef<HTMLButtonElement>(null)
  const capabilities = [
    { icon: ScanText, title: 'Document extraction', text: 'Reduce rekeying by capturing the fields you need from PDFs and scans.' },
    { icon: MessageSquareText, title: 'Answers with sources', text: 'Trace an answer back to its supporting document.' },
    { icon: ChartNoAxesCombined, title: 'Spreadsheet analysis', text: 'Ask questions about Excel and CSV files without writing SQL.' },
    { icon: Workflow, title: 'Invoice workflows', text: 'See open invoices and what needs follow-up.' },
  ]
  const engineeringHighlights = [
    {
      title: 'Organize documents',
      text: 'Manage files, extracted records, and reporting datasets in one workspace.',
    },
    {
      title: 'Capture key fields',
      text: 'Choose the fields to capture from PDFs, scans, and bills. Export the validated records for downstream use.',
    },
    {
      title: 'Check source documents',
      text: 'Use citations to see where the information in an answer came from.',
    },
    {
      title: 'Explore spreadsheet data',
      text: 'Query uploaded Excel and CSV files using plain language, with read-only access to the data.',
    },
    {
      title: 'Manage workspace access',
      text: 'Set role permissions and control access to documents and datasets.',
    },
    {
      title: 'Track invoices and billing',
      text: 'Generate and email invoice PDFs, then track receivables and payables in dashboards.',
    },
  ]
  const stack = ['React.js', 'FastAPI', 'PostgreSQL', 'LLM APIs', 'RAG', 'Docker']
  const screenshots = [
    { src: '/projects/docufig/document-extraction.webp', label: 'Document AI', title: 'Add a PDF, image, or spreadsheet' },
    { src: '/projects/docufig/manufacturing-crm.webp', label: 'Business CRM', title: 'Turn enquiries into orders' },
    { src: '/projects/docufig/advanced-query-builder.png', label: 'Advanced querying', title: 'Join related datasets' },
    { src: '/projects/docufig/secure-sign-in.png', label: 'Workspace access', title: 'Sign in to a workspace' },
  ]
  const showLightbox = (index: number) => setLightboxIndex((index + screenshots.length) % screenshots.length)


  return (
    <>
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7 }}
      className="docufig-showcase glass-strong relative overflow-hidden rounded-[2rem] border border-primary/20 text-foreground shadow-2xl shadow-primary/5"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_8%,oklch(0.75_0.18_162/0.12),transparent_34%),radial-gradient(circle_at_92%_78%,oklch(0.68_0.18_285/0.1),transparent_32%)]" />
      <div className="relative grid lg:grid-cols-[0.9fr_1.1fr]">
        <div className="p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
          <div className="flex items-center gap-2.5 mb-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-blue-400">
              <Sparkles className="h-3.5 w-3.5" />
              Product showcase
            </span>
            <span className="text-xs text-muted-foreground">Built in-house</span>
          </div>
          <div className="mb-6 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="grid h-14 w-14 place-items-center rounded-xl bg-blue-500 text-base font-bold text-white shadow-lg shadow-blue-500/20"
            >
              DF
            </span>
            <h3 aria-label="DocuFig" className="text-3xl font-bold tracking-tight text-blue-400 sm:text-4xl">
              DocuFig
            </h3>
          </div>
          <p className="text-lg sm:text-xl font-medium text-foreground mb-4">
            AI-powered document intelligence and business operations
          </p>
          <p className="text-muted-foreground leading-relaxed mb-7">
            DocuFig turns PDFs, scans, and spreadsheets into structured data your team can review, search, and use in finance and operations workflows.
          </p>
          <div className="mb-8">
            <p className="mb-4 text-xs font-mono font-semibold uppercase tracking-[0.2em] text-blue-400">
              How teams can use it
            </p>
            <div className="space-y-4">
              {engineeringHighlights.map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-blue-500/15 text-blue-400">
                    <Check className="h-3 w-3" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-foreground">{item.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-blue-400">
              Core stack
            </p>
            <span className="text-[11px] text-muted-foreground">Full-stack · AI · Data</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {stack.map((item) => (
              <span key={item} className="rounded-full border border-border/60 bg-muted/35 px-3 py-1 text-xs text-muted-foreground">
                {item}
              </span>
            ))}
          </div>
          <Button asChild className="mt-7 w-fit rounded-full">
            <a href={enquiryLink('docufig', 'docufig')}>Request a product demo <ArrowUpRight className="ml-2 h-4 w-4" /></a>
          </Button>
        </div>

        <div className="docufig-visual-panel relative border-t border-border/60 bg-muted/15 p-5 sm:p-7 lg:border-l lg:border-t-0">
          <div className="absolute inset-0 opacity-50 bg-[linear-gradient(to_right,oklch(1_0_0/0.035)_1px,transparent_1px),linear-gradient(to_bottom,oklch(1_0_0/0.035)_1px,transparent_1px)] bg-[size:32px_32px]" />
          <div className="relative">
            <div className="mb-4 flex items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-400">Inside the product</p>
                <h4 className="mt-1 text-lg font-semibold text-foreground">DocuFig in use</h4>
              </div>
              <span className="hidden text-xs text-muted-foreground sm:block">Click to explore</span>
            </div>

            <ScreenshotCard
              screenshot={screenshots[featuredIndex]}
              featured
              onOpen={event => { galleryTrigger.current = event.currentTarget; showLightbox(featuredIndex) }}
            />
            <div className="mt-3 grid grid-cols-4 gap-2 sm:gap-3">
              {screenshots.map((screenshot, index) => (
                <button
                  key={screenshot.src}
                  type="button"
                  onClick={() => setFeaturedIndex(index)}
                  aria-label={`Show ${screenshot.title}`}
                  aria-pressed={index === featuredIndex}
                  title={screenshot.title}
                  className={cn(
                    'group relative aspect-[16/10] overflow-hidden rounded-lg border bg-white shadow-md transition',
                    index === featuredIndex ? 'border-blue-400 ring-2 ring-blue-400/60' : 'border-white/10 opacity-70 hover:opacity-100',
                  )}
                >
                  <img src={screenshot.src} alt="" loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
                </button>
              ))}
            </div>

            <div className="mt-4 grid sm:grid-cols-2 gap-3">
              {capabilities.map(({ icon: Icon, title, text }) => (
                <div key={title} className="docufig-capability-card rounded-xl border border-border/60 bg-background/45 p-3.5 backdrop-blur-md">
                  <div className="flex gap-3"><Icon className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" /><div><p className="text-xs font-semibold text-foreground">{title}</p><p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">{text}</p></div></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="relative border-t border-border/60 bg-muted/20 px-7 py-5 sm:px-10">
        <p className="text-sm text-muted-foreground"><span className="font-medium text-foreground">Example workflow.</span> Upload an invoice, review the extracted fields against the source, and use the verified data in reporting.</p>
      </div>
    </motion.article>

    <Dialog.Root open={lightboxIndex !== null} onOpenChange={open => { if (!open) setLightboxIndex(null) }}>
      {lightboxIndex !== null && <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-md" />
        <Dialog.Content
          aria-describedby={undefined}
          onCloseAutoFocus={event => { event.preventDefault(); galleryTrigger.current?.focus() }}
          onKeyDown={event => {
            if (event.key === 'ArrowRight') showLightbox(lightboxIndex + 1)
            if (event.key === 'ArrowLeft') showLightbox(lightboxIndex - 1)
          }}
          className="fixed left-1/2 top-1/2 z-[71] max-h-[92vh] w-max max-w-[96vw] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl motion-safe:animate-in motion-safe:fade-in"
        >
          <Dialog.Title className="sr-only">DocuFig screenshot gallery</Dialog.Title>
              <button
                onClick={() => setLightboxIndex(null)}
                aria-label="Close screenshot"
                className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-black/70 text-white backdrop-blur hover:bg-black"
              >
                <X className="h-5 w-5" />
              </button>
              <img src={screenshots[lightboxIndex].src} alt={`${screenshots[lightboxIndex].title}, enlarged`} className="max-h-[92vh] w-auto object-contain" />
              <button
                onClick={() => showLightbox(lightboxIndex - 1)}
                aria-label="Previous screenshot"
                className="absolute left-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-black/70 text-white backdrop-blur hover:bg-blue-500"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => showLightbox(lightboxIndex + 1)}
                aria-label="Next screenshot"
                className="absolute right-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-black/70 text-white backdrop-blur hover:bg-blue-500"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-black/90 to-transparent px-5 pb-4 pt-10 text-white">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-blue-400">{screenshots[lightboxIndex].label}</p>
                  <p className="text-sm font-semibold">{screenshots[lightboxIndex].title}</p>
                </div>
                <span className="text-xs tabular-nums text-white/70">{lightboxIndex + 1} / {screenshots.length}</span>
              </div>
        </Dialog.Content>
      </Dialog.Portal>}
    </Dialog.Root>
    </>
  )
}

function ScreenshotCard({
  screenshot,
  featured = false,
  onOpen,
}: {
  screenshot: { src: string; label: string; title: string }
  featured?: boolean
  onOpen: (event: MouseEvent<HTMLButtonElement>) => void
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Enlarge screenshot: ${screenshot.title}`}
      aria-haspopup="dialog"
      className="group relative block w-full overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] text-left shadow-xl"
    >
      <div className={cn('overflow-hidden bg-white', featured ? 'aspect-[16/9]' : 'aspect-[16/10]')}>
        <img
          src={screenshot.src}
          alt={`${screenshot.title} — document intelligence interface`}
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.025]"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/5 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3 sm:p-4">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-blue-400">{screenshot.label}</p>
          <p className={cn('mt-0.5 font-semibold text-white', featured ? 'text-sm sm:text-base' : 'text-xs sm:text-sm')}>{screenshot.title}</p>
        </div>
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/15 bg-black/40 text-white opacity-80 backdrop-blur transition group-hover:bg-blue-500 group-hover:text-white">
          <Maximize2 className="h-3.5 w-3.5" />
        </span>
      </div>
    </button>
  )
}

function ProjectCard({
  project,
  index,
  onClick,
}: {
  project: Project
  index: number
  onClick: (event: MouseEvent<HTMLButtonElement>) => void
}) {
  const tags = project.tags
    ? project.tags.split(',').map((t) => t.trim()).filter(Boolean)
    : []

  return (
    <motion.button
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.06, 0.3) }}
      onClick={onClick}
      aria-haspopup="dialog"
      className="group text-left relative overflow-hidden rounded-3xl glass hover:glass-strong transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/10"
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden rounded-t-3xl bg-muted/30">
        {hasProjectVisual(project.id) ? (
          <ProjectVisual id={project.id} />
        ) : project.imageUrl ? (
          <img
            src={project.imageUrl.replace(/\.(png|jpe?g|webp)$/i, '-v2.webp')}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 via-accent/10 to-chart-4/10">
            <span className="text-4xl font-bold gradient-text opacity-70">
              {project.title.slice(0, 2).toUpperCase()}
            </span>
          </div>
        )}

        {/* Top badges */}
        <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
          {project.featured && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full glass-strong text-xs font-medium">
              <Star className="h-3 w-3 fill-primary text-primary" />
              Featured
            </span>
          )}
          {project.year && (
            <span className="ml-auto inline-flex items-center gap-1 px-2.5 py-1 rounded-full glass-strong text-xs">
              <Calendar className="h-3 w-3" />
              {project.year}
            </span>
          )}
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
          <span className="inline-flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-full glass-strong">
            View details
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <Badge variant="secondary" className="shrink-0 text-xs">
            {project.category}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
          {project.description}
        </p>

        {/* Tags */}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-md text-xs bg-muted/40 border border-border/40 text-muted-foreground"
              >
                {tag}
              </span>
            ))}
            {tags.length > 3 && (
              <span className="px-2 py-0.5 text-xs text-muted-foreground">
                +{tags.length - 3} more
              </span>
            )}
          </div>
        )}
      </div>
    </motion.button>
  )
}

function ProjectModal({
  project,
  onClose,
  onRestoreFocus,
}: {
  project: Project | null
  onClose: () => void
  onRestoreFocus: () => void
}) {
  const tags = project?.tags
    ? project.tags.split(',').map((t) => t.trim()).filter(Boolean)
    : []

  return (
    <Dialog.Root open={!!project} onOpenChange={open => { if (!open) onClose() }}>
      {project && <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[65] bg-black/70 backdrop-blur-sm" />
        <Dialog.Content
          aria-describedby={undefined}
          onCloseAutoFocus={event => { event.preventDefault(); onRestoreFocus() }}
          className="glass-strong fixed left-1/2 top-1/2 z-[66] max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl motion-safe:animate-in motion-safe:fade-in"
        >
            {/* Close button */}
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full glass-strong flex items-center justify-center hover:bg-muted/60 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Image */}
            {hasProjectVisual(project.id) ? (
              <div className="relative aspect-[16/9] overflow-hidden rounded-t-3xl">
                <ProjectVisual id={project.id} />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              </div>
            ) : project.imageUrl && (
              <div className="relative aspect-[16/9] overflow-hidden rounded-t-3xl">
                <img
                  src={project.imageUrl.replace(/\.(png|jpe?g|webp)$/i, '-v2.webp')}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
              </div>
            )}

            {/* Body */}
            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary" className="rounded-full">
                  <Tag className="h-3 w-3 mr-1" />
                  {project.category}
                </Badge>
                {project.year && (
                  <Badge variant="outline" className="rounded-full">
                    <Calendar className="h-3 w-3 mr-1" />
                    {project.year}
                  </Badge>
                )}
                {project.featured && (
                  <Badge className="rounded-full">
                    <Star className="h-3 w-3 mr-1 fill-current" />
                    Featured
                  </Badge>
                )}
              </div>

              <Dialog.Title className="text-2xl font-bold sm:text-3xl">{project.title}</Dialog.Title>

              <p className="text-muted-foreground leading-relaxed">
                {project.longDescription || project.description}
              </p>

              {useCaseDetails[project.id] && (
                <dl className="grid gap-4 rounded-2xl border border-border/70 bg-background/35 p-5">
                  {useCaseDetails[project.id].map(([label, text]) => <div key={label}>
                    <dt className="text-sm font-semibold text-primary">{label}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</dd>
                  </div>)}
                </dl>
              )}

              {tags.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold mb-2 text-foreground/80">
                    Methods and tools
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-muted/40 border border-border/40 text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {(project.demoUrl || project.codeUrl) && (
                <div className="flex flex-wrap gap-3 pt-2">
                  {project.demoUrl && (
                    <Button asChild>
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Live Demo
                      </a>
                    </Button>
                  )}
                  {project.codeUrl && (
                    <Button asChild variant="outline">
                      <a
                        href={project.codeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="h-4 w-4 mr-2" />
                        View Code
                      </a>
                    </Button>
                  )}
                </div>
              )}
            </div>
        </Dialog.Content>
      </Dialog.Portal>}
    </Dialog.Root>
  )
}
