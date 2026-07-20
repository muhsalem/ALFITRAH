// Server-only helper to send HTML emails via Resend API using standard fetch.
// - Enforces required environment variable RESEND_API_KEY.
// - Falls back to logging if the key is not set (quiet dev mode).

export interface SendEmailOpts {
  to: string;
  subject: string;
  html: string;
  from?: string;
}

export async function sendEmail(opts: SendEmailOpts): Promise<{ success: boolean; id?: string; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = opts.from || process.env.EMAIL_FROM || "Al-Bayyinah <noreply@al-bayyinah.org>";

  if (!apiKey) {
    console.log("[email] RESEND_API_KEY is not configured. Would send email:", {
      from,
      to: opts.to,
      subject: opts.subject,
      htmlPreview: opts.html.slice(0, 300) + (opts.html.length > 300 ? "..." : ""),
    });
    return { success: true, id: "mock_id_" + Date.now().toString(36) };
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
    console.log("[email] Email sent successfully via Resend", { to: opts.to, id: data.id });
    return { success: true, id: data.id };
  } catch (e) {
    console.error("[email] Failed to send email", e);
    return { success: false, error: e instanceof Error ? e.message : String(e) };
  }
}
