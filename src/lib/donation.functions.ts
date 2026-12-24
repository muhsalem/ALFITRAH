import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireAdmin } from "./admin-guard";
import { assertFundraisingOpen } from "./fundraising";
import { checkDonorEmail, maskEmail, randomCode } from "./security-helpers";

const phoneSchema = z
  .string()
  .trim()
  .regex(/^\+?[0-9\s\-()]{7,20}$/i, "Invalid phone")
  .transform((s) => s.replace(/[\s\-()]/g, ""))
  .refine((s) => /^\+?[1-9]\d{6,14}$/.test(s), "Invalid phone")
  .transform((s) => (s.startsWith("+") ? s : `+${s}`));

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(255).optional().or(z.literal("")),
  phone: phoneSchema.optional().or(z.literal("")),
  notify_channel: z.enum(["none", "sms", "whatsapp"]).default("none"),
  notify_stages: z.array(z.enum(["pending", "confirmed", "allocated", "impact_reported"]))
    .default(["pending", "confirmed", "allocated", "impact_reported"]),
  whatsapp_opt_in: z.boolean().optional().default(false),
  amount: z.number().positive().max(1_000_000),
  currency: z.enum(["USD", "EUR", "SAR", "EGP", "GBP", "AED"]).default("USD"),
  donation_type: z.enum(["waqf", "sadaqah_jariyah"]),
  purpose: z.string().trim().max(500).optional().or(z.literal("")),
  lang: z.enum(["ar", "en"]).default("ar"),
  payment_method: z.enum(["card", "paypal", "bank_transfer", "apple_pay", "google_pay", "crypto"]).default("card"),
  website: z.string().optional(), // honeypot
  turnstileToken: z.string().optional(),
});

// The receipt number is what a donor uses to follow a donation, so it must be unguessable.
function makeReceipt() {
  return `AL-FITRAH-${randomCode(16)}`;
}

export const submitDonation = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => schema.parse(data))
  .handler(async ({ data }) => {
    assertFundraisingOpen();
    if (data.website) return { ok: true, receipt_number: "BOT", skipped: true };
    { const { verifyTurnstile } = await import("./turnstile.server"); if (!(await verifyTurnstile(data.turnstileToken))) throw new Error("Verification failed. Please retry."); }

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const receipt_number = makeReceipt();

    const phone = data.phone ? String(data.phone) : null;
    let channel: "none" | "sms" | "whatsapp" =
      phone && data.notify_channel !== "none" ? data.notify_channel : "none";
    // WhatsApp channel requires explicit opt-in — silently downgrade to none if missing.
    if (channel === "whatsapp" && !data.whatsapp_opt_in) channel = "none";
    const whatsappOptInAt =
      channel === "whatsapp" && data.whatsapp_opt_in ? new Date().toISOString() : null;
    // Dedupe + keep only the 4 timeline stages
    const stages = Array.from(new Set(data.notify_stages)).filter(
      (s): s is "pending" | "confirmed" | "allocated" | "impact_reported" =>
        ["pending", "confirmed", "allocated", "impact_reported"].includes(s),
    );

    const { error } = await supabaseAdmin.from("donations").insert({
      receipt_number,
      donor_name: data.name,
      donor_email: data.email || null,
      donor_phone: phone,
      notify_channel: channel,
      notify_stages: stages,
      whatsapp_opt_in_at: whatsappOptInAt,
      whatsapp_opt_in_source: whatsappOptInAt ? "donate_form" : null,
      amount: data.amount,
      currency: data.currency,
      donation_type: data.donation_type,
      purpose: data.purpose || null,
      lang: data.lang,
      status: "pending",
    });

    if (error) {
      console.error("[donation] insert failed", error);
      throw new Error("Failed to record donation");
    }

    console.log("[donation] pledge recorded", { channel, stages });

    // Fire-and-forget initial notification — only if donor opted in to "pending"
    if (phone && channel !== "none" && stages.includes("pending")) {
      const activeChannel: "sms" | "whatsapp" = channel;
      try {
        const { sendDonationNotification } = await import("./donation-notify.server");
        const r = await sendDonationNotification({
          phone,
          channel: activeChannel,
          status: "pending",
          receipt_number,
          lang: data.lang,
          whatsapp_opt_in_at: whatsappOptInAt,
        });
        if (r.sent) {
          await supabaseAdmin
            .from("donations")
            .update({ last_notified_status: "pending" })
            .eq("receipt_number", receipt_number);
        }
      } catch (e) {
        console.error("[donation] initial notify failed", e);
      }
    }

    return { ok: true, receipt_number };
  });

