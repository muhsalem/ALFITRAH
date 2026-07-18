// Server-only helper: sends a donation status update via Twilio (SMS/WhatsApp).
// - Loads per-channel body template from public.notify_templates (fallback: defaults).
// - Enforces WhatsApp opt-in: never sends over WhatsApp unless donations.whatsapp_opt_in_at IS NOT NULL.
// - Records every attempt (sent, skipped, failed) to public.donation_notification_logs.

type Channel = "sms" | "whatsapp";
type Lang = "ar" | "en";
type Status = "pending" | "confirmed" | "allocated" | "impact_reported" | "cancelled" | "paid" | "failed";

const STATUS_MSG: Record<Status, { ar: string; en: string }> = {
  pending:         { ar: "تم تسجيل تبرعك، بانتظار تأكيد الدفع.",         en: "Your pledge is recorded, awaiting payment confirmation." },
  paid:            { ar: "تم استلام الدفع وجاري التأكيد.",                 en: "Payment received, confirmation in progress." },
  confirmed:       { ar: "تم تأكيد تبرعك. جزاك الله خيرًا.",                en: "Your donation is confirmed. May Allah reward you." },
  allocated:       { ar: "تم توجيه تبرعك إلى المشروع الوقفي المحدد.",      en: "Your donation has been allocated to the waqf project." },
  impact_reported: { ar: "تم إصدار تقرير الأثر لتبرعك — اطّلع عليه الآن.", en: "Impact report for your donation is available now." },
  cancelled:       { ar: "تم إلغاء طلب التبرع.",                            en: "Your donation request was cancelled." },
  failed:          { ar: "تعذّر إتمام الدفع. يمكنك المحاولة مجددًا.",       en: "Payment failed. You can try again." },
};

function e164(raw: string): string | null {
  const s = raw.trim().replace(/[\s\-()]/g, "");
  if (!/^\+[1-9]\d{6,14}$/.test(s)) return null;
  return s;
}

function maskPhone(p: string | null): string | null {
  if (!p) return null;
  return p.length > 4 ? `${p.slice(0, p.length - 4).replace(/\d/g, "•")}${p.slice(-4)}` : p;
}

function render(tpl: string, v: Record<string, string>): string {
  return tpl.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? `{${k}}`);
}

async function loadTemplate(channel: Channel, status: Status, lang: Lang): Promise<string | null> {
  try {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data } = await supabaseAdmin
      .from("notify_templates")
      .select("body")
      .eq("channel", channel).eq("status", status).eq("lang", lang)
      .maybeSingle();
    return (data?.body as string | undefined) ?? null;
  } catch { return null; }
}

async function logAttempt(entry: {
  receipt_number: string;
  channel: Channel;
  status: Status;
  to_masked: string | null;
  success: boolean;
  skipped?: string;
  error?: string;
  provider_status?: number;
  provider_sid?: string;
}) {
  try {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    await supabaseAdmin.from("donation_notification_logs").insert({
      receipt_number: entry.receipt_number,
      channel: entry.channel,
      status: entry.status,
      to_masked: entry.to_masked,
      success: entry.success,
      skipped: entry.skipped ?? null,
      error: entry.error ?? null,
      provider_status: entry.provider_status ?? null,
      provider_sid: entry.provider_sid ?? null,
    });
  } catch (e) {
    console.error("[donation-notify] log insert failed", e);
  }
}

