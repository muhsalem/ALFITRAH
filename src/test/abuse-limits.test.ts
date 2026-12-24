import { describe, expect, it } from "vitest";
import { abMetaSchema } from "@/lib/ab-meta";
import { clientIp, rateLimit } from "@/lib/rate-limit.server";

describe("rate limit", () => {
  it("blocks past the limit, per key, until the window ends", () => {
    const t = Date.now();
    expect([1, 2, 3].map(() => rateLimit("a", 2, 1000, t))).toEqual([true, true, false]);
    expect(rateLimit("b", 2, 1000, t)).toBe(true);
    expect(rateLimit("a", 2, 1000, t + 1000)).toBe(true);
  });

  it("prefers the platform's own address header and reports a missing one", () => {
    expect(clientIp(new Headers({ "x-forwarded-for": "9.9.9.9", "cf-connecting-ip": "1.1.1.1" }))).toBe("1.1.1.1");
    expect(clientIp(new Headers({ "x-forwarded-for": "2.2.2.2, 3.3.3.3" }))).toBe("2.2.2.2");
    expect(clientIp(new Headers())).toBeNull();
  });
});

describe("analytics payload", () => {
  it("accepts ordinary events and refuses oversized ones", () => {
    expect(abMetaSchema.safeParse({ device: "mobile", lang: "ar" }).success).toBe(true);
    expect(abMetaSchema.safeParse({ x: "a".repeat(5000) }).success).toBe(false);
    expect(abMetaSchema.safeParse(Object.fromEntries(Array.from({ length: 41 }, (_, i) => [`k${i}`, 1]))).success).toBe(false);
  });
});
