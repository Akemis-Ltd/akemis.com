import { NextResponse } from 'next/server'
import { forwardToAkemisLedger } from '@/lib/ledger-bridge'

export const runtime = 'nodejs'

interface RawMessage {
  role?: unknown
  text?: unknown
  at?: unknown
}

export async function POST(request: Request) {
  try {
    const raw = (await request.json().catch(() => null)) as Record<string, unknown> | null
    if (!raw || typeof raw !== 'object') {
      return NextResponse.json({ ok: false, error: 'invalid_json' }, { status: 400 })
    }

    const externalIdRaw =
      typeof raw.externalId === 'string'
        ? raw.externalId
        : typeof raw.id === 'string'
          ? raw.id
          : ''
    const externalId = externalIdRaw.trim().slice(0, 120)
    if (externalId.length < 3) {
      return NextResponse.json({ ok: false, error: 'invalid_id' }, { status: 400 })
    }

    const lang = typeof raw.lang === 'string' ? raw.lang.slice(0, 16) : 'en'
    const referrer = typeof raw.referrer === 'string' ? raw.referrer.slice(0, 1000) : undefined

    const rawMessages = Array.isArray(raw.messages) ? (raw.messages as RawMessage[]) : []
    const messages = rawMessages
      .slice(0, 100)
      .map((m) => {
        const role = m?.role === 'bot' ? 'bot' : 'user'
        const text = typeof m?.text === 'string' ? m.text.trim().slice(0, 4000) : ''
        const at = typeof m?.at === 'string' ? m.at.slice(0, 64) : undefined
        return text ? { role, text, ...(at ? { at } : {}) } : null
      })
      .filter((m): m is { role: 'user' | 'bot'; text: string; at?: string } => Boolean(m))

    const bridge = await forwardToAkemisLedger('conversation', {
      externalId,
      lang,
      ...(referrer ? { referrer } : {}),
      messages,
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
