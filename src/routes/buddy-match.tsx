import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { SiteHeader } from "@/components/site/SiteHeader";
import { submitBuddyRequest } from "@/lib/buddy.functions";
import { UserPlus, Check } from "lucide-react";

export const Route = createFileRoute("/buddy-match")({
  head: () => ({
    meta: [
      { title: "مرشد للمسلم الجديد — Convert Buddy | الفرقان" },
      { name: "description", content: "احصل على مرشدٍ مسلمٍ يمشي معك أوّل الطريق: أسئلة، صلاة، قرآن، وحضورٌ هادئ. سرّيّ ومجّانيّ." },
      { property: "og:title", content: "مرشد للمسلم الجديد | الفرقان" },
      { property: "og:description", content: "لن تسير وحدك — لك مرشدٌ يمشي معك." },
      { property: "og:url", content: "/buddy-match" },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "canonical", href: "/buddy-match" },
      { rel: "alternate", hreflang: "ar", href: "/buddy-match" },
      { rel: "alternate", hreflang: "en", href: "/en/buddy-match" },
    ],
  }),
  component: BuddyMatchPage,
});

function BuddyMatchPage() {
  const submit = useServerFn(submitBuddyRequest);
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [ref, setRef] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setStatus("loading");
    try {
      const res = await submit({
        data: {
          name: String(fd.get("name") ?? ""),
          email: String(fd.get("email") ?? ""),
          lang: String(fd.get("lang") ?? "ar"),
          country: String(fd.get("country") ?? ""),
          gender: (String(fd.get("gender") ?? "") || undefined) as any,
          age_range: (String(fd.get("age_range") ?? "") || undefined) as any,
          timezone: String(fd.get("timezone") ?? ""),
          notes: String(fd.get("notes") ?? ""),
          website: String(fd.get("website") ?? ""),
        },
      });
      setRef(res.reference_number);
      setStatus("ok");
      form.reset();
    } catch (err) {
      console.error(err);
      setStatus("err");
    }
  }

  return (
    <div dir="rtl" className="min-h-screen bg-background">
      <SiteHeader lang="ar" />
      <main className="pt-28 pb-24 px-6">
        <section className="max-w-2xl mx-auto text-center mb-12">
          <div className="text-[10px] tracking-[0.4em] text-gold font-display uppercase mb-4">
            CONVERT BUDDY MATCH
          </div>
          <h1 className="font-arabic text-4xl md:text-6xl font-bold text-primary mb-4 text-balance leading-tight">
            لن تسير وحدك
          </h1>
          <p className="font-arabic text-lg text-foreground/75 leading-loose">
            نُطابقك مع مرشدٍ مسلمٍ من نفس لغتك ومنطقتك — يجيب عن أسئلتك، ويعلّمك أوّل الصلاة، ويمشي معك بلا حكمٍ ولا ضغط.
          </p>
          <div className="mx-auto mt-8 h-px w-24 bg-gold-gradient" />
        </section>

        {status === "ok" && ref ? (
          <section className="max-w-xl mx-auto rounded-3xl border border-emerald/40 bg-emerald/5 p-8 text-center">
            <div className="mx-auto w-14 h-14 rounded-full bg-emerald/15 text-emerald flex items-center justify-center mb-4">
              <Check className="w-6 h-6" />
            </div>
            <h2 className="font-arabic text-2xl font-bold text-primary mb-2">وصلنا طلبك 🌿</h2>
            <p className="font-arabic text-foreground/75 mb-4">
              سنتواصل معك خلال ٤٨ ساعة بإذن الله. رقم طلبك:
            </p>
            <div className="inline-block font-mono text-lg font-bold text-gold bg-background/80 px-4 py-2 rounded-xl border border-gold/30">
              {ref}
            </div>
          </section>
        ) : (
          <form
            onSubmit={onSubmit}
            className="max-w-xl mx-auto space-y-4 bg-card border border-border/60 rounded-2xl p-6 md:p-8 shadow-elegant"
          >
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

            <div>
              <label className="block text-sm font-semibold text-foreground/80 mb-2 font-arabic">الاسم أو الكنية</label>
              <input required name="name" maxLength={120} className="w-full rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/60" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground/80 mb-2 font-arabic">البريد الإلكتروني (اختياري)</label>
              <input type="email" name="email" maxLength={255} dir="ltr" className="w-full rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/60" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-foreground/80 mb-2 font-arabic">اللغة المفضّلة</label>
                <select name="lang" defaultValue="ar" className="w-full rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/60">
                  <option value="ar">العربيّة</option>
                  <option value="en">English</option>
                  <option value="fr">Français</option>
                  <option value="es">Español</option>
                  <option value="de">Deutsch</option>
                  <option value="ru">Русский</option>
                  <option value="zh">中文</option>
                  <option value="hi">हिन्दी</option>
                  <option value="ja">日本語</option>
                  <option value="pt">Português</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground/80 mb-2 font-arabic">البلد</label>
                <input name="country" maxLength={80} className="w-full rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/60" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-foreground/80 mb-2 font-arabic">الجنس</label>
                <select name="gender" defaultValue="" className="w-full rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/60">
                  <option value="">اختر</option>
                  <option value="male">ذكر</option>
                  <option value="female">أنثى</option>
                  <option value="prefer_not">أفضّل عدم القول</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground/80 mb-2 font-arabic">الفئة العمريّة</label>
                <select name="age_range" defaultValue="" className="w-full rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/60">
                  <option value="">اختر</option>
                  <option value="under_18">أقلّ من 18</option>
                  <option value="18_25">18 – 25</option>
                  <option value="26_35">26 – 35</option>
                  <option value="36_50">36 – 50</option>
                  <option value="50_plus">50+</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground/80 mb-2 font-arabic">المنطقة الزمنيّة (اختياري)</label>
              <input name="timezone" maxLength={80} placeholder="مثل: GMT+3" className="w-full rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/60" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground/80 mb-2 font-arabic">ما الذي تحتاج مساعدة فيه؟ (اختياري)</label>
              <textarea name="notes" rows={4} maxLength={1000} className="w-full rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/60 resize-none" />
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full px-6 py-3.5 rounded-full bg-gold-gradient text-primary font-semibold hover:shadow-glow transition disabled:opacity-60 inline-flex items-center justify-center gap-2"
            >
              <UserPlus className="w-4 h-4" />
              {status === "loading" ? "جارٍ الإرسال…" : "اطلب مرشدًا"}
            </button>

            {status === "err" && (
              <p className="text-destructive text-sm text-center font-semibold font-arabic">
                تعذّر الإرسال. حاول مرّة أخرى.
              </p>
            )}

            <p className="text-xs text-foreground/50 text-center font-arabic">
              نحترم خصوصيّتك. لا نبيع بياناتك ولا نشاركها.
            </p>
          </form>
        )}
      </main>
    </div>
  );
}
