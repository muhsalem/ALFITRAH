import { createFileRoute } from "@tanstack/react-router";
import { timingSafeEqual } from "crypto";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { FOLLOW_UP_PLAN } from "@/lib/follow-up-plan";
import { sendEmail } from "@/lib/email.server";

export const Route = createFileRoute("/api/send-daily-emails")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        // 1. Authorization check using secret token — fail closed if not configured,
        // otherwise anyone could trigger bulk sends to every subscriber.
        const cronSecret = process.env.CRON_SECRET;
        if (!cronSecret) {
          console.error("[cron] CRON_SECRET is not set; refusing to run");
          return new Response("Not configured", { status: 503 });
        }
        const authHeader = request.headers.get("authorization") ?? "";
        const expected = `Bearer ${cronSecret}`;
        const a = Buffer.from(authHeader);
        const b = Buffer.from(expected);
        if (a.length !== b.length || !timingSafeEqual(a, b)) {
          return new Response("Unauthorized", { status: 401 });
        }

        const now = new Date();
        const nowIso = now.toISOString();

        // Fetch active subscribers who haven't been sent an email in the last 20 hours
        const cutoff = new Date(Date.now() - 20 * 60 * 60 * 1000).toISOString();

        const { data: subscribers, error } = await supabaseAdmin
          .from("follow_up_subscribers")
          .select("id, email, name, current_day, lang, unsubscribe_token")
          .eq("status", "active")
          .or(`last_sent_at.is.null,last_sent_at.lt.${cutoff}`)
          .limit(100);

        if (error) {
          console.error("[cron] failed to fetch subscribers", error);
          return new Response("Database error", { status: 500 });
        }

        console.log(`[cron] found ${subscribers?.length ?? 0} active subscribers to process`);

        const results = [];

        for (const sub of subscribers ?? []) {
          const day = sub.current_day;
          const lesson = FOLLOW_UP_PLAN.find((d) => d.day === day);

          if (!lesson) {
            // Course completed
            await supabaseAdmin
              .from("follow_up_subscribers")
              .update({ status: "completed", updated_at: nowIso })
              .eq("id", sub.id);
            results.push({ email: sub.email, status: "completed" });
            continue;
          }

          const lang = (sub.lang === "en" ? "en" : "ar") as "ar" | "en";
          const details = lesson[lang];
          const name = sub.name || (lang === "ar" ? "أخي الكريم / أختي الكريمة" : "Dear Brother / Sister");

          // Unsubscribe and pause links
          const unsubscribeUrl = `https://al-bayyinah.org/new-muslim/manage?token=${encodeURIComponent(sub.unsubscribe_token)}&action=unsubscribe`;
          const pauseUrl = `https://al-bayyinah.org/new-muslim/manage?token=${encodeURIComponent(sub.unsubscribe_token)}&action=pause`;

          const subject = lang === "ar" 
            ? `الفرقان — اليوم ${day}: ${details.title}`
            : `Al-Furqan — Day ${day}: ${details.title}`;

          const html = lang === "ar" ? `
            <div dir="rtl" style="font-family: system-ui, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #1e293b; line-height: 1.6;">
              <h2 style="color: #0f172a; border-bottom: 2px solid #d97706; padding-bottom: 10px; font-family: 'Amiri', serif;">منصة الفرقان — خطة 40 يومًا للمسلم الجديد</h2>
              <p style="font-size: 16px; font-weight: bold;">السلام عليكم ورحمة الله وبركاته،</p>
              <p style="font-size: 16px;">مرحبًا <strong>${name}</strong>،</p>
              
              <div style="background-color: #fef3c7; border-right: 4px solid #d97706; padding: 18px; margin: 24px 0; border-radius: 8px;">
                <h3 style="margin-top: 0; color: #b45309; font-size: 18px;">اليوم ${day} · ${details.focus}</h3>
                <h4 style="margin: 5px 0 12px 0; font-size: 20px; color: #78350f;">الدرس: ${details.title}</h4>
                <p style="font-size: 16px; margin-bottom: 0; color: #451a03;">${details.body}</p>
              </div>

              <div style="background-color: #ecfdf5; border-right: 4px solid #10b981; padding: 18px; margin: 24px 0; border-radius: 8px;">
                <h4 style="margin-top: 0; color: #065f46; font-size: 16px; font-weight: bold;">التطبيق العملي المقترح:</h4>
                <p style="font-size: 15px; margin-bottom: 0; color: #064e3b;">${details.action}</p>
              </div>

              <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 18px; margin: 24px 0; border-radius: 8px; font-style: italic;">
                <p style="font-size: 15px; margin-bottom: 0; color: #475569; text-align: center;">${details.verse}</p>
              </div>

              <p style="font-size: 13px; margin-top: 32px; border-top: 1px solid #e2e8f0; padding-top: 24px; color: #64748b; text-align: center;">
                وصلك هذا البريد لأنك مشترك في برنامج المتابعة لـ 40 يومًا من منصة الفرقان.
                <br />
                <a href="${pauseUrl}" style="color: #d97706; text-decoration: underline; margin: 0 5px;">إيقاف مؤقت للبرنامج</a> · 
                <a href="${unsubscribeUrl}" style="color: #64748b; text-decoration: underline; margin: 0 5px;">إلغاء الاشتراك</a>
              </p>
            </div>
          ` : `
            <div dir="ltr" style="font-family: system-ui, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #1e293b; line-height: 1.6;">
              <h2 style="color: #0f172a; border-bottom: 2px solid #d97706; padding-bottom: 10px;">Al-Furqan — 40-Day Follow-Up Plan</h2>
              <p style="font-size: 16px; font-weight: bold;">Assalamu alaikum wa rahmatullahi wa barakatuh,</p>
              <p style="font-size: 16px;">Hello <strong>${name}</strong>,</p>
              
              <div style="background-color: #fef3c7; border-left: 4px solid #d97706; padding: 18px; margin: 24px 0; border-radius: 8px;">
                <h3 style="margin-top: 0; color: #b45309; font-size: 17px;">Day ${day} · ${details.focus}</h3>
                <h4 style="margin: 5px 0 12px 0; font-size: 19px; color: #78350f;">Lesson: ${details.title}</h4>
                <p style="font-size: 16px; margin-bottom: 0; color: #451a03;">${details.body}</p>
              </div>

              <div style="background-color: #ecfdf5; border-left: 4px solid #10b981; padding: 18px; margin: 24px 0; border-radius: 8px;">
                <h4 style="margin-top: 0; color: #065f46; font-size: 16px; font-weight: bold;">Suggested Practical Action:</h4>
                <p style="font-size: 15px; margin-bottom: 0; color: #064e3b;">${details.action}</p>
              </div>

              <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 18px; margin: 24px 0; border-radius: 8px; font-style: italic;">
                <p style="font-size: 15px; margin-bottom: 0; color: #475569; text-align: center;">${details.verse}</p>
              </div>

              <p style="font-size: 13px; margin-top: 32px; border-top: 1px solid #e2e8f0; padding-top: 24px; color: #64748b; text-align: center;">
                You received this email because you subscribed to the 40-Day Follow-Up Plan on Al-Furqan.
                <br />
                <a href="${pauseUrl}" style="color: #d97706; text-decoration: underline; margin: 0 5px;">Pause Course</a> · 
                <a href="${unsubscribeUrl}" style="color: #64748b; text-decoration: underline; margin: 0 5px;">Unsubscribe</a>
              </p>
            </div>
          `;

          const emailRes = await sendEmail({
            to: sub.email,
            subject,
            html,
          });

          if (emailRes.success) {
            const nextDay = day + 1;
            const updates: any = {
              last_sent_at: nowIso,
              last_sent_day: day,
              updated_at: nowIso,
            };

            if (nextDay > 40) {
              updates.status = "completed";
            } else {
              updates.current_day = nextDay;
            }

            await supabaseAdmin
              .from("follow_up_subscribers")
              .update(updates)
              .eq("id", sub.id);

            results.push({ email: sub.email, status: "sent", day });
          } else {
            console.error(`[cron] failed to email subscriber ${sub.email}`, emailRes.error);
            results.push({ email: sub.email, status: "failed", error: emailRes.error });
          }
        }

        return new Response(JSON.stringify({ ok: true, results }), {
          headers: { "Content-Type": "application/json" },
        });
      },
    },
  },
});
