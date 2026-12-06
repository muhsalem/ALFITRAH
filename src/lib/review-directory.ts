import { decodeTrust, type TranslationTrust } from "./page-translations";
import { hasCompletedReview, isReviewableGuidance } from "./guidance-review";

type PublishedReviewEntry = { slug: string; title: string; summary: string | null; body: string; status: string };

/** Only list approvals for editions whose public reading page renders that exact CMS text. */
export function reviewForPublishedPage(entries: PublishedReviewEntry[], slug: string): TranslationTrust | null {
  if (!isReviewableGuidance(slug)) return null;
  const entry = entries.find((row) => row.slug === slug && row.status === "published");
  if (!entry) return null;
  const decoded = decodeTrust(entry.body);
  return hasCompletedReview(decoded.trust, entry.title, entry.summary, decoded.text) ? decoded.trust : null;
}