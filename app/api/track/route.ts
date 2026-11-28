import { NextResponse } from 'next/server'
import { forwardToAkemisLedger } from '@/lib/ledger-bridge'

export const runtime = 'nodejs'

const ALLOWED_EVENTS = new Set([
  'pageview',
  'engage_3d',
  'engage_roi',
  'roi_pdf_requested',
  'chatbot_open',
  'lead_submitted',
])

function cleanStr(val: unknown, max: number): string | undefined {
  if (typeof val !== 'string') return undefined
  const trimmed = val.trim().slice(0, max)
  return trimmed || undefined
}

export async function POST(request: Request) {
  try {
    const raw = (await request.json().catch(() => null)) as Record<string, unknown> | null
    if (!raw || typeof raw !== 'object') {
      return NextResponse.json({ ok: false, error: 'invalid_json' }, { status: 400 })
    }

    const candidate =
      typeof raw.eventType === 'string'
        ? raw.eventType
        : typeof raw.event === 'string'
          ? raw.event
          : 'pageview'

    const eventType = ALLOWED_EVENTS.has(candidate) ? candidate : 'pageview'
    const lang = cleanStr(raw.lang, 16) ?? 'en'
    const referrer = cleanStr(raw.referrer, 1000)
    const path = typeof raw.path === 'string' && raw.path.startsWith('/') ? raw.path.slice(0, 500) : '/'
    const detail = cleanStr(raw.detail, 500)
    const utmSource = cleanStr(raw.utmSource, 120)
    const utmMedium = cleanStr(raw.utmMedium, 120)
    const utmCampaign = cleanStr(raw.utmCampaign, 160)
    const utmContent = cleanStr(raw.utmContent, 160)

    const bridge = await forwardToAkemisLedger('event', {
      eventType,
      lang,
      ...(referrer ? { referrer } : {}),
      path,
      ...(detail ? { detail } : {}),
      ...(utmSource ? { utmSource } : {}),
      ...(utmMedium ? { utmMedium } : {}),
      ...(utmCampaign ? { utmCampaign } : {}),
      ...(utmContent ? { utmContent } : {}),
    })

    return NextResponse.json(
      { ok: true, forwarded: bridge.forwarded },
      { headers: { 'Cache-Control': 'no-store' } }
    )
  } catch {
    return NextResponse.json(
      { ok: true, forwarded: false },
      { headers: { 'Cache-Control': 'no-store' } }
    )
  }
}
