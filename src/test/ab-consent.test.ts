import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  consent: false,
  log: vi.fn().mockResolvedValue(undefined),
  experiments: vi.fn().mockResolvedValue([{ key: "first_impression_v1" }]),
}));
vi.mock("@/lib/consent", () => ({ hasConsent: () => mocks.consent }));
vi.mock("@/lib/ab.functions", () => ({ logAbEvent: mocks.log }));
vi.mock("@/lib/experiments.functions", () => ({ getActiveExperiments: mocks.experiments }));
import { primeActiveExperiments, trackAbOnce } from "@/lib/ab-client";

describe("once tracking consent", () => {
  let rows: Map<string, string>;
  beforeEach(() => {
    rows = new Map();
    mocks.consent = false;
    mocks.log.mockClear();
    vi.stubGlobal("window", { localStorage: {
      getItem: (key: string) => rows.get(key) ?? null,
      setItem: (key: string, value: string) => rows.set(key, value),
    } });
  });
  afterEach(() => vi.unstubAllGlobals());

  it("does not consume the first impression before consent, then counts it once", async () => {
    await primeActiveExperiments();
    trackAbOnce("first_impression_v1", "A", "impression");
    expect(rows.size).toBe(0);
    expect(mocks.log).not.toHaveBeenCalled();
    mocks.consent = true;
    trackAbOnce("first_impression_v1", "A", "impression");
    trackAbOnce("first_impression_v1", "A", "impression");
    expect(rows.get("ab_impressed_v1:first_impression_v1:impression")).toBe("1");
    expect(mocks.log).toHaveBeenCalledTimes(1);
  });

  it("does not consume an event for a disabled experiment", async () => {
    await primeActiveExperiments();
    mocks.consent = true;
    trackAbOnce("paused_experiment", "A", "impression");
    expect(rows.size).toBe(0);
    expect(mocks.log).not.toHaveBeenCalled();
  });
});