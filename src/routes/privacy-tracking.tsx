import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { getConsent, setConsent, type ConsentValue } from "@/lib/consent";
import { ShieldCheck, Check, XCircle } from "lucide-react";

export const Route = createFileRoute("/privacy-tracking")({
  head: () => ({
    meta: [
      { title: "التتبّع والخصوصية — البيّنة | Tracking & Consent" },
      {
        name: "description",
        content:
          "شرح موجز لأنواع التتبّع في منصة البيّنة، ما نجمعه ولماذا، وتبديل موافقة يمكنك تغييره في أي وقت.",
      },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "التتبّع والخصوصية — البيّنة" },
      {
        property: "og:description",
        content: "تحكّم كامل بموافقتك على التتبّع الاختباري.",
      },
    ],
    links: [{ rel: "canonical", href: "/privacy-tracking" }],
  }),
  component: TrackingPage,
});

function TrackingPage() {
  const [consent, setConsentState] = useState<ConsentValue | null>(null);

  useEffect(() => {
    setConsentState(getConsent());
    const onChange = () => setConsentState(getConsent());
    window.addEventListener("ab-consent-change", onChange as EventListener);
    return () =>
      window.removeEventListener(
        "ab-consent-change",
        onChange as EventListener,
      );
  }, []);

  function choose(v: ConsentValue) {
    setConsent(v);
    setConsentState(v);
  }

  return (
    <div dir="rtl" className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-12">
        <Link to="/" className="text-sm text-gold hover:underline">
          ← العودة
        </Link>

        <div className="flex items-center gap-3 mt-6 mb-2">
          <ShieldCheck className="h-8 w-8 text-primary" />
          <h1 className="text-3xl md:text-4xl font-bold text-primary">
            التتبّع والخصوصية
          </h1>
        </div>
        <p className="text-sm text-muted-foreground mb-10 leading-loose">
          نؤمن أنّ ثقتك أهمّ من أيّ رقم. هذه الصفحة توضّح — باختصار وبدون
          مصطلحات — ما نتتبّعه، ولماذا، وكيف تتحكّم به.
        </p>

        {/* Consent toggle */}
        <div
          className={`rounded-2xl border p-5 mb-10 ${
            consent === "granted"
              ? "border-primary/40 bg-primary/5"
              : consent === "denied"
                ? "border-border/60 bg-muted/30"
                : "border-gold/50 bg-gold/5"
          }`}
        >
          <h2 className="text-lg font-bold mb-2">حالتك الآن</h2>
          <p className="text-sm text-muted-foreground mb-4">
            {consent === "granted" && "التتبّع الاختباري مفعّل. شكرًا لثقتك."}
            {consent === "denied" &&
              "التتبّع الاختباري متوقّف. الموقع يعمل بشكل كامل بدونه."}
            {consent === null &&
              "لم تختر بعد. لن نُرسل أيّ حدث حتى توافق صراحةً."}
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => choose("granted")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold ${
                consent === "granted"
                  ? "bg-primary text-primary-foreground"
                  : "border border-border hover:bg-muted"
              }`}
            >
              <Check className="h-4 w-4" /> أوافق على التتبّع الاختباري
            </button>
            <button
              onClick={() => choose("denied")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold ${
                consent === "denied"
                  ? "bg-foreground text-background"
                  : "border border-border hover:bg-muted"
              }`}
            >
              <XCircle className="h-4 w-4" /> أرفض
            </button>
          </div>
        </div>

        {/* Categories */}
        <div className="space-y-6 text-foreground/85 leading-loose">
          <section>
            <h2 className="text-xl font-bold text-primary mb-2">
              ١. ضروري (دائمًا فعّال)
            </h2>
            <p>
              تخزين محلي في متصفّحك فقط لحفظ اللغة، الوضع الليلي، تقدّمك في
              مسار القراءة، وجلسات التأمّل. لا يُرسَل شيءٌ إلى خادمنا، ولا
              يمكن ربطه بهويّتك.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-primary mb-2">
              ٢. أمان النماذج (دائمًا فعّال)
            </h2>
            <p>
              نستخدم Cloudflare Turnstile للتحقّق أنّك إنسان قبل إرسال نماذج
              التواصل والتبرّع. يحمي المنصّة من الروبوتات، ولا يجمع بيانات
              تعريفية.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-primary mb-2">
              ٣. تتبّع اختباري (اختياري — يتطلّب موافقتك)
            </h2>
            <p>
              لقياس أيّ تصميم يساعد الزائرين فعلًا على بدء الرحلة، نُسجّل
              أحداثًا مجهولة الهوية:
            </p>
            <ul className="list-disc ms-6 mt-2 space-y-1">
              <li>
                <b>معرّف عشوائي</b> يُولَّد داخل متصفّحك فقط (لا اسم ولا
                بريد).
              </li>
              <li>
                <b>الأحداث المسجَّلة:</b> مشاهدة الانطباع الأول، تشغيل الفاتحة،
                النقر على «ابدأ الرحلة»، ودخول صفحة المسار.
              </li>
              <li>
                <b>لا نجمع:</b> عنوان IP، بصمة الجهاز، الموقع الجغرافي، أو
                أيّ بيانات تعريفية.
              </li>
            </ul>
            <p className="mt-2">
              يمكنك سحب الموافقة في أيّ لحظة من الزرّ أعلاه، وسيتوقّف الإرسال
              فورًا.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-primary mb-2">
              ٤. لا نستخدم
            </h2>
            <ul className="list-disc ms-6 space-y-1">
              <li>كوكيز إعلانية أو تتبّع عبر المواقع.</li>
              <li>Google Analytics، Facebook Pixel، أو أدوات مشابهة.</li>
              <li>مشاركة أيّ بيانات مع أطرافٍ ثالثة لأغراض تجارية.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-primary mb-2">
              ٥. المرجع الكامل
            </h2>
            <p>
              للتفاصيل القانونية الشاملة (الاحتفاظ، حقوقك، الاتصال) راجع{" "}
              <Link to="/privacy" className="text-gold underline">
                سياسة الخصوصية
              </Link>
              .
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
