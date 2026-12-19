import type { ReactNode } from 'react'
import { ContentPage } from '@/components/consulting/content-page'

export function PolicyPage({ title, children }: { title: string; children: ReactNode }) {
  return <ContentPage title={title}>{children}</ContentPage>
}
