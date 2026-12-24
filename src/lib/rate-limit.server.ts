// Fixed-window limiter kept in this process's memory. Each edge instance counts on its
// own, so it blunts scripted bursts but is not a global quota; that needs a shared store.

type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();
let lastSweep = 0;

/** The caller's address, or null when the platform did not supply one. */
export function clientIp(headers: Headers | undefined | null): string | null {
  return (
    headers?.get("cf-connecting-ip") ??
    headers?.get("x-real-ip") ??
    headers?.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    null
  );
}

/** True while `key` is within `limit` calls per `windowMs`. */
export function rateLimit(key: string, limit: number, windowMs: number, now = Date.now()): boolean {
  if (now - lastSweep > 60_000) {
    for (const [k, b] of buckets) if (b.resetAt <= now) buckets.delete(k);
    lastSweep = now;
  }
  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  bucket.count += 1;
  return bucket.count <= limit;
}

/** Throws when the current visitor is over the limit. */
export async function enforceRateLimit(scope: string, limit: number, windowMs: number) {
  const { getRequest } = await import("@tanstack/react-start/server");
  const ip = clientIp(getRequest()?.headers);
  // Without an address every visitor would share one bucket and lock each other out.
  if (!ip) return;
  if (!rateLimit(`${scope}:${ip}`, limit, windowMs)) {
    throw new Error("Too many requests. Please try again later.");
  }
}
