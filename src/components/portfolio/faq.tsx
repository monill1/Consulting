'use client'

import { motion } from 'framer-motion'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { faqs } from '@/data/consulting'
import { fadeUp } from './motion-utils'

export function Faq() {
  return (
    <section id="faq" className="relative px-4 py-24">
      <div className="container mx-auto max-w-3xl">
        <motion.div {...fadeUp} className="mb-10 text-center">
          <p className="mb-3 font-mono text-sm text-primary">FAQ</p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">Questions we hear <span className="gradient-text">every week</span></h2>
        </motion.div>
        <motion.div {...fadeUp} className="glass rounded-3xl px-5 sm:px-8">
          <Accordion type="single" collapsible defaultValue="item-0">
            {faqs.map(([q, a], i) => <AccordionItem key={q} value={`item-${i}`} className="border-border/60 last:border-b-0">
              <AccordionTrigger className="py-5 text-left text-base font-semibold hover:no-underline">{q}</AccordionTrigger>
              <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">{a}</AccordionContent>
            </AccordionItem>)}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
