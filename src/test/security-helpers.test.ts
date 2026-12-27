import { describe, expect, it } from "vitest";
import {
  checkDonorEmail,
  canAccessDonationWithReceipt,
  csvCell,
  escapeHtml,
  isCheckableUrl,
  maskEmail,
  META_KEY_PATTERN,
  randomCode,
  randomToken,
} from "@/lib/security-helpers";

describe("donor verification", () => {
  it("accepts only the email saved with the donation", () => {
    expect(checkDonorEmail("Donor@Example.com", " donor@example.com ")).toBe("verified");
    expect(checkDonorEmail("donor@example.com", "other@example.com")).toBe("mismatch");
    expect(checkDonorEmail("donor@example.com", "")).toBe("mismatch");
  });
  it("never verifies a donation saved without an email", () => {
    expect(checkDonorEmail(null, "anyone@example.com")).toBe("no_email_on_file");
    expect(checkDonorEmail("", "")).toBe("no_email_on_file");
  });
});

describe("receipt-based notification access", () => {
  it("allows management without an email only when none was saved", () => {
    expect(canAccessDonationWithReceipt(null, "")).toBe(true);
    expect(canAccessDonationWithReceipt("  ", undefined)).toBe(true);
    expect(canAccessDonationWithReceipt("donor@example.com", "")).toBe(false);
  });
  it("rejects a different email and accepts only the saved email", () => {
    expect(canAccessDonationWithReceipt("donor@example.com", "other@example.com")).toBe(false);
    expect(canAccessDonationWithReceipt("donor@example.com", " DONOR@example.com ")).toBe(true);
  });
});

describe("spreadsheet export cells", () => {
  it("neutralizes text a spreadsheet would run as a formula", () => {
    expect(csvCell("=HYPERLINK(1)")).toBe("'=HYPERLINK(1)");
    expect(csvCell("+cmd")).toBe("'+cmd");
    expect(csvCell("@SUM(A1)")).toBe("'@SUM(A1)");
    expect(csvCell('=1,"x"')).toBe(`"'=1,""x"""`);
  });
  it("leaves ordinary values and numbers unchanged", () => {
    expect(csvCell("visitor_1")).toBe("visitor_1");
    expect(csvCell(-5)).toBe("-5");
    expect(csvCell("-0.5")).toBe("-0.5");
  });
});

describe("link checker destinations", () => {
  it("allows only the trusted source sites over https", () => {
    expect(isCheckableUrl("https://islamhouse.com/")).toBe(true);
    expect(isCheckableUrl("https://www.byenah.com/ar")).toBe(true);
    expect(isCheckableUrl("http://islamhouse.com/")).toBe(false);
    expect(isCheckableUrl("https://169.254.169.254/latest")).toBe(false);
    expect(isCheckableUrl("https://localhost/admin")).toBe(false);
    expect(isCheckableUrl("https://islamhouse.com.evil.test/")).toBe(false);
    expect(isCheckableUrl("https://islamhouse.com:8443/")).toBe(false);
  });
});

describe("other helpers", () => {
  it("escapes markup in names placed into emails", () => {
    expect(escapeHtml(`<a href="x">A&B</a>`)).toBe("&lt;a href=&quot;x&quot;&gt;A&amp;B&lt;/a&gt;");
  });
  it("hides most of an email address", () => {
    expect(maskEmail("someone@example.com")).toBe("so•••@example.com");
  });
  it("rejects segment keys that could alter a database filter", () => {
    expect(META_KEY_PATTERN.test("device")).toBe(true);
    expect(META_KEY_PATTERN.test("a->>b")).toBe(false);
    expect(META_KEY_PATTERN.test("x,y")).toBe(false);
  });
  it("makes long, distinct codes", () => {
    expect(randomCode(16)).toMatch(/^[A-Z2-9]{16}$/);
    expect(randomToken(24)).toMatch(/^[0-9a-f]{48}$/);
    expect(randomToken()).not.toBe(randomToken());
  });
});
