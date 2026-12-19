import { notFound } from 'next/navigation'
import { ContentPage, pageMetadata } from '@/components/consulting/content-page'
import { servicePages } from '@/data/minimal-site'

type ServiceRoute = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: ServiceRoute) {
  const { slug } = await params
  const service = servicePages.find(item => item.slug === slug)
  if (!service) notFound()
  return pageMetadata(service.title, service.summary, `/services/${slug}`)
}

export default async function ServicePage({ params }: ServiceRoute) {
  const { slug } = await params
  const service = servicePages.find(item => item.slug === slug)
  if (!service) notFound()
  return (
    <ContentPage title={service.title} intro={service.summary} backHref="/#services" backLabel="Services" booking>
      {service.details.map(([title, body]: readonly [string, string]) => <section key={title}><h2>{title}</h2><p>{body}</p></section>)}
    </ContentPage>
  )
}
