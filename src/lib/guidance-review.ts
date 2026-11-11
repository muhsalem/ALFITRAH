import type { TranslationTrust } from "./page-translations";

export const REVIEWABLE_GUIDANCE = ["patience", "battles", "ghurba", "fasting", "quran-first-time", "tell-family", "objections"] as const;
export function isReviewableGuidance(slug: string) {
  return REVIEWABLE_GUIDANCE.some((value) => value === slug);
}

export type HumanScholarlyReview = {
  humanReviewer: string;
  scholarlyQualification: string;
  humanConfirmed: boolean;
  scholarlyConfirmed: boolean;
  contentSnapshot: string;
};

export function reviewSnapshot(title: string, summary: string | null, text: string) {
  return JSON.stringify([title, summary ?? "", text]);
}

export function hasCompletedReview(trust: TranslationTrust | null, title: string, summary: string | null, text: string, today = new Date().toISOString().slice(0, 10)) {
  const review = trust?.review;
  if (!trust || !review || !review.humanConfirmed || !review.scholarlyConfirmed) return false;
  if (!review.humanReviewer.trim() || !review.scholarlyQualification.trim() || !trust.reviewer.trim()) return false;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(trust.reviewedAt)) return false;
  const date = new Date(`${trust.reviewedAt}T00:00:00Z`);
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== trust.reviewedAt || trust.reviewedAt > today) return false;
  return review.contentSnapshot === reviewSnapshot(title, summary, text);
}