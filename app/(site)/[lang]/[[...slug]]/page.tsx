import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { AkemisV4Site } from '@/components/akemis-v4-site'
import { isV4Locale, V4_DICT, V4_LOCALES, type V4Locale } from '@/lib/v4-i18n'

const ALLOWED_SLUGS = [
  '',
  'ai',
  'consulting',
  'freelancers',
  'about',
  'contact',
  'saas-replacement',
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
  const { lang } = await resolveParams(params)
  const copy = V4_DICT[lang]
  const canonicalUrl = `/${lang}`

  return {
    metadataBase: new URL('https://akemis.com'),
    title: copy.metaTitle,
    description: copy.metaDesc,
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
        ...Object.fromEntries(V4_LOCALES.map((l) => [l, `/${l}`])),
        'x-default': '/en',
      },
    },
    openGraph: {
      title: copy.metaTitle,
      description: copy.metaDesc,
      url: `https://akemis.com/${lang}`,
      type: 'website',
      siteName: 'Akemis Limited',
      locale: copy.ogLocale,
      images: [
        {
          url: '/images/bg-hk-harbour-editorial.jpg',
          width: 1408,
          height: 768,
          alt: 'Akemis — Custom & Agentic AI Applications Studio',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: copy.metaTitle,
      description: copy.metaDesc,
      images: ['/images/bg-hk-harbour-editorial.jpg'],
    },
  }
}

function buildJsonLd(lang: V4Locale) {
  const copy = V4_DICT[lang]
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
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
      },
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

export default async function SiteLocalePage({ params }: Props) {
  const { lang, route } = await resolveParams(params)
  const jsonLd = buildJsonLd(lang)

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
