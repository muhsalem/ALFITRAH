import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { buddyRequestSchema } from "@/lib/buddy-schema";
import { COMPANIONS } from "@/lib/companions";
import { COMPANION_LOCALES, tc } from "@/lib/companions-i18n";
import { FUNDRAISING_PAUSED, assertFundraisingOpen, isFundraisingPath, withoutPausedLinks } from "@/lib/fundraising";
import { isMissingTable, receivedTotals } from "@/lib/impact-totals";
import { SITE_INDEX, conceptsFor, searchSite } from "@/lib/site-index";
import { NAV_GROUPS, PRIMARY_NAV } from "@/lib/site-nav";

describe("paused fundraising", () => {
  it("refuses on the server while paused, and only then", () => {
    expect(FUNDRAISING_PAUSED).toBe(true);
    expect(() => assertFundraisingOpen(true)).toThrow(/paused/);
    expect(() => assertFundraisingOpen(false)).not.toThrow();
  });

  it("guards the donation function before anything is stored", () => {
    const source = readFileSync("src/lib/donation.functions.ts", "utf8");
    const guard = source.indexOf("assertFundraisingOpen();");
    expect(guard).toBeGreaterThan(-1);
    expect(guard).toBeLessThan(source.indexOf('.from("donations").insert('));
  });

  it("leaves no link to a donation page in menus or search", () => {
    const links = [
      ...Object.values(NAV_GROUPS).flat().flatMap((g) => g.items),
      ...Object.values(PRIMARY_NAV).flat(),
      ...SITE_INDEX,
      ...searchSite("waqf"),
      ...conceptsFor("waqf").flatMap((c) => c.children),
    ];
    expect(links.length).toBeGreaterThan(50);
    expect(links.filter((l) => isFundraisingPath(l.href))).toEqual([]);
  });

  it("restores the links when fundraising opens", () => {
    const items = [{ href: "/donate" }, { href: "/impact" }];
    expect(withoutPausedLinks(items, true)).toEqual([{ href: "/impact" }]);
    expect(withoutPausedLinks(items, false)).toEqual(items);
  });
});

describe("impact figures", () => {
  const donation = (receipt_number: string, status: string, amount = 100, currency = "USD") => ({ receipt_number, status, amount, currency });

  it("ignores money that has not arrived", () => {
    const rows = ["pending", "failed", "cancelled"].map((s) => donation(s, s));
    expect(receivedTotals(rows, [])).toEqual({ received: [], receivedCount: 0 });
  });

  it("tells a table that does not exist from a failed query", () => {
    expect(isMissingTable({ code: "PGRST205" })).toBe(true);
    expect(isMissingTable({ code: "57014" })).toBe(false);
    expect(isMissingTable(null)).toBe(false);
  });

  it("keeps currencies apart", () => {
    const rows = [donation("a", "paid", 100, "USD"), donation("b", "confirmed", 100, "EGP")];
    expect(receivedTotals(rows, [])).toEqual({
      received: [{ currency: "EGP", amount: 100 }, { currency: "USD", amount: 100 }],
      receivedCount: 2,
    });
  });

  it("counts what a part-paid plan really paid, less refunds", () => {
    const pay = (receipt_number: string, status: string, amount: number) => ({ receipt_number, status, amount, currency: "USD" });
    const rows = [donation("plan", "pending", 1200), donation("back", "cancelled", 50)];
    const payments = [pay("plan", "succeeded", 100), pay("plan", "failed", 100), pay("back", "succeeded", 50), pay("back", "refunded", 50)];
    expect(receivedTotals(rows, payments)).toEqual({ received: [{ currency: "USD", amount: 100 }], receivedCount: 1 });
  });
});

describe("companions", () => {
  it("lists nobody without a named verifier and date", () => {
    expect(COMPANIONS.filter((c) => !c.verifiedBy || !c.verifiedAt)).toEqual([]);
  });

  it("states the empty list in every offered language", () => {
    for (const { id } of COMPANION_LOCALES) for (const key of ["sub", "none", "pageIntro"]) {
      expect(tc(key, id).length).toBeGreaterThan(10);
      if (id !== "en") expect(tc(key, id)).not.toBe(tc(key, "en"));
    }
  });
});

describe("mentor requests are for adults", () => {
  const base = { name: "Test" };
  it("rejects a minor and a missing age", () => {
    expect(buddyRequestSchema.safeParse({ ...base, age_range: "under_18" }).success).toBe(false);
    expect(buddyRequestSchema.safeParse(base).success).toBe(false);
    expect(buddyRequestSchema.safeParse({ ...base, age_range: "" }).success).toBe(false);
    expect(buddyRequestSchema.safeParse({ ...base, age_range: "18_25" }).success).toBe(true);
  });

  it("asks the age in every form that sends a mentor request", () => {
    const forms = readdirSync("src/routes")
      .filter((f) => f.endsWith(".tsx"))
      .map((f) => [f, readFileSync(`src/routes/${f}`, "utf8")] as const)
      .filter(([, source]) => source.includes("submitBuddyRequest"));
    expect(forms.length).toBeGreaterThanOrEqual(3);
    for (const [name, source] of forms) expect(source, name).toContain("<AdultAgeField");
  });
});
