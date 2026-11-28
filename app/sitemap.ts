import type { MetadataRoute } from 'next'
import { V4_LOCALES } from '@/lib/v4-i18n'
import { VERTICAL_SLUGS } from '@/lib/v4-verticals'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date('2026-11-28')
  const entries: MetadataRoute.Sitemap = []

  const homeLanguages = Object.fromEntries(
    V4_LOCALES.map((l) => [l, `https://akemis.com/${l}`])
  )
  for (const lang of V4_LOCALES) {
    entries.push({
      url: `https://akemis.com/${lang}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: lang === 'en' ? 1.0 : 0.9,
      alternates: { languages: homeLanguages },
    })
  }

  for (const slug of VERTICAL_SLUGS) {
    const languages = Object.fromEntries(
      V4_LOCALES.map((l) => [l, `https://akemis.com/${l}/${slug}`])
    )
    for (const lang of V4_LOCALES) {
      entries.push({
        url: `https://akemis.com/${lang}/${slug}`,
        lastModified: now,
        changeFrequency: 'weekly',
        priority: lang === 'en' ? 0.9 : 0.85,
        alternates: { languages },
      })
    }
  }

  return entries
}
