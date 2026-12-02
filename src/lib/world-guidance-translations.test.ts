import { describe, expect, it } from "vitest";
import { WORLD_GUIDANCE_TRANSLATIONS } from "./world-guidance-translations";
import { getCorePageTranslation } from "./core-page-translations";
import { hasCompletedReview, isReviewableGuidance } from "./guidance-review";

const locales = ["gu", "kn", "ml", "uk", "pl", "nl", "ha", "am"];
const slugs = ["patience", "fasting", "battles", "ghurba"];

describe("eight-language guidance editions", () => {
  it("provides one edition for each of the four requested pages in all eight languages", () => {
    expect(WORLD_GUIDANCE_TRANSLATIONS).toHaveLength(32);
    for (const locale of locales) {
      for (const slug of slugs) {
        const rows = WORLD_GUIDANCE_TRANSLATIONS.filter((row) => row.locale === locale && row.slug === slug);
        expect(rows).toHaveLength(1);
        const row = rows[0];
        if (!row) throw new Error(`Missing ${locale}/${slug}`);
        expect(getCorePageTranslation(slug, locale)).toEqual(row);
      }
    }
  });
  it.each(WORLD_GUIDANCE_TRANSLATIONS)("does not confer human or scholarly approval on $locale/$slug", (row) => {
    expect(isReviewableGuidance(row.slug)).toBe(true);
    expect(row.trust.reviewer).toBe("");
    expect(row.trust.reviewedAt).toBe("");
    expect(row.trust.review).toBeUndefined();
    expect(hasCompletedReview(row.trust, row.title, row.summary, row.body)).toBe(false);
  });
});