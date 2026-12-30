import { describe, expect, it, vi } from "vitest";
import { ledgerExists } from "@/lib/ledger";

describe("publishing the donation ledger", () => {
  it("publishes only when every table and column exists", () => {
    expect(ledgerExists([{ error: null }, { error: null }])).toBe(true);
  });

  it("reports missing tables and columns as failures, not empty ledgers", () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => ledgerExists([{ error: { code: "PGRST205" } }])).toThrow(/unavailable/);
    expect(() => ledgerExists([{ error: { code: "42703" } }])).toThrow(/unavailable/);
    log.mockRestore();
  });

  it("reports an outage as a failure, even beside a missing table", () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => ledgerExists([{ error: { code: "PGRST205" } }, { error: { code: "57014" } }])).toThrow(/unavailable/);
    log.mockRestore();
  });
});
