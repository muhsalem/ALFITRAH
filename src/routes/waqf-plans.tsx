import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { SiteHeader } from "@/components/site/SiteHeader";
import { FundraisingPaused } from "@/components/site/FundraisingPaused";
import { FUNDRAISING_PAUSED, pausedHead } from "@/lib/fundraising";
import { submitDonation } from "@/lib/donation.functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { CalendarClock, Repeat, Coins, Infinity as InfinityIcon, CheckCircle2, Landmark } from "lucide-react";

export const Route = createFileRoute("/waqf-plans")({
  head: () => FUNDRAISING_PAUSED ? pausedHead("/waqf-plans") : ({
    meta: [
      { title: "مخطّط دفع الوقف — تبرّع شهريّ أو بالتقسيط | الفطرة" },
      {
        name: "description",
        content:
          "اختر خطّة دفع لوقفك أو صدقتك الجارية: دفعة واحدة، اشتراك شهريّ متجدّد، أو تقسيط على عدّة أشهر — مع جدول دفعات واضح وإيصال فوريّ.",
      },
      { property: "og:title", content: "مخطّط دفع الوقف — شهريّ أو بالتقسيط | الفطرة" },
      {
        property: "og:description",
        content: "خطط دفع مرنة للوقف والصدقة الجارية: دفعة واحدة، شهريّ متجدّد، أو تقسيط بجدول واضح.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/waqf-plans" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "مخطّط دفع الوقف | الفطرة" },
      { name: "twitter:description", content: "دفعة واحدة، شهريّ متجدّد، أو تقسيط — اختر ما يناسبك." },
    ],
    links: [{ rel: "canonical", href: "/waqf-plans" }],
  }),
  component: WaqfPlansPage,
});

type Cadence = "one_time" | "monthly" | "installments";
type Currency = "USD" | "EUR" | "SAR" | "EGP" | "GBP" | "AED";
type DonationType = "waqf" | "sadaqah_jariyah";

const CURRENCIES: { id: Currency; label: string; symbol: string }[] = [
  { id: "USD", label: "دولار أمريكيّ", symbol: "$" },
  { id: "EUR", label: "يورو", symbol: "€" },
  { id: "GBP", label: "جنيه إسترلينيّ", symbol: "£" },
  { id: "SAR", label: "ريال سعوديّ", symbol: "ر.س" },
  { id: "AED", label: "درهم إماراتيّ", symbol: "د.إ" },
  { id: "EGP", label: "جنيه مصريّ", symbol: "ج.م" },
];

const CADENCES: { id: Cadence; title: string; desc: string; icon: typeof Repeat }[] = [
  {
    id: "one_time",
    title: "دفعة واحدة",
    desc: "مبلغ يُدفع مرّة واحدة ويدخل في أصل الوقف مباشرة.",
    icon: Coins,
  },
  {
    id: "monthly",
    title: "اشتراك شهريّ متجدّد",
    desc: "مبلغ ثابت كلّ شهر يستمرّ حتّى تطلب الإيقاف — الأثبت أثرًا للوقف.",
    icon: Repeat,
  },
  {
    id: "installments",
    title: "تقسيط على أشهر",
    desc: "تعهّد بمبلغ كبير وتُقسّطه على عدد أشهر تختاره، بجدول دفعات واضح.",
    icon: CalendarClock,
  },
];

const MONTHS = [3, 6, 9, 12, 24];
const PRESETS = [50, 100, 250, 1000];

function fmt(n: number, symbol: string) {
  const v = Math.round(n * 100) / 100;
  return `${v.toLocaleString("en-US", { maximumFractionDigits: 2 })} ${symbol}`;
}

function WaqfPlansPage() {
  return FUNDRAISING_PAUSED ? <FundraisingPaused /> : <OpenWaqfPlansPage />;
}

