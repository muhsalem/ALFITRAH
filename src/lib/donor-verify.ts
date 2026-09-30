/**
 * Donor verification for self-service actions keyed by receipt number.
 * - Email on file: the caller must supply the matching email.
 * - No email on file: only "reducing" actions (opt-out / disable) are allowed,
 *   so a leaked receipt can't be used to redirect messages to another phone.
 */
export function checkDonorEmail(
  emailOnFile: string | null,
  provided: string | undefined,
  allowUnverified: boolean,
): "ok" | "email_mismatch" | "verification_unavailable" {
  if (!emailOnFile) return allowUnverified ? "ok" : "verification_unavailable";
  const p = (provided ?? "").trim().toLowerCase();
  return p && p === emailOnFile.toLowerCase() ? "ok" : "email_mismatch";
}