// Called by the status page when it detects a change; server-side idempotent
// (only fires when the new status differs from last_notified_status).
const notifySchema = z.object({
  receipt_number: z.string().trim().min(4).max(120),
  email: z.string().trim().max(255).optional().or(z.literal("")),
});

export const notifyDonationStatus = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => notifySchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("donations")
      .select("receipt_number, donor_email, donor_phone, notify_channel, notify_stages, status, lang, last_notified_status, whatsapp_opt_in_at")
      .eq("receipt_number", data.receipt_number.trim())
      .maybeSingle();

    if (error || !row) return { ok: false as const, reason: "not_found" };
    // A donation saved with an email only notifies for a caller who knows that email.
    // The phone itself can only be set at donation time or by a verified donor.
    if (checkDonorEmail(row.donor_email as string | null, data.email) === "mismatch") {
      return { ok: false as const, reason: "not_found" };
    }
    if (!row.donor_phone || row.notify_channel === "none") return { ok: false as const, reason: "no_channel" };
    if (row.last_notified_status === row.status) return { ok: true as const, skipped: "same_status" };

    const stages = (row.notify_stages as string[] | null) ?? [
      "pending", "confirmed", "allocated", "impact_reported",
    ];
    if (!stages.includes(row.status as string)) {
      // Donor opted out of this stage — mark it as "notified" so we don't retry.
      await supabaseAdmin
        .from("donations")
        .update({ last_notified_status: row.status })
        .eq("receipt_number", row.receipt_number);
      return { ok: true as const, skipped: "stage_opted_out" };
    }

    const { sendDonationNotification } = await import("./donation-notify.server");
    const res = await sendDonationNotification({
      phone: row.donor_phone as string,
      channel: row.notify_channel as "sms" | "whatsapp",
      status: row.status as never,
      receipt_number: row.receipt_number as string,
      lang: (row.lang as "ar" | "en") ?? "ar",
      whatsapp_opt_in_at: (row.whatsapp_opt_in_at as string | null) ?? null,
    });

    if (res.sent) {
      await supabaseAdmin
        .from("donations")
        .update({ last_notified_status: row.status })
        .eq("receipt_number", row.receipt_number);
      return { ok: true as const, sent: true };
    }
    return { ok: true as const, sent: false, skipped: res.skipped, error: res.error };
  });

// Manage donor notification preferences (change phone / channel, or unsubscribe).
// Verified by receipt number plus the email saved with the donation; a donation
// saved without an email cannot be changed from the public page.
const managePrefsSchema = z.object({
  receipt_number: z.string().trim().min(4).max(120),
  email: z.string().trim().max(255).optional().or(z.literal("")),
  action: z.enum(["update", "unsubscribe"]),
  phone: phoneSchema.optional().or(z.literal("")),
  notify_channel: z.enum(["none", "sms", "whatsapp"]).default("none"),
  notify_stages: z.array(z.enum(["pending", "confirmed", "allocated", "impact_reported"]))
    .default(["pending", "confirmed", "allocated", "impact_reported"]),
  whatsapp_opt_in: z.boolean().optional().default(false),
});