export async function sendDonationNotification(opts: {
  phone: string;
  channel: Channel;
  status: Status;
  receipt_number: string;
  lang: Lang;
  whatsapp_opt_in_at?: string | null;
}): Promise<{ sent: boolean; skipped?: string; error?: string }> {
  const to = e164(opts.phone);
  const to_masked = maskPhone(to ?? opts.phone);

  if (!to) {
    await logAttempt({
      receipt_number: opts.receipt_number, channel: opts.channel, status: opts.status,
      to_masked, success: false, skipped: "invalid_phone",
    });
    return { sent: false, skipped: "invalid_phone" };
  }

  // WhatsApp compliance: require explicit opt-in
  if (opts.channel === "whatsapp" && !opts.whatsapp_opt_in_at) {
    await logAttempt({
      receipt_number: opts.receipt_number, channel: opts.channel, status: opts.status,
      to_masked, success: false, skipped: "whatsapp_no_opt_in",
    });
    return { sent: false, skipped: "whatsapp_no_opt_in" };
  }

  // Body: prefer per-channel DB template; fallback to shared default text
  const trackUrl = `https://al-bayyinah.org/donation-status?receipt=${encodeURIComponent(opts.receipt_number)}`;
  const dbTpl = await loadTemplate(opts.channel, opts.status, opts.lang);
  let body: string;
  if (dbTpl) {
    body = render(dbTpl, {
      receipt: opts.receipt_number,
      track_url: trackUrl,
      amount: "", currency: "", donor: "",
    });
  } else {
    const base = STATUS_MSG[opts.status] ?? STATUS_MSG.pending;
    body =
      opts.lang === "ar"
        ? `البيّنة — ${base.ar}\nرقم الإيصال: ${opts.receipt_number}\nمتابعة: ${trackUrl}`
        : `Al-Bayyinah — ${base.en}\nReceipt: ${opts.receipt_number}\nTrack: ${trackUrl}`;
  }

  const LOVABLE_API_KEY = process.env.LOVABLE_API_KEY;
  const TWILIO_API_KEY = process.env.TWILIO_API_KEY;
  const TWILIO_FROM_SMS = process.env.TWILIO_FROM_SMS;
  const TWILIO_WHATSAPP_FROM = process.env.TWILIO_WHATSAPP_FROM;

  if (!LOVABLE_API_KEY || !TWILIO_API_KEY) {
    console.log("[donation-notify] Twilio not configured; would send", { to: to_masked, channel: opts.channel, body });
    await logAttempt({
      receipt_number: opts.receipt_number, channel: opts.channel, status: opts.status,
      to_masked, success: false, skipped: "twilio_not_configured",
    });
    return { sent: false, skipped: "twilio_not_configured" };
  }

  const from = opts.channel === "whatsapp" ? TWILIO_WHATSAPP_FROM : TWILIO_FROM_SMS;
  if (!from) {
    console.log("[donation-notify] Missing FROM number for channel", opts.channel);
    await logAttempt({
      receipt_number: opts.receipt_number, channel: opts.channel, status: opts.status,
      to_masked, success: false, skipped: "missing_from_number",
    });
    return { sent: false, skipped: "missing_from_number" };
  }

  const To = opts.channel === "whatsapp" ? `whatsapp:${to}` : to;
  const From = opts.channel === "whatsapp" ? (from.startsWith("whatsapp:") ? from : `whatsapp:${from}`) : from;

  try {
    const res = await fetch("https://connector-gateway.lovable.dev/twilio/Messages.json", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "X-Connection-Api-Key": TWILIO_API_KEY,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({ To, From, Body: body }),
    });
    if (!res.ok) {
      const text = await res.text();
      console.error(`[donation-notify] Twilio error [${res.status}]: ${text}`);
      await logAttempt({
        receipt_number: opts.receipt_number, channel: opts.channel, status: opts.status,
        to_masked, success: false, error: text.slice(0, 500), provider_status: res.status,
      });
      return { sent: false, error: `twilio_${res.status}` };
    }
    let sid: string | undefined;
    try {
      const j = await res.clone().json() as { sid?: string };
      sid = j?.sid;
    } catch { /* ignore */ }
    await logAttempt({
      receipt_number: opts.receipt_number, channel: opts.channel, status: opts.status,
      to_masked, success: true, provider_status: res.status, provider_sid: sid,
    });
    return { sent: true };
  } catch (e) {
    console.error("[donation-notify] send failed", e);
    await logAttempt({
      receipt_number: opts.receipt_number, channel: opts.channel, status: opts.status,
      to_masked, success: false, error: "network_error",
    });
    return { sent: false, error: "network_error" };
  }
}
