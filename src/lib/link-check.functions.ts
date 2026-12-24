import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { isCheckableUrl } from "./security-helpers";

const inputSchema = z.object({
  url: z.string().url().max(500),
});

const HEADERS = { "User-Agent": "Al-Fitrah-LinkChecker/1.0" };
const MAX_HOPS = 3;

/** One request that never follows a redirect on its own. */
async function probe(url: string, signal: AbortSignal): Promise<Response> {
  try {
    const head = await fetch(url, { method: "HEAD", redirect: "manual", signal, headers: HEADERS });
    // Some servers reject HEAD; fall back to GET
    if (head.status !== 405 && head.status !== 501) return head;
  } catch {
    // fall through to GET
  }
  return fetch(url, { method: "GET", redirect: "manual", signal, headers: HEADERS });
}

/**
 * Checks whether one of the trusted source links shown on the site still answers.
 * The server only contacts those sites over HTTPS, and follows a redirect only
 * while it stays on them, so this cannot be used to reach other addresses.
 */
export const checkLink = createServerFn({ method: "POST" })
  .inputValidator((data) => inputSchema.parse(data))
  .handler(async ({ data }) => {
    const { enforceRateLimit } = await import("./rate-limit.server");
    await enforceRateLimit("link-check", 30, 60_000);
    if (!isCheckableUrl(data.url)) {
      return { ok: false, status: 0, finalUrl: data.url, error: "not_allowed" };
    }
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
    try {
      let current = data.url;
      for (let hop = 0; ; hop++) {
        const res = await probe(current, controller.signal);
        const location = res.headers.get("location");
        if (res.status >= 300 && res.status < 400 && location) {
          const next = new URL(location, current).toString();
          // The link is alive; a redirect that leaves the trusted sites is not followed.
          if (hop >= MAX_HOPS || !isCheckableUrl(next)) {
            return { ok: true, status: res.status, finalUrl: current };
          }
          current = next;
          continue;
        }
        return { ok: res.ok, status: res.status, finalUrl: current };
      }
    } catch {
      return { ok: false, status: 0, finalUrl: data.url, error: "network_error" };
    } finally {
      clearTimeout(timer);
    }
  });
