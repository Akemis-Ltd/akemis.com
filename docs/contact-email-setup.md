# Contact email via Google SMTP

The four-language contact form posts to /api/contact. Nodemailer sends plain-text
mail using authenticated TLS, matching the Innoledge implementation.
The recipient is fixed to contact@akemis.com. Configure the inbound alias to route
that address to invoicing@akemis.com. The visitor is used only as Reply-To.

## Activation

Set these server-only variables in the akemis-com Vercel project for Preview and
Production, then redeploy the applicable environment:

- SMTP_USER: the Google mailbox authorised to send Akemis mail.
- SMTP_PASS: that mailbox's Google app password; enter directly as a secret in Vercel.
- SMTP_HOST: optional, defaults to smtp.gmail.com.
- SMTP_PORT: optional, defaults to 465 (TLS); 587 requires STARTTLS.
- MAIL_FROM: optional, defaults to SMTP_USER. Any alternative must be an authorised
  sending address for that mailbox.

Do not copy Innoledge credentials without authorisation. No Resend account or
RESEND_API_KEY is required. An incoming alias alone is not an SMTP login.
After configuration and alias creation, arrange one authorised test enquiry and
confirm inbox arrival. SMTP acceptance alone does not prove inbox delivery.

Missing credentials return 503; rejected or failed SMTP sends return 502. The
form preserves the visitor's text on failure. Secrets and messages are not logged.
Requests have origin validation, a honeypot and a 24 KB body limit. Configure
production rate limiting separately before public launch. SMTP has no provider
idempotency guarantee: a retry after an ambiguous timeout may duplicate a message.

## Verification

Run node --experimental-strip-types --test tests/contact.test.mjs, npm run lint,
and npm run build. Tests use a mock sender and never send real mail.
