/**
 * Server-to-server bridge from akemis.com -> akemis-ledger.
 *
 * Supports:
 *  1) Native MCP Streamable HTTP (POST ${AKEMIS_LEDGER_URL}/api/mcp) with Bearer AKEMIS_LEDGER_MCP_TOKEN
 *  2) Authenticated REST ingest (POST ${AKEMIS_LEDGER_URL}/api/website/ingest) with x-akemis-ingest-key
 *
 * Keeps akemis.com stateless and lightweight while centralizing all analytics,
 * chatbot transcripts, AI opportunity summaries, and team alerts inside akemis-ledger.
 */

export type LedgerIngestKind = 'event' | 'conversation' | 'lead'

export interface BridgeResult {
  forwarded: boolean
  transport?: 'mcp' | 'rest'
  status?: number
}

const MCP_TOOL_BY_KIND: Record<LedgerIngestKind, string> = {
  event: 'website_events_ingest',
  conversation: 'website_conversations_upsert',
  lead: 'website_leads_ingest',
}

export async function forwardToAkemisLedger(
  kind: LedgerIngestKind,
  data: Record<string, unknown>
): Promise<BridgeResult> {
  const baseUrl = (process.env.AKEMIS_LEDGER_URL || '').replace(/\/$/, '')
  if (!baseUrl) return { forwarded: false }

  const mcpToken = process.env.AKEMIS_LEDGER_MCP_TOKEN
  const ingestSecret = process.env.WEBSITE_INGEST_SECRET

  try {
    if (mcpToken) {
      const res = await fetch(`${baseUrl}/api/mcp`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json, text/event-stream',
          Authorization: `Bearer ${mcpToken}`,
        },
        body: JSON.stringify({
          jsonrpc: '2.0',
          id: Date.now(),
          method: 'tools/call',
          params: {
            name: MCP_TOOL_BY_KIND[kind],
            arguments: data,
          },
        }),
        signal: AbortSignal.timeout(10_000),
      })
      if (res.ok || !ingestSecret) {
        return { forwarded: res.ok, transport: 'mcp', status: res.status }
      }
    }

    if (ingestSecret) {
      const res = await fetch(`${baseUrl}/api/website/ingest`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-akemis-ingest-key': ingestSecret,
        },
        body: JSON.stringify({ kind, data }),
        signal: AbortSignal.timeout(10_000),
      })
      return { forwarded: res.ok, transport: 'rest', status: res.status }
    }
  } catch (err) {
    console.error(`[ledger-bridge] ${kind} forward failed:`, err instanceof Error ? err.message : err)
  }

  return { forwarded: false }
}
