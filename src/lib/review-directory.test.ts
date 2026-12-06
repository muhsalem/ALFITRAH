import { describe, expect, it } from "vitest";
import { reviewForPublishedPage } from "./review-directory";
import { EMPTY_TRUST, encodeTrust } from "./page-translations";
import { reviewSnapshot } from "./guidance-review";
import { TRUST_REGISTRY } from "./content-trust";

const trust = { ...EMPTY_TRUST, reviewer: "مراجع شرعي للاختبار", reviewedAt: "2026-11-01", review: { humanReviewer: "مراجع بشري للاختبار", scholarlyQualification: "تخصص في الفقه", humanConfirmed: true, scholarlyConfirmed: true, contentSnapshot: reviewSnapshot("الصيام", "ملخص", "النص") } };
const entry = { slug: "fasting", title: "الصيام", summary: "ملخص", body: encodeTrust(trust, "النص"), status: "published" };

describe("documented public review directory", () => {
  it("never inherits a board approval from bundled provenance", () => {
    expect(Object.values(TRUST_REGISTRY).every((row) => row.reviewer === null && row.lastReview === null)).toBe(true);
  });
  it("does not approve a page from a name and date alone", () => {
    expect(reviewForPublishedPage([{ ...entry, body: encodeTrust({ ...EMPTY_TRUST, reviewer: trust.reviewer, reviewedAt: trust.reviewedAt }, "النص") }], "fasting")).toBeNull();
  });
  it("accepts documented human and scholarly review of the published exact text", () => {
    expect(reviewForPublishedPage([entry], "fasting")?.reviewer).toBe(trust.reviewer);
  });
  it("invalidates approval after a text change", () => {
    expect(reviewForPublishedPage([{ ...entry, body: encodeTrust(trust, "تصحيح جديد") }], "fasting")).toBeNull();
  });
  it("does not list draft or unavailable editions as approved", () => {
    expect(reviewForPublishedPage([{ ...entry, status: "draft" }], "fasting")).toBeNull();
    expect(reviewForPublishedPage([], "fasting")).toBeNull();
  });
  it("does not approve a hand-built page that does not render the CMS correction", () => {
    expect(reviewForPublishedPage([{ ...entry, slug: "prayer" }], "prayer")).toBeNull();
  });
});