export const manageDonationNotifications = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => managePrefsSchema.parse(data))
  .handler(async ({ data }) => {
    const { enforceRateLimit } = await import("./rate-limit.server");
    await enforceRateLimit("donation-manage", 10, 10 * 60_000);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: row, error } = await supabaseAdmin
      .from("donations")
      .select("receipt_number, donor_email")
      .eq("receipt_number", data.receipt_number.trim())
      .maybeSingle();

    if (error || !row) return { ok: false as const, reason: "not_found" as const };

    const check = checkDonorEmail(row.donor_email as string | null, data.email);
    if (check !== "verified") {
      return {
        ok: false as const,
        reason: check === "mismatch" ? ("email_mismatch" as const) : ("verification_unavailable" as const),
      };
    }

    if (data.action === "unsubscribe") {
      const { error: upErr } = await supabaseAdmin
        .from("donations")
        .update({
          notify_channel: "none",
          donor_phone: null,
          notify_stages: [],
          last_notified_status: null,
          whatsapp_opt_in_at: null,
          whatsapp_opt_in_source: null,
        })
        .eq("receipt_number", row.receipt_number);
      if (upErr) return { ok: false as const, reason: "update_failed" as const };
      // Audit: record consent withdrawal in the notification log immediately.
      await supabaseAdmin.from("donation_notification_logs").insert({
        receipt_number: row.receipt_number,
        channel: "sms",
        status: "consent_withdrawn",
        to_masked: null,
        success: false,
        skipped: "consent_withdrawn",
        error: null,
        provider_status: null,
        provider_sid: null,
      });
      return { ok: true as const, action: "unsubscribed" as const };
    }

    // action === "update": require phone + valid channel + at least one stage
    if (!data.phone || data.notify_channel === "none") {
      return { ok: false as const, reason: "invalid_input" as const };
    }
    // WhatsApp channel requires explicit opt-in on this action.
    if (data.notify_channel === "whatsapp" && !data.whatsapp_opt_in) {
      return { ok: false as const, reason: "whatsapp_opt_in_required" as const };
    }
    const stages = Array.from(new Set(data.notify_stages)).filter(
      (s): s is "pending" | "confirmed" | "allocated" | "impact_reported" =>
        ["pending", "confirmed", "allocated", "impact_reported"].includes(s),
    );
    if (stages.length === 0) {
      return { ok: false as const, reason: "invalid_input" as const };
    }
    const nowIso = new Date().toISOString();
    const isWa = data.notify_channel === "whatsapp";
    const patch = {
      donor_phone: String(data.phone),
      notify_channel: data.notify_channel,
      notify_stages: stages,
      last_notified_status: null, // allow next status to notify again
      whatsapp_opt_in_at: isWa ? nowIso : null,
      whatsapp_opt_in_source: isWa ? "status_page" : null,
    };
    const { error: upErr } = await supabaseAdmin
      .from("donations")
      .update(patch as never)
      .eq("receipt_number", row.receipt_number);
    if (upErr) return { ok: false as const, reason: "update_failed" as const };
    // Audit: record consent grant / preference update in the notification log.
    await supabaseAdmin.from("donation_notification_logs").insert({
      receipt_number: row.receipt_number,
      channel: data.notify_channel,
      status: "preferences_updated",
      to_masked: null,
      success: true,
      skipped: "preferences_updated",
      error: null,
      provider_status: null,
      provider_sid: null,
    });
    return { ok: true as const, action: "updated" as const };
  });

// ---- Per-channel toggle (SMS / WhatsApp / Email) ----
// Each call flips exactly ONE channel on this donation, requires independent
// confirmation on the client (AlertDialog), and writes a per-channel entry to
// donation_notification_logs (status = preferences_updated | consent_withdrawn,
// channel = 'sms' | 'whatsapp' | 'email') so the audit trail is per-channel.
const toggleSchema = z.object({
  receipt_number: z.string().trim().min(4).max(120),
  email: z.string().trim().max(255).optional().or(z.literal("")),
  channel: z.enum(["sms", "whatsapp", "email"]),
  enable: z.boolean(),
  phone: phoneSchema.optional().or(z.literal("")),
  whatsapp_opt_in: z.boolean().optional().default(false),
});

