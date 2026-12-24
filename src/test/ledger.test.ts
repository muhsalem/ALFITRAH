import { describe, expect, it, vi } from "vitest";
import { ledgerExists } from "@/lib/ledger";

describe("publishing the donation ledger", () => {
  it("publishes only when every table and column exists", () => {
    expect(ledgerExists([{ error: null }, { error: null }])).toBe(true);
    expect(ledgerExists([{ error: null }, { error: { code: "PGRST205" } }])).toBe(false);
    expect(ledgerExists([{ error: { code: "42703" } }])).toBe(false);
  });

  it("reports an outage as a failure, even beside a missing table", () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => ledgerExists([{ error: { code: "PGRST205" } }, { error: { code: "57014" } }])).toThrow(/unavailable/);
    log.mockRestore();
  });
});
