import { beforeEach, describe, expect, it, vi } from "vitest";

const db = vi.hoisted(() => ({
  row: { receipt_number: "AL-FITRAH-TESTRECEIPT", donor_email: null as string | null, donor_phone: "+201234567890", notify_sms_enabled: true, notify_whatsapp_enabled: false },
  writes: [] as Array<Record<string, unknown>>,
  audits: [] as Array<Record<string, unknown>>,
}));

vi.mock("@tanstack/react-start", () => ({
  createServerFn: () => {
    let parse = (data: unknown) => data;
    const builder = {
      middleware: () => builder,
      inputValidator: (validator: typeof parse) => { parse = validator; return builder; },
      handler: (fn: (input: { data: unknown }) => unknown) => (input: { data: unknown }) => fn({ data: parse(input.data) }),
    };
    return builder;
  },
}));
vi.mock("@/lib/admin-guard", () => ({ requireAdmin: {} }));
vi.mock("@/lib/rate-limit.server", () => ({ enforceRateLimit: vi.fn() }));
vi.mock("@/integrations/supabase/client.server", () => ({
  supabaseAdmin: {
    from: (table: string) => {
      const query = {
        select: () => query,
        eq: () => query,
        order: () => query,
        limit: () => query,
        maybeSingle: async () => ({ data: db.row, error: null }),
        update: (patch: Record<string, unknown>) => { db.writes.push(patch); return query; },
        insert: (audit: Record<string, unknown>) => { db.audits.push(audit); return query; },
        then: (resolve: (value: unknown) => unknown) => Promise.resolve({ data: table === "donation_notification_logs" ? [] : db.row, error: null }).then(resolve),
      };
      return query;
    },
  },
}));

import { manageDonationNotifications, toggleDonationChannel, listDonationNotificationLogs } from "@/lib/donation.functions";

const receipt = "AL-FITRAH-TESTRECEIPT";
beforeEach(() => { db.row.donor_email = null; db.writes.length = 0; db.audits.length = 0; });

describe("notification management for phone-only donations", () => {
  it("updates preferences with the exact receipt and no email", async () => {
    const result = await manageDonationNotifications({ data: { receipt_number: receipt, email: "", action: "update", phone: "+201234567890", notify_channel: "sms" } });
    expect(result).toMatchObject({ ok: true, action: "updated" });
    expect(db.writes[0]).toMatchObject({ donor_phone: "+201234567890", notify_channel: "sms" });
  });
  it("withdraws consent and disables all notification channels", async () => {
    const result = await manageDonationNotifications({ data: { receipt_number: receipt, email: "", action: "unsubscribe" } });
    expect(result).toMatchObject({ ok: true, action: "unsubscribed" });
    expect(db.writes[0]).toMatchObject({ donor_phone: null, notify_channel: "none", notify_stages: [], notify_sms_enabled: false, notify_whatsapp_enabled: false, notify_email_enabled: false });
    expect(db.audits[0]).toMatchObject({ status: "consent_withdrawn" });
  });
  it("stops one phone notification channel without requiring email", async () => {
    expect(await toggleDonationChannel({ data: { receipt_number: receipt, email: "", channel: "sms", enable: false } })).toMatchObject({ ok: true, action: "disabled" });
    expect(db.writes[0]).toMatchObject({ notify_sms_enabled: false });
  });
  it("loads the notification log without an email mismatch", async () => {
    expect(await listDonationNotificationLogs({ data: { receipt_number: receipt, email: "" } })).toMatchObject({ ok: true, logs: [] });
  });
  it("does not enable email delivery when no email is saved", async () => {
    expect(await toggleDonationChannel({ data: { receipt_number: receipt, email: "", channel: "email", enable: true } })).toMatchObject({ ok: false, reason: "no_email_on_file" });
    expect(db.writes).toHaveLength(0);
  });
});

describe("saved-email protection remains enforced", () => {
  it.each(["", "wrong@example.com"])("rejects management and log access with %s", async (email) => {
    db.row.donor_email = "donor@example.com";
    expect(await manageDonationNotifications({ data: { receipt_number: receipt, email, action: "unsubscribe" } })).toMatchObject({ ok: false, reason: "email_mismatch" });
    expect(await toggleDonationChannel({ data: { receipt_number: receipt, email, channel: "sms", enable: false } })).toMatchObject({ ok: false, reason: "email_mismatch" });
    expect(await listDonationNotificationLogs({ data: { receipt_number: receipt, email } })).toMatchObject({ ok: false, reason: "email_mismatch" });
    expect(db.writes).toHaveLength(0);
  });
});
