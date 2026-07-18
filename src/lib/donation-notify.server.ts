// Server-only helper: sends a donation status update via Twilio (SMS/WhatsApp).
// Falls back to a console log when Twilio is not configured.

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

export async function sendDonationNotification(opts: {
  phone: string;
  channel: Channel;
  status: Status;
  receipt_number: string;
  lang: Lang;
}): Promise<{ sent: boolean; skipped?: string; error?: string }> {
  const to = e164(opts.phone);
  if (!to) return { sent: false, skipped: "invalid_phone" };

  const base = STATUS_MSG[opts.status] ?? STATUS_MSG.pending;
  const trackUrl = `https://al-bayyinah.org/donation-status?receipt=${encodeURIComponent(opts.receipt_number)}`;
  const body =
    opts.lang === "ar"
      ? `البيّنة — ${base.ar}\nرقم الإيصال: ${opts.receipt_number}\nمتابعة: ${trackUrl}`
      : `Al-Bayyinah — ${base.en}\nReceipt: ${opts.receipt_number}\nTrack: ${trackUrl}`;

  const LOVABLE_API_KEY = process.env.LOVABLE_API_KEY;
  const TWILIO_API_KEY = process.env.TWILIO_API_KEY;
  const TWILIO_FROM_SMS = process.env.TWILIO_FROM_SMS;
  const TWILIO_WHATSAPP_FROM = process.env.TWILIO_WHATSAPP_FROM;

  if (!LOVABLE_API_KEY || !TWILIO_API_KEY) {
    console.log("[donation-notify] Twilio not configured; would send", { to, channel: opts.channel, body });
    return { sent: false, skipped: "twilio_not_configured" };
  }

  const from = opts.channel === "whatsapp" ? TWILIO_WHATSAPP_FROM : TWILIO_FROM_SMS;
  if (!from) {
    console.log("[donation-notify] Missing FROM number for channel", opts.channel);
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
      return { sent: false, error: `twilio_${res.status}` };
    }
    return { sent: true };
  } catch (e) {
    console.error("[donation-notify] send failed", e);
    return { sent: false, error: "network_error" };
  }
}
