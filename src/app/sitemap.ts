import type { MetadataRoute } from 'next'
import { indexablePaths } from '@/data/minimal-site'
import { site } from '@/data/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', ...indexablePaths].map(path => ({ url: new URL(path, site.url).href }))
}
