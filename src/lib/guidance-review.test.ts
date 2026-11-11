import { describe, expect, it } from "vitest";
import { hasCompletedReview, isReviewableGuidance, reviewSnapshot } from "./guidance-review";
import { EMPTY_TRUST } from "./page-translations";

const approved = {
  ...EMPTY_TRUST,
  reviewer: "مراجع شرعي تجريبي",
  reviewedAt: "2026-11-01",
  review: { humanReviewer: "مراجع لغوي تجريبي", scholarlyQualification: "تخصص في الفقه", humanConfirmed: true, scholarlyConfirmed: true, contentSnapshot: reviewSnapshot("الصبر", "", "النص") },
};
const check = (trust: typeof approved | null, text = "النص") => hasCompletedReview(trust, "الصبر", "", text, "2026-11-02");
describe("actual review requirements", () => {
  it.each(["fasting", "quran-first-time", "tell-family", "objections"])("requires documented review for %s", (slug) => {
    expect(isReviewableGuidance(slug)).toBe(true);
    expect(hasCompletedReview(EMPTY_TRUST, slug, "", "نص محسّن")).toBe(false);
  });
  it("keeps unreviewed guidance pending", () => expect(check(null)).toBe(false));
  it("requires both completed human and scholarly reviews", () => {
    expect(check({ ...approved, review: { ...approved.review, humanConfirmed: false } })).toBe(false);
    expect(check({ ...approved, review: { ...approved.review, scholarlyConfirmed: false } })).toBe(false);
    expect(check(approved)).toBe(true);
  });
  it("requires human reviewer name and scholarly qualification", () => {
    expect(check({ ...approved, review: { ...approved.review, humanReviewer: "" } })).toBe(false);
    expect(check({ ...approved, review: { ...approved.review, scholarlyQualification: "" } })).toBe(false);
    expect(check({ ...approved, reviewer: "" })).toBe(false);
  });
  it("requires a valid non-future review date", () => {
    for (const reviewedAt of ["", "2026-11-03", "2026-02-30"]) expect(check({ ...approved, reviewedAt })).toBe(false);
  });
  it("invalidates approval when the reviewed text changes", () => expect(check(approved, "نص مختلف")).toBe(false));
  it("invalidates approval when the title or summary changes", () => {
    expect(hasCompletedReview(approved, "الغربة", "", "النص", "2026-11-02")).toBe(false);
    expect(hasCompletedReview(approved, "الصبر", "ملخص جديد", "النص", "2026-11-02")).toBe(false);
  });
});