export const toggleDonationChannel = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => toggleSchema.parse(data))
  .handler(async ({ data }) => {
    const { enforceRateLimit } = await import("./rate-limit.server");
    await enforceRateLimit("donation-manage", 10, 10 * 60_000);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: row, error } = await supabaseAdmin
      .from("donations")
      .select("receipt_number, donor_email, donor_phone, notify_sms_enabled, notify_whatsapp_enabled, notify_email_enabled")
      .eq("receipt_number", data.receipt_number.trim())
      .maybeSingle();
    if (error || !row) return { ok: false as const, reason: "not_found" as const };

    const check = checkDonorEmail(row.donor_email as string | null, data.email);
    if (check !== "verified") {
      return {
        ok: false as const,
        reason: check === "mismatch" ? ("email_mismatch" as const) : ("verification_unavailable" as const),
      };
    }
    const emailOnFile = row.donor_email as string;

    const nowIso = new Date().toISOString();
    const patch: Record<string, unknown> = {};
    let toMasked: string | null = null;

    if (data.channel === "email") {
      if (data.enable && !emailOnFile) {
        return { ok: false as const, reason: "no_email_on_file" as const };
      }
      patch.notify_email_enabled = data.enable;
      toMasked = maskEmail(emailOnFile);
    } else if (data.channel === "sms" || data.channel === "whatsapp") {
      if (data.enable) {
        // Need a phone: either provided now, or already on file.
        const existingPhone = (row.donor_phone as string | null) ?? null;
        const phoneToUse = data.phone ? String(data.phone) : existingPhone;
        if (!phoneToUse) return { ok: false as const, reason: "phone_required" as const };
        if (data.channel === "whatsapp" && !data.whatsapp_opt_in) {
          return { ok: false as const, reason: "whatsapp_opt_in_required" as const };
        }
        patch.donor_phone = phoneToUse;
        if (data.channel === "sms") {
          patch.notify_sms_enabled = true;
        } else {
          patch.notify_whatsapp_enabled = true;
          patch.whatsapp_opt_in_at = nowIso;
          patch.whatsapp_opt_in_source = "status_page";
        }
        // Keep legacy single-channel field pointing at an active channel so
        // notifyDonationStatus (legacy path) still fires.
        patch.notify_channel = data.channel;
        patch.last_notified_status = null;
        toMasked = phoneToUse.length > 4
          ? `${phoneToUse.slice(0, phoneToUse.length - 4).replace(/\d/g, "•")}${phoneToUse.slice(-4)}`
          : phoneToUse;
      } else {
        if (data.channel === "sms") patch.notify_sms_enabled = false;
        else {
          patch.notify_whatsapp_enabled = false;
          patch.whatsapp_opt_in_at = null;
          patch.whatsapp_opt_in_source = null;
        }
        // If BOTH sms/whatsapp end up off, clear phone + legacy channel.
        const smsAfter = data.channel === "sms" ? false : !!row.notify_sms_enabled;
        const waAfter = data.channel === "whatsapp" ? false : !!row.notify_whatsapp_enabled;
        if (!smsAfter && !waAfter) {
          patch.donor_phone = null;
          patch.notify_channel = "none";
        } else {
          patch.notify_channel = smsAfter ? "sms" : "whatsapp";
        }
      }
    }

    const { error: upErr } = await supabaseAdmin
      .from("donations")
      .update(patch as never)
      .eq("receipt_number", row.receipt_number);
    if (upErr) return { ok: false as const, reason: "update_failed" as const };

    await supabaseAdmin.from("donation_notification_logs").insert({
      receipt_number: row.receipt_number,
      channel: data.channel,
      status: data.enable ? "preferences_updated" : "consent_withdrawn",
      to_masked: toMasked,
      success: data.enable,
      skipped: data.enable ? "preferences_updated" : "consent_withdrawn",
      error: null,
      provider_status: null,
      provider_sid: null,
    });

    return { ok: true as const, action: (data.enable ? "enabled" : "disabled") as "enabled" | "disabled" };
  });

// List SMS/WhatsApp notification attempts for a donation.
// Verified with receipt number plus the email saved with the donation.
const logsSchema = z.object({
  receipt_number: z.string().trim().min(4).max(120),
  email: z.string().trim().max(255).optional().or(z.literal("")),
});

export type DonationNotificationLog = {
  id: string;
  channel: "sms" | "whatsapp";
  status: string;
  to_masked: string | null;
  success: boolean;
  skipped: string | null;
  error: string | null;
  provider_status: number | null;
  provider_sid: string | null;
  created_at: string;
};

export const listDonationNotificationLogs = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => logsSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: row, error } = await supabaseAdmin
      .from("donations")
      .select("receipt_number, donor_email")
      .eq("receipt_number", data.receipt_number.trim())
      .maybeSingle();
    if (error || !row) return { ok: false as const, reason: "not_found" as const };

    if (checkDonorEmail(row.donor_email as string | null, data.email) !== "verified") {
      return { ok: false as const, reason: "email_mismatch" as const };
    }

    const { data: logs, error: logErr } = await supabaseAdmin
      .from("donation_notification_logs")
      .select("id, channel, status, to_masked, success, skipped, error, provider_status, provider_sid, created_at")
      .eq("receipt_number", row.receipt_number)
      .order("created_at", { ascending: false })
      .limit(50);
    if (logErr) return { ok: false as const, reason: "query_failed" as const };

    return { ok: true as const, logs: (logs ?? []) as unknown as DonationNotificationLog[] };
  });

// ---- Per-channel notify templates (admin) ----
const CHANNEL = z.enum(["sms", "whatsapp"]);
const STATUS = z.enum(["pending", "paid", "confirmed", "allocated", "impact_reported", "cancelled", "failed"]);
const LANG = z.enum(["ar", "en"]);

export type NotifyTemplateRow = {
  channel: "sms" | "whatsapp";
  status: string;
  lang: "ar" | "en";
  body: string;
  updated_at: string;
};

export const listNotifyTemplates = createServerFn({ method: "GET" })
  .middleware([requireAdmin])
  .handler(async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin
    .from("notify_templates")
    .select("channel, status, lang, body, updated_at");
  if (error) return { ok: false as const, reason: "query_failed" as const };
  return { ok: true as const, rows: (data ?? []) as unknown as NotifyTemplateRow[] };
});

