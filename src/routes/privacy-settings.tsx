import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { CONSENT_KEY, getConsent, setConsent, clearConsent } from "@/lib/consent";
import { REMINDER_KEY } from "@/lib/reminders";
import { Shield, Download, Trash2, Database, Clock, Check } from "lucide-react";

export const Route = createFileRoute("/privacy-settings")({
  head: () => ({
    meta: [
      { title: "إعدادات الخصوصيّة — تحكّم ببياناتك | الفرقان" },
      {
        name: "description",
        content:
          "اطّلع على ما نجمعه ومدّة الاحتفاظ به، وامسح أثرك على هذا الجهاز، وصدّر بياناتك بصيغة JSON في أيّ وقت.",
      },
      { property: "og:title", content: "إعدادات الخصوصيّة | الفرقان" },
      {
        property: "og:description",
        content: "شفافيّة كاملة في جمع البيانات، مع مسح الأثر وتصدير البيانات عند الطلب.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "إعدادات الخصوصيّة | الفرقان" },
      { name: "twitter:description", content: "امسح أثرك أو صدّر بياناتك في أيّ لحظة." },
    ],
    links: [{ rel: "canonical", href: "/privacy-settings" }],
  }),
  component: PrivacySettingsPage,
});

const COLLECTED = [
  {
    what: "تفضيلات العرض (الوضع الليليّ، حجم الخطّ، وضع عسر القراءة)",
    where: "جهازك فقط (localStorage)",
    keep: "حتى تمسحها بنفسك",
  },
  {
    what: "تقدّمك في المسار والآيات المفضّلة",
    where: "جهازك، ويُزامَن مع حسابك فقط إن سجّلت الدخول",
    keep: "حتى الحذف أو إغلاق الحساب",
  },
  {
    what: "أحداث قياس مجهولة (تجارب A/B)",
    where: "خادمنا — بمعرّف زائر عشوائيّ بلا اسم ولا بريد",
    keep: "١٢ شهرًا ثم تُحذف",
  },
  {
    what: "ما ترسله بنفسك (رسالة تواصل، طلب رفيق، بلاغ خطأ، تبرّع)",
    where: "خادمنا، محميّ ولا يُقرأ إلا من فريق مسؤول",
    keep: "٢٤ شهرًا أو حتى تطلب الحذف",
  },
];

function PrivacySettingsPage() {
  const [consent, setC] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);

  useEffect(() => {
    setC(getConsent());
  }, []);

  function snapshot() {
    const out: Record<string, unknown> = {};
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k) continue;
        const v = localStorage.getItem(k);
        try {
          out[k] = v ? JSON.parse(v) : v;
        } catch {
          out[k] = v;
        }
      }
    } catch {}
    return out;
  }

  function exportData() {
    const blob = new Blob(
      [JSON.stringify({ exportedAt: new Date().toISOString(), device: snapshot() }, null, 2)],
      { type: "application/json;charset=utf-8" },
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bayyinah-my-data-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setDone("تم تنزيل نسخة من بياناتك المحفوظة على هذا الجهاز.");
  }

  function wipe() {
    try {
      localStorage.clear();
      sessionStorage.clear();
    } catch {}
    setC(null);
    setDone("مُسِح كلّ أثرٍ محليّ على هذا الجهاز.");
  }

  return (
    <div dir="rtl" className="min-h-screen bg-background">
      <SiteHeader lang="ar" />
      <main id="main-content" className="pb-20 pt-24">
        <section className="mx-auto max-w-3xl px-5">
          <header className="mb-10 text-center font-arabic">
            <div className="mb-3 inline-flex items-center gap-2 font-display text-xs uppercase tracking-[0.4em] text-gold">
              <Shield className="h-3.5 w-3.5" />
              خصوصيّتك أمانة
            </div>
            <h1 className="text-balance text-3xl font-bold text-primary md:text-4xl">إعدادات الخصوصيّة</h1>
            <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
              لا نبيع بياناتك ولا نشاركها لأغراض إعلانيّة. هنا تعرف ما نجمعه بالضبط، ومدّة الاحتفاظ به، وتتحكّم فيه بنفسك.
            </p>
            <div className="mx-auto mt-5 h-px w-24 bg-gold-gradient" />
          </header>

          <div className="rounded-2xl border border-border bg-card p-5">
            <h2 className="mb-4 flex items-center gap-2 font-arabic font-bold text-foreground">
              <Database className="h-4 w-4 text-gold" /> ما الذي نجمعه؟
            </h2>
            <div className="space-y-3">
              {COLLECTED.map((c) => (
                <div key={c.what} className="rounded-xl border border-border/70 p-3 text-sm">
                  <div className="font-semibold text-foreground">{c.what}</div>
                  <div className="mt-1 text-xs text-muted-foreground">أين يُحفظ: {c.where}</div>
                  <div className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" /> مدّة الاحتفاظ: {c.keep}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-border bg-card p-5">
            <h2 className="mb-3 font-arabic font-bold text-foreground">موافقة القياس المجهول</h2>
            <p className="text-xs text-muted-foreground">
              الحالة الحاليّة:{" "}
              <span className="font-semibold text-foreground">
                {consent === "granted" ? "موافق" : consent === "denied" ? "مرفوض" : "لم تُحدَّد بعد"}
              </span>
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                onClick={() => {
                  setConsent("granted");
                  setC("granted");
                  setDone("تمّ تفعيل القياس المجهول.");
                }}
                className="rounded-full border border-border px-4 py-2 text-xs font-semibold hover:bg-secondary"
              >
                أوافق
              </button>
              <button
                onClick={() => {
                  setConsent("denied");
                  setC("denied");
                  setDone("أُوقف القياس المجهول.");
                }}
                className="rounded-full border border-border px-4 py-2 text-xs font-semibold hover:bg-secondary"
              >
                أرفض
              </button>
              <button
                onClick={() => {
                  clearConsent();
                  setC(null);
                  setDone("أُعيدت الموافقة إلى الحالة غير المحدّدة.");
                }}
                className="rounded-full border border-border px-4 py-2 text-xs text-muted-foreground hover:bg-secondary"
              >
                إعادة السؤال
              </button>
            </div>
            <p className="mt-3 text-[11px] text-muted-foreground" dir="ltr">
              keys: {CONSENT_KEY} · {REMINDER_KEY}
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <button
              onClick={exportData}
              className="flex items-center justify-center gap-2 rounded-2xl border border-border bg-card px-4 py-4 text-sm font-semibold text-foreground transition hover:border-gold/60"
            >
              <Download className="h-4 w-4 text-gold" /> تصدير بياناتي (JSON)
            </button>
            <button
              onClick={wipe}
              className="flex items-center justify-center gap-2 rounded-2xl border border-destructive/40 bg-card px-4 py-4 text-sm font-semibold text-destructive transition hover:bg-destructive/10"
            >
              <Trash2 className="h-4 w-4" /> مسح أثري من هذا الجهاز
            </button>
          </div>

          {done && (
            <p className="mt-4 flex items-center justify-center gap-2 text-sm text-gold">
              <Check className="h-4 w-4" /> {done}
            </p>
          )}

          <p className="mt-8 text-center text-xs text-muted-foreground">
            لحذف بيانات أرسلتها إلى خادمنا (رسالة، طلب رفيق، بلاغ، تبرّع) راسلنا عبر{" "}
            <Link to="/contact" className="text-gold underline decoration-dotted">
              صفحة التواصل
            </Link>{" "}
            وسنحذفها خلال ٣٠ يومًا. راجع أيضًا{" "}
            <Link to="/privacy" className="text-gold underline decoration-dotted">
              سياسة الخصوصيّة
            </Link>
            .
          </p>
        </section>
      </main>
    </div>
  );
}
