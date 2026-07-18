import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { SiteHeader } from "@/components/site/SiteHeader";
import { submitDonation } from "@/lib/donation.functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export const Route = createFileRoute("/donate")({
  head: () => ({
    meta: [
      { title: "تبرّع وقف وصدقة جارية — البيّنة | Donate Waqf & Sadaqah Jariyah" },
      { name: "description", content: "ساهم في دعم الدعوة إلى الإسلام عبر وقف دائم أو صدقة جارية. إيصال فوري وتأكيد بالبريد الإلكتروني." },
      { property: "og:title", content: "تبرّع — وقف وصدقة جارية | البيّنة" },
      { property: "og:description", content: "وقف دائم وصدقة جارية لدعم دعوة الإسلام حول العالم. إيصال فوريّ." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/donate" },
      { property: "og:locale", content: "ar_AR" },
      { property: "og:image", content: "/og-image-ar.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "البيّنة — تبرّع وقف وصدقة جارية" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "تبرّع — وقف وصدقة جارية | البيّنة" },
      { name: "twitter:description", content: "وقف دائم وصدقة جارية لدعم دعوة الإسلام. إيصال فوريّ." },
      { name: "twitter:image", content: "/og-image-ar.jpg" },
    ],
    links: [{ rel: "canonical", href: "/donate" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "DonateAction",
          name: "تبرّع لمنصّة البيّنة",
          recipient: { "@type": "Organization", name: "Al-Bayyinah — البيّنة" },
          inLanguage: "ar",
        }),
      },
    ],
  }),
  component: DonatePage,
});

type DonationType = "waqf" | "sadaqah_jariyah";
type Currency = "USD" | "EUR" | "SAR" | "EGP" | "GBP" | "AED";
type PayMethod = "card" | "paypal" | "bank_transfer" | "apple_pay" | "google_pay" | "crypto";

const PAY_METHODS: { id: PayMethod; ar: string; en: string; icon: string }[] = [
  { id: "card", ar: "بطاقة ائتمان/خصم", en: "Card", icon: "💳" },
  { id: "paypal", ar: "باي بال", en: "PayPal", icon: "🅿️" },
  { id: "apple_pay", ar: "Apple Pay", en: "Apple Pay", icon: "" },
  { id: "google_pay", ar: "Google Pay", en: "Google Pay", icon: "G" },
  { id: "bank_transfer", ar: "تحويل بنكي", en: "Bank Transfer", icon: "🏦" },
  { id: "crypto", ar: "عملات رقمية", en: "Crypto", icon: "₿" },
];