const saveTplSchema = z.object({
  channel: CHANNEL,
  status: STATUS,
  lang: LANG,
  body: z.string().trim().min(1).max(4000),
});

export const saveNotifyTemplate = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .inputValidator((data: unknown) => saveTplSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("notify_templates")
      .upsert(
        { channel: data.channel, status: data.status, lang: data.lang, body: data.body },
        { onConflict: "channel,status,lang" },
      );
    if (error) return { ok: false as const, reason: "save_failed" as const };
    return { ok: true as const };
  });

const delTplSchema = z.object({ channel: CHANNEL, status: STATUS, lang: LANG });
export const resetNotifyTemplate = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .inputValidator((data: unknown) => delTplSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("notify_templates")
      .delete()
      .eq("channel", data.channel).eq("status", data.status).eq("lang", data.lang);
    if (error) return { ok: false as const, reason: "delete_failed" as const };
    return { ok: true as const };
  });

// ---- Preview the exact message body that will be sent on a channel ----
const PREVIEW_CHANNEL = z.enum(["sms", "whatsapp", "email"]);
const PREVIEW_STAGE = z.enum(["pending", "confirmed", "allocated", "impact_reported"]);
const previewSchema = z.object({
  receipt_number: z.string().trim().min(3).max(80),
  email: z.string().trim().max(255).optional().or(z.literal("")),
  channel: PREVIEW_CHANNEL,
  status: PREVIEW_STAGE.default("pending"),
  lang: z.enum(["ar", "en"]).default("ar"),
});

const PREVIEW_STATUS_MSG: Record<
  "pending" | "confirmed" | "allocated" | "impact_reported",
  { ar: string; en: string }
> = {
  pending:         { ar: "تم تسجيل تبرعك، بانتظار تأكيد الدفع.",         en: "Your pledge is recorded, awaiting payment confirmation." },
  confirmed:       { ar: "تم تأكيد تبرعك. جزاك الله خيرًا.",              en: "Your donation is confirmed. May Allah reward you." },
  allocated:       { ar: "تم توجيه تبرعك إلى المشروع الوقفي المحدد.",     en: "Your donation has been allocated to the waqf project." },
  impact_reported: { ar: "تم إصدار تقرير الأثر لتبرعك — اطّلع عليه الآن.", en: "Impact report for your donation is available now." },
};

function renderTpl(tpl: string, v: Record<string, string>): string {
  return tpl.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? `{${k}}`);
}

export const previewChannelMessage = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => previewSchema.parse(data))
  .handler(async ({ data }) => {
    const trackUrl = `https://al-bayyinah.org/donation-status?receipt=${encodeURIComponent(data.receipt_number)}`;
    const base = PREVIEW_STATUS_MSG[data.status];

    // sms/whatsapp: prefer DB template (same lookup as the real sender)
    let body: string;
    let source: "template" | "default" = "default";
    if (data.channel === "sms" || data.channel === "whatsapp") {
      // The saved template is shown only to the verified donor; everyone else gets the built-in wording.
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { data: donation } = await supabaseAdmin
        .from("donations")
        .select("donor_email")
        .eq("receipt_number", data.receipt_number)
        .maybeSingle();
      const verified =
        !!donation && checkDonorEmail(donation.donor_email as string | null, data.email) === "verified";
      const { data: row } = verified
        ? await supabaseAdmin
            .from("notify_templates")
            .select("body")
            .eq("channel", data.channel).eq("status", data.status).eq("lang", data.lang)
            .maybeSingle()
        : { data: null };
      const tpl = (row?.body as string | undefined) ?? null;
      if (tpl) {
        source = "template";
        body = renderTpl(tpl, { receipt: data.receipt_number, track_url: trackUrl, amount: "", currency: "", donor: "" });
      } else {
        body = data.lang === "ar"
          ? `الفطرة — ${base.ar}\nرقم الإيصال: ${data.receipt_number}\nمتابعة: ${trackUrl}`
          : `Al-Fitrah — ${base.en}\nReceipt: ${data.receipt_number}\nTrack: ${trackUrl}`;
      }
    } else {
      // email: default status-line body (no per-channel DB template today)
      body = data.lang === "ar"
        ? `السلام عليكم،\n\n${base.ar}\n\nرقم الإيصال: ${data.receipt_number}\nمتابعة الحالة: ${trackUrl}\n\nمنصة الفطرة`
        : `Assalamu alaikum,\n\n${base.en}\n\nReceipt: ${data.receipt_number}\nTrack status: ${trackUrl}\n\nAl-Fitrah`;
    }

    return { ok: true as const, body, source, channel: data.channel, status: data.status, lang: data.lang };
  });

