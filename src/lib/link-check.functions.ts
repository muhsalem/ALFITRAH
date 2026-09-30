import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

// The checker fetches URLs from the server, so it only accepts the external
// hosts listed on the Trusted Sources page — anything else would let a visitor
// make the server request arbitrary (including internal) addresses (SSRF).
// Add a host here when adding a new external source to TrustedSources.tsx.
const ALLOWED_HOSTS = new Set(["islamhouse.com", "byenah.com", "edc.org.kw"]);

const inputSchema = z.object({
  url: z
    .string()
    .url()
    .max(500)
    .refine((u) => {
      try {
        const p = new URL(u);
        const host = p.hostname.toLowerCase().replace(/^www\./, "");
        return p.protocol === "https:" && p.port === "" && ALLOWED_HOSTS.has(host);
      } catch {
        return false;
      }
    }, "URL host is not on the allowlist"),
});

export const checkLink = createServerFn({ method: "POST" })
  .inputValidator((data) => inputSchema.parse(data))
  .handler(async ({ data }) => {
    const { enforceRateLimit } = await import("./rate-limit.server");
    await enforceRateLimit("link-check", 30, 60_000);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
    // Don't follow redirects: a redirect could point off the allowlist.
    // A 3xx from an allowed host means the link is alive.
    const request = (method: "HEAD" | "GET") =>
      fetch(data.url, {
        method,
        redirect: "manual",
        signal: controller.signal,
        headers: { "User-Agent": "Al-Furqan-LinkChecker/1.0" },
      });
    try {
      let res: Response;
      try {
        res = await request("HEAD");
        // Some servers reject HEAD; fall back to GET
        if (res.status === 405 || res.status === 501) res = await request("GET");
      } catch {
        res = await request("GET");
      }
      const alive = res.ok || (res.status >= 300 && res.status < 400);
      return {
        ok: alive,
        status: res.status,
        finalUrl: data.url,
      };
    } catch (err) {
      return {
        ok: false,
        status: 0,
        finalUrl: data.url,
        error: err instanceof Error ? err.message : "network_error",
      };
    } finally {
      clearTimeout(timer);
    }
  });
