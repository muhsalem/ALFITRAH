// Server-only helper to send HTML emails via Resend API using standard fetch.
// - Enforces required environment variable RESEND_API_KEY.
// - Reports the email as not sent when the key is not set.

export interface SendEmailOpts {
  to: string;
  subject: string;
  html: string;
  from?: string;
}

export async function sendEmail(opts: SendEmailOpts): Promise<{ success: boolean; id?: string; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = opts.from || process.env.EMAIL_FROM || "Al-Fitrah <noreply@al-bayyinah.org>";

  if (!apiKey) {
    // Nothing is sent, so report it as not sent, and keep recipients out of the logs.
    console.log("[email] RESEND_API_KEY is not configured; email not sent");
    return { success: false, error: "email_not_configured" };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [opts.to],
        subject: opts.subject,
        html: opts.html,
      }),
    });

    if (!res.ok) {
      const text = await res.text();
      console.error(`[email] Resend API failed [${res.status}]: ${text}`);
      return { success: false, error: `Resend error: ${res.statusText} (${text.slice(0, 100)})` };
    }

    const data = (await res.json()) as { id?: string };
    console.log("[email] Email sent successfully via Resend", { id: data.id });
    return { success: true, id: data.id };
  } catch (e) {
    console.error("[email] Failed to send email", e);
    return { success: false, error: e instanceof Error ? e.message : String(e) };
  }
}
