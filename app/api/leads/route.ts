import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { forwardToAkemisLedger } from '@/lib/ledger-bridge'

export const runtime = 'nodejs'

interface RawMessage {
  role?: unknown
  text?: unknown
  at?: unknown
}

function sanitizeMessages(input: unknown) {
  if (!Array.isArray(input)) return undefined
  const out = (input as RawMessage[])
    .slice(0, 100)
    .map((m) => {
      const role = m?.role === 'bot' ? 'bot' : 'user'
      const text = typeof m?.text === 'string' ? m.text.trim().slice(0, 4000) : ''
      const at = typeof m?.at === 'string' ? m.at.slice(0, 64) : undefined
      return text ? { role, text, ...(at ? { at } : {}) } : null
    })
    .filter((m): m is { role: 'user' | 'bot'; text: string; at?: string } => Boolean(m))
  return out.length ? out : undefined
}

async function sendFallbackSmtpAlert(lead: {
  name: string
  email: string
  company?: string
  lang: string
  topic?: string
  horizon?: string
  message: string
  referrer?: string
  conversation?: Array<{ role: string; text: string }>
}): Promise<boolean> {
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS
  const port = Number(process.env.SMTP_PORT || 465)
  if (!user || !pass || ![465, 587].includes(port)) return false

  const recipients = (process.env.LEAD_ALERT_RECIPIENTS || 'contact@akemis.com')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)

  const transcriptBlock = lead.conversation?.length
    ? `\n\n--- Scoping Assistant Transcript ---\n${lead.conversation
        .map((m) => `[${m.role.toUpperCase()}] ${m.text}`)
        .join('\n')}`
    : ''

  try {
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port,
      secure: port === 465,
      requireTLS: true,
      auth: { user, pass },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 10_000,
      disableFileAccess: true,
      disableUrlAccess: true,
    })

    const receipt = await transport.sendMail({
      from: process.env.MAIL_FROM || user,
      to: recipients,
      replyTo: lead.email,
      subject: `[Akemis Lead · ${lead.lang.toUpperCase()}] ${lead.topic || 'Website enquiry'} — ${lead.company || lead.name}`,
      text:
        `New inbound lead from akemis.com\n\n` +
        `Name: ${lead.name}\n` +
        `Email: ${lead.email}\n` +
        `Company: ${lead.company || '—'}\n` +
        `Language: ${lead.lang}\n` +
        `Topic: ${lead.topic || '—'}\n` +
        `Timeline: ${lead.horizon || '—'}\n` +
        `Referrer: ${lead.referrer || 'Direct'}\n\n` +
        `Brief:\n${lead.message}${transcriptBlock}`,
    })
    return Boolean(receipt.accepted && receipt.accepted.length > 0)
  } catch (err) {
    console.error('[api/leads] SMTP fallback failed:', err instanceof Error ? err.message : err)
    return false
  }
}

export async function POST(request: Request) {
  try {
    const raw = (await request.json().catch(() => null)) as Record<string, unknown> | null
    if (!raw || typeof raw !== 'object') {
      return NextResponse.json({ ok: false, error: 'invalid_json' }, { status: 400 })
    }

    // Silent honeypot check against automated spam
    if (typeof raw.website === 'string' && raw.website.trim().length > 0) {
      return NextResponse.json(
        { ok: true, delivered: true, forwarded: false, emailSent: false },
        { headers: { 'Cache-Control': 'no-store' } }
      )
    }

    const name = typeof raw.name === 'string' ? raw.name.trim().slice(0, 200) : ''
    const email = typeof raw.email === 'string' ? raw.email.trim().slice(0, 254) : ''
    const message = typeof raw.message === 'string' ? raw.message.trim().slice(0, 8000) : ''

    if (
      !name ||
      /[\r\n]/.test(name) ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      message.length < 3
    ) {
      return NextResponse.json({ ok: false, error: 'validation_failed' }, { status: 400 })
    }

    const company = typeof raw.company === 'string' ? raw.company.trim().slice(0, 200) : undefined
    const lang = typeof raw.lang === 'string' ? raw.lang.trim().slice(0, 16) : 'en'
    const referrer = typeof raw.referrer === 'string' ? raw.referrer.slice(0, 1000) : undefined
    const landingPath = typeof raw.landingPath === 'string' ? raw.landingPath.trim().slice(0, 500) : undefined
    const utmSource = typeof raw.utmSource === 'string' ? raw.utmSource.trim().slice(0, 120) : undefined
    const utmMedium = typeof raw.utmMedium === 'string' ? raw.utmMedium.trim().slice(0, 120) : undefined
    const utmCampaign = typeof raw.utmCampaign === 'string' ? raw.utmCampaign.trim().slice(0, 160) : undefined
    const utmContent = typeof raw.utmContent === 'string' ? raw.utmContent.trim().slice(0, 160) : undefined
    const topic = typeof raw.topic === 'string' ? raw.topic.trim().slice(0, 200) : undefined
    const horizon = typeof raw.horizon === 'string' ? raw.horizon.trim().slice(0, 120) : undefined
    const conversationId =
      typeof raw.conversationId === 'string' ? raw.conversationId.trim().slice(0, 120) : undefined
    const conversation = sanitizeMessages(raw.conversation)

    const payload = {
      name,
      email,
      ...(company ? { company } : {}),
      lang,
      ...(referrer ? { referrer } : {}),
      ...(landingPath ? { landingPath } : {}),
      ...(utmSource ? { utmSource } : {}),
      ...(utmMedium ? { utmMedium } : {}),
      ...(utmCampaign ? { utmCampaign } : {}),
      ...(utmContent ? { utmContent } : {}),
      ...(topic ? { topic } : {}),
      ...(horizon ? { horizon } : {}),
      message,
      ...(conversationId ? { conversationId } : {}),
      ...(conversation ? { conversation } : {}),
    }

    // 1. Primary path: forward directly to akemis-ledger (MCP or REST ingest)
    //    akemis-ledger stores the lead, runs the zero-data-retention AI Opportunity Summarizer,
    //    and emails the Akemis team (Philippe, Hope, Alej).
    const bridge = await forwardToAkemisLedger('lead', payload)

    // 2. Fallback path: if akemis-ledger bridge isn't live/configured yet, send via Vercel SMTP
    //    so zero leads are ever lost while PR #287 is being merged.
    let emailSent = false
    if (!bridge.forwarded) {
      emailSent = await sendFallbackSmtpAlert(payload)
    }

    return NextResponse.json(
      {
        ok: true,
        delivered: bridge.forwarded || emailSent,
        forwarded: bridge.forwarded,
        transport: bridge.transport,
        emailSent,
      },
      { headers: { 'Cache-Control': 'no-store' } }
    )
  } catch (err) {
    console.error('[api/leads] Error:', err instanceof Error ? err.message : err)
    return NextResponse.json({ ok: false, error: 'server_error' }, { status: 500 })
  }
}
