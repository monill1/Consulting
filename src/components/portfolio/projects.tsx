'use client'

import { useState, useRef, type MouseEvent } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { motion } from 'framer-motion'
import { ExternalLink, Github, Star, Calendar, Tag, X, ArrowUpRight, Maximize2, ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { Project } from '@/hooks/use-portfolio-data'
import { enquiryLink, useCaseDetails } from '@/data/consulting'
import { cn } from '@/lib/utils'
import { ProjectVisual, hasProjectVisual } from './project-visuals'

export function Projects({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<Project | null>(null)
  const projectTrigger = useRef<HTMLButtonElement>(null)

  const flagship = projects.find((project) => project.id === 'docufig')
  const examples = projects
    .filter(project => project.id !== 'docufig')
    .sort((a, b) => Number(b.featured) - Number(a.featured) || a.order - b.order)

  return (
    <section id="projects" className="relative px-5 py-16 sm:py-24">
      <div className="container mx-auto max-w-6xl">
        <h2 className="mb-8 text-4xl font-semibold tracking-tight sm:text-5xl">See it in practice</h2>
        {flagship && <DocuFigShowcase />}

        {examples.length > 0 && (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {examples.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onClick={event => { projectTrigger.current = event.currentTarget; setSelected(project) }}
              />
            ))}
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
  const screenshots = [
    { src: '/projects/docufig/document-extraction.webp', label: 'Document AI', title: 'Add a PDF, image, or spreadsheet' },
    { src: '/projects/docufig/manufacturing-crm.webp', label: 'Business CRM', title: 'Turn enquiries into orders' },
    { src: '/projects/docufig/advanced-query-builder.png', label: 'Advanced querying', title: 'Join related datasets' },
    { src: '/projects/docufig/secure-sign-in.png', label: 'Workspace access', title: 'Sign in to a workspace' },
  ]
  const showLightbox = (index: number) => setLightboxIndex((index + screenshots.length) % screenshots.length)


  return (
    <>
    <motion.article id="docufig"
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7 }}
      className="docufig-showcase glass-strong relative overflow-hidden rounded-[2rem] border border-primary/20 text-foreground shadow-2xl shadow-primary/5"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_8%,oklch(0.75_0.18_162/0.12),transparent_34%),radial-gradient(circle_at_92%_78%,oklch(0.68_0.18_285/0.1),transparent_32%)]" />
      <div className="relative grid lg:grid-cols-[0.9fr_1.1fr]">
        <div className="p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
          <p className="mb-3 text-sm font-medium text-blue-400">In-house product</p>
          <h3 className="text-4xl font-semibold tracking-tight">DocuFig</h3>
          <p className="mt-4 max-w-sm leading-relaxed text-muted-foreground">
            Extract invoice data, check answers against source documents, and report on the results from one workspace.
          </p>
          <Button asChild className="mt-7 w-fit rounded-full">
            <a href={enquiryLink('docufig', 'docufig')}>Request a product demo <ArrowUpRight className="ml-2 h-4 w-4" /></a>
          </Button>
        </div>

        <div className="docufig-visual-panel relative border-t border-border/60 bg-muted/15 p-5 sm:p-7 lg:border-l lg:border-t-0">
          <div className="absolute inset-0 opacity-50 bg-[linear-gradient(to_right,oklch(1_0_0/0.035)_1px,transparent_1px),linear-gradient(to_bottom,oklch(1_0_0/0.035)_1px,transparent_1px)] bg-[size:32px_32px]" />
          <div className="relative">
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

          </div>
        </div>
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
