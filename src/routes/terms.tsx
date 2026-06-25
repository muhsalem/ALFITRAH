import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Use — Al-Bayyinah | شروط الاستخدام" },
      { name: "description", content: "Terms of use for the Al-Bayyinah platform — a free, non-commercial da'wah project." },
      { property: "og:title", content: "Terms of Use — Al-Bayyinah" },
      { property: "og:url", content: "/terms" },
    ],
    links: [{ rel: "canonical", href: "/terms" }],
  }),
  component: TermsPage,
});

function TermsPage() {
  const isAr =
    typeof window !== "undefined" && new URLSearchParams(window.location.search).get("lang") !== "en";
  return (
    <main className="min-h-screen bg-background text-foreground py-20 px-6" dir={isAr ? "rtl" : "ltr"}>
      <article className={`max-w-3xl mx-auto ${isAr ? "font-arabic" : ""}`}>
        <Link to="/" className="text-sm text-gold hover:underline">← {isAr ? "العودة" : "Back home"}</Link>
        <h1 className="text-4xl font-bold text-primary mt-6 mb-2">
          {isAr ? "شروط الاستخدام" : "Terms of Use"}
        </h1>
        <p className="text-sm text-muted-foreground mb-10" dir="ltr">Last updated: 2026</p>

        <div className="space-y-6 text-foreground/85 leading-loose">
          {isAr ? (
            <>
              <p><strong>١. طبيعة المنصة:</strong> منصّة دعويّة غير ربحيّة. المحتوى صدقةٌ جارية، حُرّ النشر والنقل مع نسبته لمصدره.</p>
              <p><strong>٢. الاستخدام المقبول:</strong> يُمنع استخدام النماذج للإساءة، أو الإعلانات التجارية، أو نشر الكراهية، أو التصيّد. نحتفظ بحقّ حذف أيّ رسالة تُخالف ذلك.</p>
              <p><strong>٣. الأمانة الفكرية:</strong> الآيات القرآنية والأحاديث النبوية مُقتبَسة من مصادرها الأصلية. الترجمات اجتهادٌ بشريٌّ قد يحتوي على نقص.</p>
              <p><strong>٤. هديّة المسلم الجديد:</strong> الهديّة مجانية. التوصيل يخضع لقوانين بلدك (الجمارك، الرقابة، توافر الشحن). لا نتحمّل مسؤولية المصادرة في الدول التي تُجرّم المحتوى الإسلامي.</p>
              <p><strong>٥. لا توجد ضمانات:</strong> المنصة تُقدَّم "كما هي". لا نضمن عدم انقطاع الخدمة، ولا خلوّها من الأخطاء التقنية.</p>
              <p><strong>٦. القاصرون:</strong> إن كنتَ دون ١٨ سنة، يُرجى إخبار وليّك قبل إرسال أيّ بيانات.</p>
              <p><strong>٧. الاختصاص:</strong> أيّ نزاعٍ يُحلّ ودّيًا أوّلًا. وإن تعذّر، يخضع للقوانين المحلية لمقرّ التشغيل.</p>
            </>
          ) : (
            <>
              <p><strong>1. Nature:</strong> Al-Bayyinah is a non-commercial da'wah platform. Its content is a continuing charity (Sadaqah Jāriyah), free to share with attribution.</p>
              <p><strong>2. Acceptable use:</strong> Forms must not be used for abuse, commercial ads, hate speech, or phishing. We reserve the right to remove any message that violates this.</p>
              <p><strong>3. Intellectual integrity:</strong> Qur'an and Hadith citations are taken from their original sources. Translations are human efforts and may be imperfect.</p>
              <p><strong>4. New Muslim gift box:</strong> The gift is free. Delivery is subject to your country's laws (customs, censorship, shipping availability). We are not liable for confiscation in countries that criminalize Islamic content.</p>
              <p><strong>5. No warranty:</strong> The platform is provided “as is.” We do not guarantee uninterrupted service or freedom from technical errors.</p>
              <p><strong>6. Minors:</strong> If you are under 18, please inform your guardian before submitting any data.</p>
              <p><strong>7. Jurisdiction:</strong> Any dispute will be resolved amicably first; otherwise it is subject to the local laws of the operating jurisdiction.</p>
            </>
          )}
        </div>
      </article>
    </main>
  );
}
