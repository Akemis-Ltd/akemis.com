import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { AkemisV4Site } from '@/components/akemis-v4-site'
import { AkemisVerticalPage } from '@/components/akemis-vertical-page'
import { AkemisPlaybooksPage } from '@/components/akemis-playbooks-page'
import { AkemisLegalPage } from '@/components/akemis-legal-page'
import { isV4Locale, V4_DICT, V4_LOCALES, type V4Locale } from '@/lib/v4-i18n'
import { isVerticalSlug, VERTICAL_COPY, type VerticalSlug } from '@/lib/v4-verticals'
import {
  getPlaybookEntry,
  isPlaybookSlug,
  PLAYBOOK_SLUGS,
  PLAYBOOKS_BUNDLE,
  type PlaybookSlug,
} from '@/lib/v5-playbooks'
import { getLegalDoc, isLegalSlug, LEGAL_SLUGS, type LegalSlug } from '@/lib/v5-legal'

const LEGACY_SECTIONS = ['', 'ai', 'consulting', 'freelancers', 'about', 'contact'] as const
const VERTICAL_ROUTES = ['saas-replacement', 'ai-quoting', 'finance-ai-workflows'] as const

type ResolvedRoute =
  | { kind: 'home'; section?: string }
  | { kind: 'vertical'; slug: VerticalSlug }
  | { kind: 'playbooks_hub' }
  | { kind: 'playbook'; slug: PlaybookSlug }
  | { kind: 'legal'; slug: LegalSlug }

type Props = { params: Promise<{ lang: string; slug?: string[] }> }

export const dynamicParams = false

export function generateStaticParams() {
  const params: Array<{ slug: string[] }> = []
  for (const r of LEGACY_SECTIONS) params.push({ slug: r ? [r] : [] })
  for (const r of VERTICAL_ROUTES) params.push({ slug: [r] })
  params.push({ slug: ['playbooks'] })
  for (const p of PLAYBOOK_SLUGS) params.push({ slug: ['playbooks', p] })
  for (const l of LEGAL_SLUGS) params.push({ slug: [l] })
  return params
}

async function resolveParams(params: Props['params']): Promise<{
  lang: V4Locale
  resolved: ResolvedRoute
}> {
  const { lang, slug = [] } = await params
  if (!isV4Locale(lang)) notFound()

  if (slug.length === 0) {
    return { lang, resolved: { kind: 'home' } }
  }

  if (slug.length === 1) {
    const seg = slug[0]
    if ((LEGACY_SECTIONS as readonly string[]).includes(seg)) {
      return { lang, resolved: { kind: 'home', section: seg } }
    }
    if (isVerticalSlug(seg)) {
      return { lang, resolved: { kind: 'vertical', slug: seg } }
    }
    if (seg === 'playbooks') {
      return { lang, resolved: { kind: 'playbooks_hub' } }
    }
    if (isLegalSlug(seg)) {
      return { lang, resolved: { kind: 'legal', slug: seg } }
    }
  }

  if (slug.length === 2 && slug[0] === 'playbooks' && isPlaybookSlug(slug[1])) {
    return { lang, resolved: { kind: 'playbook', slug: slug[1] } }
  }

  notFound()
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, resolved } = await resolveParams(params)
  const baseCopy = V4_DICT[lang]

  let title = baseCopy.metaTitle
  let description = baseCopy.metaDesc
  let suffix = ''

  if (resolved.kind === 'vertical') {
    const vCopy = VERTICAL_COPY[resolved.slug][lang]
    title = vCopy.metaTitle
    description = vCopy.metaDesc
    suffix = `/${resolved.slug}`
  } else if (resolved.kind === 'playbooks_hub') {
    const pb = PLAYBOOKS_BUNDLE[lang]
    title = `${pb.hubTitle} | Akemis`
    description = pb.hubSub
    suffix = '/playbooks'
  } else if (resolved.kind === 'playbook') {
    const entry = getPlaybookEntry(lang, resolved.slug)
    title = entry.metaTitle
    description = entry.metaDesc
    suffix = `/playbooks/${resolved.slug}`
  } else if (resolved.kind === 'legal') {
    const doc = getLegalDoc(lang, resolved.slug)
    title = doc.metaTitle
    description = doc.metaDesc
    suffix = `/${resolved.slug}`
  }

  const canonicalUrl = `/${lang}${suffix}`

  return {
    metadataBase: new URL('https://akemis.com'),
    title,
    description,
    robots:
      process.env.VERCEL_ENV === 'preview'
        ? { index: false, follow: false }
        : {
            index: true,
            follow: true,
            googleBot: {
              index: true,
              follow: true,
              'max-snippet': -1,
              'max-image-preview': 'large',
            },
          },
    alternates: {
      canonical: canonicalUrl,
      languages: {
        ...Object.fromEntries(V4_LOCALES.map((l) => [l, `/${l}${suffix}`])),
        'x-default': `/en${suffix}`,
      },
    },
    openGraph: {
      title,
      description,
      url: `https://akemis.com${canonicalUrl}`,
      type: resolved.kind === 'playbook' ? 'article' : 'website',
      siteName: 'Akemis Limited',
      locale: baseCopy.ogLocale,
      images: [
        {
          url: '/images/bg-hk-harbour-editorial.jpg',
          width: 1408,
          height: 768,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/images/bg-hk-harbour-editorial.jpg'],
    },
  }
}

function buildOrgNode() {
  return {
    '@type': 'Organization',
    '@id': 'https://akemis.com/#organization',
    name: 'Akemis Limited',
    alternateName: 'Akemis',
    url: 'https://akemis.com',
    logo: 'https://akemis.com/images/logo.png',
    email: 'contact@akemis.com',
    foundingDate: '2003',
    disambiguatingDescription:
      'Akemis Limited (akemis.com) is an international B2B software engineering studio based in Hong Kong since 2003, specializing in owned business applications, AI-operable (MCP) architectures, and multi-currency operations software. Distinct from akemis.ch, akemi.de, and akemi-consulting.fr.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Hong Kong',
      addressCountry: 'HK',
    },
    areaServed: 'Worldwide',
    knowsLanguage: [...V4_LOCALES],
  }
}

