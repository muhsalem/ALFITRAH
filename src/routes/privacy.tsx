import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Al-Bayyinah | سياسة الخصوصية" },
      { name: "description", content: "How Al-Bayyinah handles your data — privacy, retention, deletion, and your rights under GDPR / CCPA." },
      { property: "og:title", content: "Privacy Policy — Al-Bayyinah" },
      { property: "og:description", content: "How Al-Bayyinah handles your data." },
      { property: "og:url", content: "/privacy" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  const isAr =
    typeof window !== "undefined" && new URLSearchParams(window.location.search).get("lang") !== "en";
  return (
    <main className="min-h-screen bg-background text-foreground py-20 px-6" dir={isAr ? "rtl" : "ltr"}>
      <article className={`max-w-3xl mx-auto prose-headings:text-primary ${isAr ? "font-arabic" : ""}`}>
        <Link to="/" className="text-sm text-gold hover:underline">← {isAr ? "العودة" : "Back home"}</Link>
        <h1 className="text-4xl font-bold text-primary mt-6 mb-2">
          {isAr ? "سياسة الخصوصية" : "Privacy Policy"}
        </h1>
        <p className="text-sm text-muted-foreground mb-10" dir="ltr">Last updated: 2026</p>

        {isAr ? (
          <div className="space-y-6 text-foreground/85 leading-loose">
            <section>
              <h2 className="text-xl font-bold text-primary mb-2">١. ما البيانات التي نجمعها؟</h2>
              <p>نجمع فقط ما تُدخله طوعًا في النماذج: الاسم، البريد/الواتساب (اختياري)، الرسالة، اللغة، ووقت التواصل المُفضّل. لا نجمع بياناتك تلقائيًا، ولا نستخدم أدوات تتبّع.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-primary mb-2">٢. لماذا نجمعها؟</h2>
              <p>لمتابعتك في رحلتك الإيمانية فقط: ردّ على سؤالك، إرسال هديّة المسلم الجديد، أو ربطك بداعية. لا نستخدمها لأيّ غرضٍ تسويقي.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-primary mb-2">٣. مَن يصل إليها؟</h2>
              <p>فريقُ المنصة فقط، عبر قاعدة بياناتٍ مشفّرة. لا نبيع، لا نُؤجّر، لا نُشارك بياناتك مع أيّ طرفٍ ثالث لأغراضٍ تجارية. مزوّدنا التقني (Lovable Cloud / Supabase) ملتزم بمعايير GDPR.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-primary mb-2">٤. حقوقك (GDPR / CCPA / PDPL)</h2>
              <ul className="list-disc ms-6 space-y-1">
                <li>الاطّلاع على بياناتك.</li>
                <li>تصحيحها.</li>
                <li>حذفها كاملةً ("حقّ النسيان").</li>
                <li>سحب الموافقة في أيّ وقت.</li>
              </ul>
              <p className="mt-2">لطلب أيٍّ من هذه الحقوق، أرسل بريدًا إلى <a href="mailto:privacy@al-bayyinah.org" className="text-gold">privacy@al-bayyinah.org</a>.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-primary mb-2">٥. تحذيرٌ أمنيّ مهمّ</h2>
              <p>إن كنتَ في دولةٍ تُجرّم تغيير الدين، نوصيك بشدّةٍ بعدم استخدام بريدٍ يربطك بهويّتك الحقيقية، واستخدام Tor/VPN. حياتك مقدّمةٌ على أيّ متابعةٍ منّا.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-primary mb-2">٦. الاحتفاظ بالبيانات</h2>
              <p>نحتفظ بالبيانات حدّاً أقصى ٢٤ شهرًا، ثم تُحذف تلقائيًا ما لم تطلب أنت الاحتفاظ بها لاستمرار المتابعة.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-primary mb-2">٧. الكوكيز</h2>
              <p>لا نستخدم كوكيز تتبّع. نستخدم فقط <em>localStorage</em> في متصفّحك لحفظ تفضيلاتك (اللغة، الوضع الليلي).</p>
            </section>
          </div>
        ) : (
          <div className="space-y-6 text-foreground/85 leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-primary mb-2">1. What data we collect</h2>
              <p>Only what you voluntarily enter in forms: name, email/WhatsApp (optional), message, language, preferred contact time. We don't collect data automatically and we don't use trackers.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-primary mb-2">2. Why we collect it</h2>
              <p>To follow up on your journey only: answer your question, send the New Muslim gift box, or connect you with a mentor. We never use it for marketing.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-primary mb-2">3. Who can access it</h2>
              <p>Only the platform's small team, in an encrypted database. We do not sell, rent, or share your data with any third party for commercial purposes. Our hosting provider (Lovable Cloud / Supabase) is GDPR-compliant.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-primary mb-2">4. Your rights (GDPR / CCPA / PDPL)</h2>
              <ul className="list-disc ms-6 space-y-1">
                <li>Access your data.</li>
                <li>Correct it.</li>
                <li>Delete it entirely (“Right to be forgotten”).</li>
                <li>Withdraw consent at any time.</li>
              </ul>
              <p className="mt-2">To exercise any right, email <a href="mailto:privacy@al-bayyinah.org" className="text-gold">privacy@al-bayyinah.org</a>.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-primary mb-2">5. Important safety warning</h2>
              <p>If you are in a country that criminalizes religious change, we strongly advise you not to use an email tied to your real identity, and to use Tor/VPN. Your safety always comes before any follow-up from us.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-primary mb-2">6. Data retention</h2>
              <p>We retain data for a maximum of 24 months, then auto-delete it unless you ask us to keep it for ongoing follow-up.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-primary mb-2">7. Cookies</h2>
              <p>We do not use tracking cookies. We only use <em>localStorage</em> in your browser to save your preferences (language, dark mode).</p>
            </section>
          </div>
        )}
      </article>
    </main>
  );
}