function DonatePage() {
  const submit = useServerFn(submitDonation);
  const [type, setType] = useState<DonationType>("sadaqah_jariyah");
  const [amount, setAmount] = useState<number>(50);
  const [currency, setCurrency] = useState<Currency>("USD");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [purpose, setPurpose] = useState("");
  const [payMethod, setPayMethod] = useState<PayMethod>("card");
  const [website, setWebsite] = useState("");
  const [loading, setLoading] = useState(false);
  const [receipt, setReceipt] = useState<{ number: string; amount: number; currency: string; type: DonationType; name: string } | null>(null);

  const presets = [10, 25, 50, 100, 500, 1000];

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || amount <= 0) {
      toast.error("الرجاء إدخال الاسم ومبلغ صحيح");
      return;
    }
    setLoading(true);
    try {
      const res = await submit({
        data: { name, email, amount, currency, donation_type: type, purpose, payment_method: payMethod, lang: "ar", website },
      });
      setReceipt({ number: res.receipt_number, amount, currency, type, name });
      toast.success("تم تسجيل تبرّعك — جزاك الله خيرًا");
      if (email) toast.message("تم إرسال إيصالك إلى بريدك (سيصلك خلال دقائق)");
    } catch (err) {
      console.error(err);
      toast.error("حدث خطأ، حاول مرة أخرى");
    } finally {
      setLoading(false);
    }
  }

  if (receipt) {
    return (
      <main className="min-h-screen bg-background text-foreground">
        <SiteHeader lang="ar" />
        <section className="max-w-2xl mx-auto px-6 pt-32 pb-24">
          <div className="rounded-3xl border border-gold/40 bg-card p-10 text-center shadow-elegant">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gold-gradient mb-6">
              <svg viewBox="0 0 24 24" className="w-10 h-10 text-white" fill="none" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>
            </div>
            <h1 className="font-arabic text-3xl md:text-4xl font-bold text-primary mb-3">تقبّل الله منك</h1>
            <p className="text-muted-foreground mb-8" dir="ltr">May Allah accept your charity.</p>

            <div className="text-start bg-background/50 border border-border rounded-2xl p-6 space-y-3 font-arabic">
              <Row k="رقم الإيصال" v={receipt.number} mono />
              <Row k="المتبرّع" v={receipt.name} />
              <Row k="النوع" v={receipt.type === "waqf" ? "وقف دائم" : "صدقة جارية"} />
              <Row k="المبلغ" v={`${receipt.amount.toFixed(2)} ${receipt.currency}`} />
              <Row k="الحالة" v="بانتظار إتمام الدفع" />
            </div>

            <p className="mt-6 text-sm text-muted-foreground font-arabic leading-loose">
              احتفظ برقم الإيصال. ستصلك رسالة بريدية بتفاصيل الدفع خلال دقائق إن أدخلت بريدك.
              <br />
              <span className="text-xs" dir="ltr">Save your receipt number. A payment-confirmation email will follow shortly.</span>
            </p>

            <div className="mt-8 flex flex-wrap gap-3 justify-center">
              <Button onClick={() => window.print()} variant="outline">طباعة الإيصال</Button>
              <Button onClick={() => setReceipt(null)} className="bg-gold-gradient text-white">تبرّع جديد</Button>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader lang="ar" />

      <section className="max-w-4xl mx-auto px-6 pt-28 pb-16 text-center">
        <div className="inline-block text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">SADAQAH JARIYAH · WAQF</div>
        <h1 className="font-arabic text-4xl md:text-6xl font-bold text-primary mb-4 leading-tight">
          صدقةٌ <span className="bg-gold-gradient bg-clip-text text-transparent">جاريةٌ</span> لا تنقطع
        </h1>
        <p className="font-arabic text-lg text-foreground/80 max-w-2xl mx-auto leading-loose">
          ساهم في إيصال نور الإسلام لغير المسلمين حول العالم. كلّ من اهتدى بسببك، لك مثل أجره.
        </p>
        <p className="text-sm text-muted-foreground mt-3" dir="ltr">
          "When a person dies, his deeds end except three: a continuous charity…" — Muslim 1631
        </p>
      </section>

      {/* Explanation: Waqf vs Sadaqah Jariyah */}
      <section className="max-w-4xl mx-auto px-6 pb-12">
        <div className="grid md:grid-cols-2 gap-5">
          <article className="rounded-3xl border border-gold/30 bg-card p-7">
            <div className="text-xs tracking-[0.3em] text-gold font-display uppercase mb-2">SADAQAH JARIYAH</div>
            <h2 className="font-arabic text-2xl font-bold text-primary mb-3">الصدقة الجارية</h2>
            <p className="font-arabic text-foreground/80 leading-loose text-sm">
              عطاءٌ لا ينقطع ثوابه ما دام أثره باقيًا: مصحفٌ يُقرأ، علمٌ يُنشر، دعوةٌ توصِل قلبًا إلى ربّه.
              كلّ إنسان يهتدي بسبب تبرّعك يجري لك أجرُه — حتى بعد رحيلك.
            </p>
            <div className="mt-4 text-xs text-muted-foreground" dir="ltr">"…a continuous charity, knowledge benefited from, or a righteous child…" — Muslim 1631</div>
          </article>
          <article className="rounded-3xl border border-gold/30 bg-card p-7">
            <div className="text-xs tracking-[0.3em] text-gold font-display uppercase mb-2">PERMANENT WAQF</div>
            <h2 className="font-arabic text-2xl font-bold text-primary mb-3">الوقف الدائم</h2>
            <p className="font-arabic text-foreground/80 leading-loose text-sm">
              أصلٌ محبوسٌ لا يُباع ولا يُوهب، تُصرف ثمرتُه في الدعوة: خوادم، ترجمات، هدايا للمسلمين الجدد،
              ومحتوى شرعيّ موثّق. يعمل ما بقيت المنصّة — سنينَ بعد سنين.
            </p>
            <div className="mt-4 text-xs text-muted-foreground font-arabic">التفاصيل الكاملة في <a href="/waqf" className="text-gold underline">صفحة الوقف</a>.</div>
          </article>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 pb-24">

        <form onSubmit={onSubmit} className="bg-card border border-border/60 rounded-3xl p-8 md:p-10 space-y-7 shadow-elegant">
          {/* Type */}
          <div>
            <Label className="font-arabic text-base mb-3 block">نوع التبرّع</Label>
            <div className="grid grid-cols-2 gap-3">
              <TypeCard active={type === "sadaqah_jariyah"} onClick={() => setType("sadaqah_jariyah")} ar="صدقة جارية" en="Sadaqah Jariyah" desc="أجرٌ يجري عليك بعد الموت" />
              <TypeCard active={type === "waqf"} onClick={() => setType("waqf")} ar="وقف دائم" en="Permanent Waqf" desc="أصلٌ محبوس، ثمرتُه دعوة" />
            </div>
          </div>

          {/* Amount */}
          <div>
            <Label className="font-arabic text-base mb-3 block">المبلغ</Label>
            <div className="flex flex-wrap gap-2 mb-3">
              {presets.map((p) => (
                <button type="button" key={p} onClick={() => setAmount(p)}
                  className={`px-4 py-2 rounded-full border text-sm transition ${amount === p ? "bg-gold-gradient text-white border-transparent" : "border-border hover:border-gold/60"}`}>
                  {p}
                </button>
              ))}
            </div>
            <div className="flex gap-3">
              <Input type="number" min={1} step="any" value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="text-lg font-semibold" />
              <select value={currency} onChange={(e) => setCurrency(e.target.value as Currency)}
                className="bg-background border border-border rounded-md px-3 text-sm">
                {(["USD","EUR","SAR","EGP","GBP","AED"] as const).map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          {/* Donor */}
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name" className="font-arabic mb-2 block">الاسم</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required placeholder="اسمك الكريم" />
            </div>
            <div>
              <Label htmlFor="email" className="font-arabic mb-2 block">البريد الإلكتروني <span className="text-xs text-muted-foreground">(لإرسال الإيصال)</span></Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" dir="ltr" />
            </div>
          </div>

          <div>
            <Label htmlFor="purpose" className="font-arabic mb-2 block">نية التبرّع <span className="text-xs text-muted-foreground">(اختياري)</span></Label>
            <Textarea id="purpose" value={purpose} onChange={(e) => setPurpose(e.target.value)} rows={3} placeholder="مثال: عن روح والدي رحمه الله" />
          </div>

          {/* Payment method */}
          <div>
            <Label className="font-arabic text-base mb-3 block">طريقة الدفع</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {PAY_METHODS.map((m) => (
                <button
                  type="button"
                  key={m.id}
                  onClick={() => setPayMethod(m.id)}
                  className={`flex items-center gap-2 px-3 py-3 rounded-xl border-2 text-sm transition ${payMethod === m.id ? "border-gold bg-gold/10 text-primary" : "border-border hover:border-gold/50"}`}
                >
                  <span className="text-lg">{m.icon}</span>
                  <span className="font-arabic font-semibold">{m.ar}</span>
                </button>
              ))}
            </div>
            <p className="text-[11px] text-muted-foreground mt-2 font-arabic">
              كلّ طرق الدفع تصدر إيصالًا فوريًّا. للتحويل البنكيّ والعملات الرقميّة تصلك التفاصيل عبر البريد.
            </p>
          </div>

          {/* honeypot */}
          <input type="text" value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off"
            className="hidden" aria-hidden="true" />


          <Button type="submit" disabled={loading}
            className="w-full bg-gold-gradient text-white font-semibold text-lg py-6 rounded-xl hover:shadow-glow">
            {loading ? "جاري التسجيل…" : `تبرّع بـ ${amount} ${currency}`}
          </Button>

          <p className="text-xs text-center text-muted-foreground font-arabic leading-loose">
            ⚠️ بوابة الدفع قيد التهيئة. سيتم تسجيل تبرّعك وإرسال تفاصيل الدفع إلى بريدك. كلّ تبرّع موثّق برقم إيصال فريد.
          </p>
        </form>

        <div className="mt-10 grid md:grid-cols-3 gap-4 text-center">
          {[
            { ar: "شفافية كاملة", en: "Full Transparency" },
            { ar: "إيصال موثّق", en: "Verified Receipt" },
            { ar: "تأكيد بالبريد", en: "Email Confirmation" },
          ].map((b) => (
            <div key={b.en} className="p-5 rounded-2xl border border-border/60 bg-card">
              <div className="font-arabic text-lg font-semibold text-primary">{b.ar}</div>
              <div className="text-xs text-muted-foreground mt-1" dir="ltr">{b.en}</div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

function TypeCard({ active, onClick, ar, en, desc }: { active: boolean; onClick: () => void; ar: string; en: string; desc: string }) {
  return (
    <button type="button" onClick={onClick}
      className={`text-start p-5 rounded-2xl border-2 transition-all ${active ? "border-gold bg-gold/5 shadow-glow" : "border-border hover:border-gold/40"}`}>
      <div className="font-arabic text-xl font-bold text-primary">{ar}</div>
      <div className="text-xs text-muted-foreground mt-1" dir="ltr">{en}</div>
      <div className="font-arabic text-sm text-foreground/70 mt-2">{desc}</div>
    </button>
  );
}

function Row({ k, v, mono }: { k: string; v: string; mono?: boolean }) {
  return (
    <div className="flex justify-between items-center gap-4 border-b border-border/50 pb-2 last:border-0">
      <span className="text-sm text-muted-foreground">{k}</span>
      <span className={`font-semibold ${mono ? "font-mono text-sm" : ""}`} dir={mono ? "ltr" : undefined}>{v}</span>
    </div>
  );
}
