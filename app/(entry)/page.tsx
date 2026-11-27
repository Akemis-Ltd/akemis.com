import { cookies, headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { detectLocaleFromAcceptLanguage, isV4Locale } from '@/lib/v4-i18n'

export const dynamic = 'force-dynamic'

export default async function EntryRedirectPage() {
  const cookieStore = await cookies()
  const saved = cookieStore.get('akemis_lang')?.value
  if (isV4Locale(saved)) {
    redirect(`/${saved}`)
  }

  const hdrs = await headers()
  const acceptLanguage = hdrs.get('accept-language')
  const detected = detectLocaleFromAcceptLanguage(acceptLanguage)
  redirect(`/${detected}`)
}
