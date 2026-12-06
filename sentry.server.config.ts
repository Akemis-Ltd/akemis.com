// Server error reporting (contact and lead routes, server rendering).
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN || undefined,
  environment: process.env.VERCEL_ENV || process.env.NODE_ENV,
  release: process.env.VERCEL_GIT_COMMIT_SHA || undefined,
  tracesSampleRate: 0,
  sendDefaultPii: false,
});
