import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { landingAlternates, topicAlternates, SITE_LANGS, DEEP_HREFLANGS } from "@/lib/hreflang";

describe("sitemap alternate registries", () => {
  it("uses the same landing and topic registries as page heads", () => {
    const source = readFileSync("src/routes/sitemap[.]xml.tsx", "utf8");
    expect(source).toContain("const LANGS = SITE_LANGS");
    expect(source).toContain("topicAlternates(topic, DEEP_HREFLANGS)");
    expect(landingAlternates().filter((link) => link.hreflang !== "x-default").map((link) => link.hreflang)).toEqual([...SITE_LANGS]);
    expect(topicAlternates("jihad", DEEP_HREFLANGS).filter((link) => link.hreflang !== "x-default").map((link) => link.hreflang)).toEqual([...DEEP_HREFLANGS]);
  });
});