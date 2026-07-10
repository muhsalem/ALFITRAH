// Quiet-fallback Sentry init. No-op unless VITE_SENTRY_DSN is set.
let initialized = false;

export async function initSentry() {
  if (initialized || typeof window === "undefined") return;
  const dsn = import.meta.env.VITE_SENTRY_DSN as string | undefined;
  if (!dsn) return; // quiet fallback
  try {
    const Sentry = await import("@sentry/react");
    Sentry.init({
      dsn,
      environment: import.meta.env.MODE,
      tracesSampleRate: 0.1,
      replaysSessionSampleRate: 0,
      replaysOnErrorSampleRate: 0.1,
    });
    initialized = true;
  } catch {
    // silent
  }
}

export async function captureException(err: unknown, context?: Record<string, unknown>) {
  const dsn = import.meta.env.VITE_SENTRY_DSN as string | undefined;
  if (!dsn) return;
  try {
    const Sentry = await import("@sentry/react");
    Sentry.captureException(err, { extra: context });
  } catch {
    // silent
  }
}
