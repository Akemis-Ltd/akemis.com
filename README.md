# akemis.com

Source of the public Akemis website, served at <https://akemis.com>.
Next.js (App Router) with React 19 and Tailwind CSS v4, deployed on Vercel.

## Where things live

| What | Where |
|---|---|
| Home page and site shell | `app/(site)/[lang]/[[...slug]]/page.tsx`, `components/akemis-v4-site.tsx` |
| Home page copy (all languages) | `lib/v4-i18n.ts` |
| Vertical pages | `lib/v4-verticals.ts`, `components/akemis-vertical-page.tsx` |
| Playbooks | `lib/v5-playbooks.ts`, `lib/v5-playbooks-intl.ts` |
| Legal and security pages | `lib/v5-legal.ts`, `lib/v5-legal-intl.ts` |
| Styles | `app/globals.css`, `app/v4-signature.css` |
| Lead and contact endpoints | `app/api/leads`, `app/api/contact`, `app/api/conversations`, `app/api/track` |

Languages: `en`, `fr`, `es`, `de`, `zh-Hans`, `zh-Hant` (see `V4_LOCALES` in `lib/v4-i18n.ts`).
Website copy is edited in the TypeScript dictionaries above, not in the components.

## Run locally

```bash
npm ci
npm run dev      # http://localhost:3000
npm run lint
npm run build
node --test tests/contact.test.mjs   # contact handler tests
```

## Configuration

Server-only variables are set in the Vercel project, never committed:

- Mail: `SMTP_USER`, `SMTP_PASS`, optional `SMTP_HOST`, `SMTP_PORT`, `MAIL_FROM`, `LEAD_ALERT_RECIPIENTS`
  (see `docs/contact-email-setup.md`).
- Akemis Ledger bridge: `AKEMIS_LEDGER_URL`, `AKEMIS_LEDGER_MCP_TOKEN`, `WEBSITE_INGEST_SECRET`.

## Deploying

Vercel builds every push. Pull requests get a preview deployment; merges to `main`
deploy to production.

The repository is public: never commit credentials, client data or private notes.
