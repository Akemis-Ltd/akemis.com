import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { AkemisV4Site } from '@/components/akemis-v4-site'
import { AkemisVerticalPage } from '@/components/akemis-vertical-page'
import { isV4Locale, V4_DICT, V4_LOCALES, type V4Locale } from '@/lib/v4-i18n'
import { isVerticalSlug, VERTICAL_COPY, type VerticalSlug } from '@/lib/v4-verticals'

const ALLOWED_SLUGS = [
  '',
  'ai',
  'consulting',
  'freelancers',
  'about',
  'contact',
  'saas-replacement',
  'ai-quoting',
  'finance-ai-workflows',
] as const

type AllowedSlug = (typeof ALLOWED_SLUGS)[number]
type Props = { params: Promise<{ lang: string; slug?: string[] }> }

export const dynamicParams = false

export function generateStaticParams() {
  return ALLOWED_SLUGS.map((route) => ({ slug: route ? [route] : [] }))
}

async function resolveParams(params: Props['params']): Promise<{
  lang: V4Locale
  route: AllowedSlug
}> {
  const { lang, slug = [] } = await params
  const route = slug.join('/')
  if (!isV4Locale(lang) || !(ALLOWED_SLUGS as readonly string[]).includes(route)) {
    notFound()
  }
  return { lang, route: route as AllowedSlug }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, route } = await resolveParams(params)
  const baseCopy = V4_DICT[lang]
  const isVertical = isVerticalSlug(route)
  const vCopy = isVertical ? VERTICAL_COPY[route][lang] : null

  const title = vCopy ? vCopy.metaTitle : baseCopy.metaTitle
  const description = vCopy ? vCopy.metaDesc : baseCopy.metaDesc
  const suffix = isVertical ? `/${route}` : ''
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
      type: 'website',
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
      'Akemis Limited (akemis.com) is an international B2B software engineering studio based in Hong Kong since 2003, specializing in rapid custom and agentic AI application development and Akemis Ledger. Distinct from akemis.ch (fashion), akemi.de (chemicals), and akemi-consulting.fr (accounting).',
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
        name: 'Rapid Custom & Agentic AI Application Development',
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
          acceptedAnswer: {
            '@type': 'Answer',
            text: a,
          },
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
          {
            '@type': 'ListItem',
            position: 2,
            name: v.formTopic,
            item: `https://akemis.com/${lang}/${slug}`,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: v.faqs.map(([q, a]) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: a,
          },
        })),
      },
    ],
  }
}

export default async function SiteLocalePage({ params }: Props) {
  const { lang, route } = await resolveParams(params)

  if (isVerticalSlug(route)) {
    const jsonLd = buildVerticalJsonLd(lang, route)
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AkemisVerticalPage lang={lang} slug={route} />
      </>
    )
  }

  const jsonLd = buildHomeJsonLd(lang)
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AkemisV4Site lang={lang} initialSection={route || undefined} />
    </>
  )
}