function OpenWaqfPlansPage() {
  const donate = useServerFn(submitDonation);

  const [cadence, setCadence] = useState<Cadence>("monthly");
  const [type, setType] = useState<DonationType>("waqf");
  const [currency, setCurrency] = useState<Currency>("USD");
  const [total, setTotal] = useState<number>(250);
  const [months, setMonths] = useState<number>(6);
  const [startDay, setStartDay] = useState<number>(1);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [busy, setBusy] = useState(false);
  const [receipt, setReceipt] = useState<string | null>(null);

  const symbol = CURRENCIES.find((c) => c.id === currency)?.symbol ?? "$";

  const perPayment = useMemo(() => {
    if (cadence === "installments" && months > 0) return total / months;
    return total;
  }, [cadence, months, total]);

  const schedule = useMemo(() => {
    if (cadence !== "installments") return [];
    const now = new Date();
    return Array.from({ length: months }, (_, i) => {
      const d = new Date(now.getFullYear(), now.getMonth() + i, Math.min(startDay, 28));
      return {
        n: i + 1,
        date: d.toLocaleDateString("ar-EG", { year: "numeric", month: "long", day: "numeric" }),
        amount: perPayment,
      };
    });
  }, [cadence, months, startDay, perPayment]);

  const planSummary = useMemo(() => {
    if (cadence === "one_time") return `دفعة واحدة: ${fmt(total, symbol)}`;
    if (cadence === "monthly") return `اشتراك شهريّ متجدّد: ${fmt(total, symbol)} / شهر`;
    return `تقسيط: ${fmt(perPayment, symbol)} × ${months} شهرًا (الإجمالي ${fmt(total, symbol)}) — يبدأ يوم ${Math.min(startDay, 28)} من كلّ شهر`;
  }, [cadence, total, perPayment, months, startDay, symbol]);

  const yearlyImpact = cadence === "monthly" ? total * 12 : total;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    if (name.trim().length < 2) return toast.error("أدخل اسمك الكريم");
    if (!(total > 0)) return toast.error("أدخل مبلغًا صحيحًا");
    setBusy(true);
    try {
      const amount = cadence === "installments" ? perPayment : total;
      const res = await donate({
        data: {
          name: name.trim(),
          email: email.trim(),
          phone: "",
          notify_channel: "none" as const,
          notify_stages: ["pending", "confirmed", "allocated", "impact_reported"] as const as unknown as (
            | "pending"
            | "confirmed"
            | "allocated"
            | "impact_reported"
          )[],
          whatsapp_opt_in: false,
          amount: Math.round(amount * 100) / 100,
          currency,
          donation_type: type,
          purpose: [`[خطّة دفع] ${planSummary}`, note.trim()].filter(Boolean).join(" — ").slice(0, 500),
          lang: "ar" as const,
          payment_method: "card" as const,
          website,
        },
      });
      if (res?.receipt_number && res.receipt_number !== "BOT") {
        setReceipt(res.receipt_number);
        toast.success("سُجِّلت خطّتك — سنتواصل معك لتفعيل الدفعات");
      } else {
        toast.success("تمّ الاستلام");
      }
    } catch (err) {
      console.error(err);
      toast.error("تعذّر تسجيل الخطّة، حاول مرّة أخرى");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div dir="rtl" className="min-h-screen bg-background">
      <SiteHeader lang="ar" />
      <main className="pt-28 pb-24 px-6 font-arabic">
        <section className="max-w-3xl mx-auto text-center mb-14">
          <div className="text-[10px] tracking-[0.4em] text-gold font-display uppercase mb-4">WAQF PAYMENT PLANS</div>
          <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gold-gradient flex items-center justify-center">
            <Landmark className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-5 leading-tight">مخطّط دفع الوقف والصدقة الجارية</h1>
          <p className="text-lg text-foreground/80 leading-loose">
            اختر ما يناسب قدرتك: دفعة واحدة، أو اشتراك شهريّ متجدّد، أو تقسيط مبلغ كبير على عدّة أشهر بجدول دفعات واضح.
          </p>
          <div className="mx-auto mt-8 h-px w-32 bg-gold-gradient" />
        </section>

        <form onSubmit={submit} className="max-w-4xl mx-auto space-y-10">
          {/* Cadence */}
          <section>
            <h2 className="text-xl font-bold text-primary mb-4">١. نوع الخطّة</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {CADENCES.map(({ id, title, desc, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setCadence(id)}
                  aria-pressed={cadence === id}
                  className={`text-right rounded-2xl border p-5 transition-all ${
                    cadence === id
                      ? "border-gold bg-gold/10 shadow-elegant"
                      : "border-border/60 bg-card hover:border-gold/60"
                  }`}
                >
                  <Icon className="w-6 h-6 text-gold mb-3" />
                  <div className="font-bold text-primary mb-1">{title}</div>
                  <p className="text-xs text-foreground/70 leading-relaxed">{desc}</p>
                </button>
              ))}
            </div>
          </section>

          {/* Type + amount */}
          <section className="rounded-2xl border border-border/60 bg-card p-6 space-y-6">
            <h2 className="text-xl font-bold text-primary">٢. الوجهة والمبلغ</h2>

            <div className="flex flex-wrap gap-3">
              {([
                { id: "waqf" as const, label: "وقف دائم" },
                { id: "sadaqah_jariyah" as const, label: "صدقة جارية" },
              ]).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setType(t.id)}
                  aria-pressed={type === t.id}
                  className={`px-5 py-2 rounded-full text-sm font-semibold border transition ${
                    type === t.id ? "border-gold bg-gold/15 text-gold" : "border-border/60 hover:border-gold/60"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label className="mb-2 block">
                  {cadence === "monthly" ? "المبلغ الشهريّ" : cadence === "installments" ? "إجمالي التعهّد" : "المبلغ"}
                </Label>
                <Input
                  type="number"
                  min={1}
                  step="1"
                  value={total}
                  onChange={(e) => setTotal(Number(e.target.value))}
                  className="text-lg"
                />
                <div className="flex flex-wrap gap-2 mt-3">
                  {PRESETS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setTotal(p)}
                      className={`px-3 py-1.5 rounded-full text-xs border transition ${
                        total === p ? "border-gold text-gold bg-gold/10" : "border-border/60 hover:border-gold/60"
                      }`}
                    >
                      {p} {symbol}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <Label className="mb-2 block">العملة</Label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as Currency)}
                  className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                >
                  {CURRENCIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label} ({c.symbol})
                    </option>
                  ))}
                </select>

                {cadence === "installments" && (
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div>
                      <Label className="mb-2 block text-xs">عدد الأشهر</Label>
                      <select
                        value={months}
                        onChange={(e) => setMonths(Number(e.target.value))}
                        className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                      >
                        {MONTHS.map((m) => (
                          <option key={m} value={m}>
                            {m} أشهر
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <Label className="mb-2 block text-xs">يوم الاستحقاق</Label>
                      <Input
                        type="number"
                        min={1}
                        max={28}
                        value={startDay}
                        onChange={(e) => setStartDay(Number(e.target.value))}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-gold/40 bg-gold/5 p-4 text-sm leading-loose">
              <div className="font-semibold text-primary mb-1">ملخّص الخطّة</div>
              <div className="text-foreground/85">{planSummary}</div>
              <div className="text-xs text-muted-foreground mt-2 flex items-center gap-2">
                <InfinityIcon className="w-3.5 h-3.5 text-gold" />
                أثر سنويّ تقديريّ: {fmt(yearlyImpact, symbol)}
              </div>
            </div>
          </section>

          {/* Schedule */}
          {cadence === "installments" && schedule.length > 0 && (
            <section className="rounded-2xl border border-border/60 bg-card p-6">
              <h2 className="text-xl font-bold text-primary mb-4">٣. جدول الدفعات</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {schedule.map((s) => (
                  <div
                    key={s.n}
                    className="rounded-xl border border-border/60 p-4 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-xs text-muted-foreground">الدفعة {s.n}</div>
                      <div className="text-sm text-foreground/85">{s.date}</div>
                    </div>
                    <div className="text-sm font-bold text-gold whitespace-nowrap">{fmt(s.amount, symbol)}</div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Donor */}
          <section className="rounded-2xl border border-border/60 bg-card p-6 space-y-4">
            <h2 className="text-xl font-bold text-primary">{cadence === "installments" ? "٤" : "٣"}. بياناتك</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label className="mb-2 block">الاسم</Label>
                <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="اسمك الكريم" required />
              </div>
              <div>
                <Label className="mb-2 block">البريد الإلكترونيّ (اختياريّ)</Label>
                <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
              </div>
            </div>
            <div>
              <Label className="mb-2 block">ملاحظة أو تخصيص (اختياريّ)</Label>
              <Textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={3}
                placeholder="مثال: وقف باسم والديّ رحمهما الله / تخصيص للترجمة"
              />
            </div>
            {/* honeypot */}
            <input
              type="text"
              name="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <Button type="submit" disabled={busy} className="w-full h-12 bg-gold-gradient text-white font-bold rounded-full">
              {busy ? "جارٍ التسجيل…" : "سجّل خطّة الدفع"}
            </Button>
            <p className="text-xs text-muted-foreground leading-relaxed">
              تسجيل الخطّة تعهّد مبدئيّ غير مُلزِم ولا يُخصم أيّ مبلغ الآن. سنراسلك برابط الدفع الآمن لتفعيل الدفعة الأولى،
              ويمكنك تعديل الخطّة أو إيقافها في أيّ وقت.
            </p>
          </section>

          {receipt && (
            <section className="max-w-2xl mx-auto rounded-2xl border border-gold/50 bg-gold/5 p-6 text-center">
              <CheckCircle2 className="w-8 h-8 text-gold mx-auto mb-3" />
              <div className="text-primary font-bold mb-2">سُجِّلت خطّتك بنجاح</div>
              <div className="text-sm text-foreground/80 mb-4">
                رقم الإيصال: <span className="font-mono text-gold">{receipt}</span>
              </div>
              <div className="flex flex-wrap gap-3 justify-center">
                <Link
                  to="/donation-status"
                  className="px-6 py-2.5 rounded-full border-2 border-gold/60 text-gold hover:bg-gold/10 text-sm font-semibold transition"
                >
                  تتبّع حالة التبرّع
                </Link>
                <Link
                  to="/transparency"
                  className="px-6 py-2.5 rounded-full border border-border/60 hover:border-gold/60 text-sm transition"
                >
                  كيف تُصرَف تبرّعاتك؟
                </Link>
              </div>
            </section>
          )}
        </form>

        <section className="max-w-3xl mx-auto mt-16 text-center">
          <p className="text-sm text-muted-foreground leading-loose">
            تفضّل دفعة واحدة فوريّة بطرق دفع متعدّدة؟{" "}
            <Link to="/donate" className="text-gold hover:underline">
              انتقل إلى صفحة التبرّع المباشر
            </Link>{" "}
            · أو اقرأ عن{" "}
            <Link to="/waqf" className="text-gold hover:underline">
              فكرة الوقف الرقميّ
            </Link>
            .
          </p>
        </section>
      </main>
    </div>
  );
}
