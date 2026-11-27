import { notFound } from 'next/navigation'
import { DM_Sans, Instrument_Serif, Manrope } from 'next/font/google'
import { isV4Locale, V4_LOCALES } from '@/lib/v4-i18n'
import '../../v4-signature.css'

const body = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-body',
})

const heading = Manrope({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-heading',
})

const editorial = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-editorial',
})

export const dynamicParams = false

export function generateStaticParams() {
  return V4_LOCALES.map((lang) => ({ lang }))
}

export default async function SiteLocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  if (!isV4Locale(lang)) notFound()

  return (
    <html lang={lang}>
      <head>
        <link rel="alternate" type="text/plain" title="LLM Context" href="/llms.txt" />
      </head>
      <body className={`${body.variable} ${heading.variable} ${editorial.variable}`}>
        {children}
      </body>
    </html>
  )
}
