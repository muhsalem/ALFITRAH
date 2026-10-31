import { describe, expect, it } from "vitest";
import { decodeReference, encodeReference, originalReferenceUrl, suggestPaths } from "./references";

describe("original reference links", () => {
  it("preserves the direct original verse address", () => {
    expect(originalReferenceUrl(" https://quran.com/2/153 ")).toBe("https://quran.com/2/153");
  });
  it("rejects internal references instead of presenting them as original text", () => {
    for (const url of ["/references", "https://open-hearts-bridge.lovable.app/patience", "https://id-preview--example.lovable.app/battles", "https://example.org/references"]) {
      expect(originalReferenceUrl(url, "https://example.org")).toBeNull();
    }
  });
  it("rejects missing or unsafe source addresses", () => {
    for (const url of ["", "javascript:alert(1)", "http://quran.com/2/153", "https://localhost/source", "https://user:pass@quran.com/2/153"]) {
      expect(originalReferenceUrl(url)).toBeNull();
    }
  });
});

describe("automatic dawah page association", () => {
  it("links a patience reference to the patience page", () => {
    expect(suggestPaths("الصَّبْر عند الابتلاء")).toEqual(["/patience"]);
  });
  it("links a Badr reference to the battles page", () => {
    expect(suggestPaths("غزوة بدر")).toEqual(["/battles"]);
  });
  it("leaves unknown topics for manual selection", () => {
    expect(suggestPaths("مرجع عام")).toEqual([]);
  });
  it("does not confuse seerah with battles or purification with prayer", () => {
    expect(suggestPaths("السيرة النبوية")).toEqual(["/seerah"]);
    expect(suggestPaths("الوضوء")).toEqual(["/taharah"]);
    expect(suggestPaths("reward")).toEqual([]);
  });
  it("stores the original text address with its associated page", () => {
    const ref = { kind: "quran" as const, author: "القرآن الكريم", url: "https://quran.com/2/153", paths: suggestPaths("الصبر") };
    expect(decodeReference(encodeReference(ref))).toEqual({ ...ref, paths: ["/patience"] });
  });
});