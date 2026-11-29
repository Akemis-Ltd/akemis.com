import type { MetadataRoute } from 'next'
import { V4_LOCALES } from '@/lib/v4-i18n'
import { VERTICAL_SLUGS } from '@/lib/v4-verticals'
import { PLAYBOOK_SLUGS } from '@/lib/v5-playbooks'
import { LEGAL_SLUGS } from '@/lib/v5-legal'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date('2026-11-29')
  const entries: MetadataRoute.Sitemap = []

  const addLocalizedRoute = (
    suffix: string,
    priorityEn: number,
    priorityOther: number,
    changeFrequency: 'weekly' | 'monthly' = 'weekly'
  ) => {
    const languages = Object.fromEntries(
      V4_LOCALES.map((l) => [l, `https://akemis.com/${l}${suffix}`])
    )
    for (const lang of V4_LOCALES) {
      entries.push({
        url: `https://akemis.com/${lang}${suffix}`,
        lastModified: now,
        changeFrequency,
        priority: lang === 'en' ? priorityEn : priorityOther,
        alternates: { languages },
      })
    }
  }

  addLocalizedRoute('', 1.0, 0.9, 'weekly')
  for (const slug of VERTICAL_SLUGS) {
    addLocalizedRoute(`/${slug}`, 0.9, 0.85, 'weekly')
  }
  addLocalizedRoute('/playbooks', 0.9, 0.85, 'weekly')
  for (const slug of PLAYBOOK_SLUGS) {
    addLocalizedRoute(`/playbooks/${slug}`, 0.85, 0.8, 'monthly')
  }
  for (const slug of LEGAL_SLUGS) {
    addLocalizedRoute(`/${slug}`, 0.4, 0.35, 'monthly')
  }

  return entries
}
