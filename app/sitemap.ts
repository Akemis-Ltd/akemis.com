import type { MetadataRoute } from 'next'
import { V4_LOCALES } from '@/lib/v4-i18n'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    V4_LOCALES.map((l) => [l, `https://akemis.com/${l}`])
  )

  return V4_LOCALES.map((lang) => ({
    url: `https://akemis.com/${lang}`,
    lastModified: new Date('2026-11-27'),
    changeFrequency: 'weekly' as const,
    priority: lang === 'en' ? 1.0 : 0.9,
    alternates: {
      languages,
    },
  }))
}
