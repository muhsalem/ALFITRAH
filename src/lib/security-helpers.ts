// Browser-safe helpers shared by public server functions and admin exports.

export type DonorCheck = "verified" | "mismatch" | "no_email_on_file";

/**
 * A donor proves ownership with the receipt number plus the email saved with the donation.
 * A donation saved without an email can never be verified this way.
 */
export function checkDonorEmail(
  onFile: string | null | undefined,
  provided: string | null | undefined,
): DonorCheck {
  const saved = (onFile ?? "").trim().toLowerCase();
  if (!saved) return "no_email_on_file";
  const given = (provided ?? "").trim().toLowerCase();
  return given !== "" && given === saved ? "verified" : "mismatch";
}

/** Exact receipt access requires the saved email when one exists. */
export function canAccessDonationWithReceipt(
  onFile: string | null | undefined,
  provided: string | null | undefined,
): boolean {
  return checkDonorEmail(onFile, provided) !== "mismatch";
}

export function maskName(name: string | null | undefined): string {
  const first = Array.from((name ?? "").trim())[0];
  return first ? `${first}•••` : "•••";
}

export function maskEmail(email: string | null | undefined): string | null {
  if (!email) return null;
  const at = email.lastIndexOf("@");
  if (at < 1) return "•••";
  const user = email.slice(0, at);
  const head = user.length <= 2 ? user.slice(0, 1) : user.slice(0, 2);
  return `${head}•••${email.slice(at)}`;
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // 32 symbols, no look-alikes

/** Unguessable code from the platform's cryptographic random source. */
export function randomCode(length = 16): string {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  let out = "";
  for (const b of bytes) out += CODE_ALPHABET[b & 31] ?? "A";
  return out;
}

/** Unguessable lowercase hex token (two characters per byte). */
export function randomToken(bytes = 24): string {
  const buf = new Uint8Array(bytes);
  crypto.getRandomValues(buf);
  return Array.from(buf, (b) => b.toString(16).padStart(2, "0")).join("");
}

/**
 * One CSV cell. Text that a spreadsheet would run as a formula gets a leading
 * apostrophe; plain numbers are left alone so negative figures still sort.
 */
export function csvCell(value: unknown): string {
  if (value == null) return "";
  let s = String(value);
  const plainNumber = typeof value === "number" || /^-?\d+(\.\d+)?%?$/.test(s);
  if (!plainNumber && /^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

/** Sites the public link checker may contact: the trusted sources shown on the site. */
export const LINK_CHECK_HOSTS = ["islamhouse.com", "byenah.com", "edc.org.kw"] as const;

export function isCheckableUrl(raw: string): boolean {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return false;
  }
  if (url.protocol !== "https:" || url.username || url.password || url.port) return false;
  const host = url.hostname.toLowerCase().replace(/^www\./, "");
  return (LINK_CHECK_HOSTS as readonly string[]).includes(host);
}

/** Keys allowed in A/B segment filters: they become part of a database filter path. */
export const META_KEY_PATTERN = /^[A-Za-z0-9_]{1,32}$/;
