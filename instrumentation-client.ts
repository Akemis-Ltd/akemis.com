// Browser error reporting to Akemis's own error tracker (GlitchTip, Sentry-compatible).
// NEXT_PUBLIC_SENTRY_DSN is set in Vercel and inlined at build; unset = off.
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN || undefined,
  environment: process.env.NEXT_PUBLIC_VERCEL_ENV || process.env.NODE_ENV,
  // Errors only: no performance tracing, no session replay (GlitchTip has none).
  tracesSampleRate: 0,
  // No IP addresses, cookies or form contents on error reports.
  sendDefaultPii: false,
});

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