function buildHomeJsonLd(lang: V4Locale) {
  const copy = V4_DICT[lang]
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrgNode(),
      {
        '@type': 'ProfessionalService',
        name: 'Owned Business Applications & AI-Operable (MCP) Software',
        provider: { '@id': 'https://akemis.com/#organization' },
        areaServed: 'Worldwide',
        description: copy.metaDesc,
        url: `https://akemis.com/${lang}`,
      },
      {
        '@type': 'HowTo',
        name: copy.procH2,
        totalTime: 'P6W',
        step: copy.steps.map((st, idx) => ({
          '@type': 'HowToStep',
          position: idx + 1,
          name: `${st.short} (${st.duration})`,
          text: st.summary,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: copy.faqs.map(([q, a]) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      },
    ],
  }
}

function buildVerticalJsonLd(lang: V4Locale, slug: VerticalSlug) {
  const v = VERTICAL_COPY[slug][lang]
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrgNode(),
      {
        '@type': 'Service',
        name: v.metaTitle,
        provider: { '@id': 'https://akemis.com/#organization' },
        areaServed: 'Worldwide',
        description: v.metaDesc,
        url: `https://akemis.com/${lang}/${slug}`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Akemis', item: `https://akemis.com/${lang}` },
          { '@type': 'ListItem', position: 2, name: v.formTopic, item: `https://akemis.com/${lang}/${slug}` },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: v.faqs.map(([q, a]) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      },
    ],
  }
}

function buildPlaybookJsonLd(lang: V4Locale, slug: PlaybookSlug) {
  const entry = getPlaybookEntry(lang, slug)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrgNode(),
      {
        '@type': 'TechArticle',
        headline: entry.title,
        description: entry.metaDesc,
        author: { '@id': 'https://akemis.com/#organization' },
        publisher: { '@id': 'https://akemis.com/#organization' },
        url: `https://akemis.com/${lang}/playbooks/${slug}`,
        inLanguage: lang,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Akemis', item: `https://akemis.com/${lang}` },
          { '@type': 'ListItem', position: 2, name: 'Playbooks', item: `https://akemis.com/${lang}/playbooks` },
          { '@type': 'ListItem', position: 3, name: entry.title, item: `https://akemis.com/${lang}/playbooks/${slug}` },
        ],
      },
    ],
  }
}

export default async function SiteLocalePage({ params }: Props) {
  const { lang, resolved } = await resolveParams(params)

  if (resolved.kind === 'vertical') {
    const jsonLd = buildVerticalJsonLd(lang, resolved.slug)
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AkemisVerticalPage lang={lang} slug={resolved.slug} />
      </>
    )
  }

  if (resolved.kind === 'playbooks_hub') {
    return <AkemisPlaybooksPage lang={lang} />
  }

  if (resolved.kind === 'playbook') {
    const jsonLd = buildPlaybookJsonLd(lang, resolved.slug)
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AkemisPlaybooksPage lang={lang} slug={resolved.slug} />
      </>
    )
  }

  if (resolved.kind === 'legal') {
    return <AkemisLegalPage lang={lang} slug={resolved.slug} />
  }

  const jsonLd = buildHomeJsonLd(lang)
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AkemisV4Site lang={lang} initialSection={resolved.section || undefined} />
    </>
  )
}
