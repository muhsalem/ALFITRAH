// Best-effort fixed-window rate limiter keyed by client IP.
// State lives in the current server instance's memory, so on multi-instance /
// edge deployments each instance counts separately — it blunts scripted abuse
// of costly endpoints (AI, SMS) but is not a hard global quota. For that, move
// the counters to a shared store (e.g. a Supabase table or KV).

type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();
let lastSweep = 0;

export function clientIp(request: Request | undefined | null): string {
  const h = request?.headers;
  if (!h) return "unknown";
  return (
    h.get("cf-connecting-ip") ??
    h.get("x-real-ip") ??
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown"
  );
}

/** Returns true when the call is allowed, false when `key` exceeded `limit` within `windowMs`. */
export function rateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  if (now - lastSweep > 60_000) {
    for (const [k, b] of buckets) if (b.resetAt <= now) buckets.delete(k);
    lastSweep = now;
  }
  const b = buckets.get(key);
  if (!b || b.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  b.count += 1;
  return b.count <= limit;
}

/** Throws a generic error when the current request's IP is over the limit. */
export async function enforceRateLimit(scope: string, limit: number, windowMs: number) {
  const { getRequest } = await import("@tanstack/react-start/server");
  const ip = clientIp(getRequest());
  if (!rateLimit(`${scope}:${ip}`, limit, windowMs)) {
    throw new Error("Too many requests. Please try again later.");
  }
}
