import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const inputSchema = z.object({
  url: z.string().url().max(500),
});

export const checkLink = createServerFn({ method: "POST" })
  .inputValidator((data) => inputSchema.parse(data))
  .handler(async ({ data }) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
    try {
      let res: Response;
      try {
        res = await fetch(data.url, {
          method: "HEAD",
          redirect: "follow",
          signal: controller.signal,
          headers: { "User-Agent": "Al-Bayyinah-LinkChecker/1.0" },
        });
        // Some servers reject HEAD; fall back to GET
        if (res.status === 405 || res.status === 501) {
          res = await fetch(data.url, {
            method: "GET",
            redirect: "follow",
            signal: controller.signal,
            headers: { "User-Agent": "Al-Bayyinah-LinkChecker/1.0" },
          });
        }
      } catch {
        res = await fetch(data.url, {
          method: "GET",
          redirect: "follow",
          signal: controller.signal,
          headers: { "User-Agent": "Al-Bayyinah-LinkChecker/1.0" },
        });
      }
      return {
        ok: res.ok,
        status: res.status,
        finalUrl: res.url,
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
