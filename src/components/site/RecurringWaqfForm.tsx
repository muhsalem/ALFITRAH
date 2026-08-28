import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { submitDonation } from "@/lib/donation.functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Repeat, CheckCircle2 } from "lucide-react";

// نموذج تبرّع متكرّر مختصر لصفحة الوقف — يسجّل تعهّدًا شهريًّا/ربع سنويّ/سنويّ.
type Cadence = "monthly" | "quarterly" | "yearly";

const CADENCES: { id: Cadence; label: string; per: string }[] = [
  { id: "monthly", label: "شهريّ", per: "كلّ شهر" },
  { id: "quarterly", label: "ربع سنويّ", per: "كلّ ثلاثة أشهر" },
  { id: "yearly", label: "سنويّ", per: "كلّ سنة" },
];

const PRESETS = [10, 25, 50, 100, 250];

export function RecurringWaqfForm() {
  const donate = useServerFn(submitDonation);

  const [cadence, setCadence] = useState<Cadence>("monthly");
  const [type, setType] = useState<"waqf" | "sadaqah_jariyah">("waqf");
  const [amount, setAmount] = useState<number>(25);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [busy, setBusy] = useState(false);
  const [receipt, setReceipt] = useState<string | null>(null);

  const per = CADENCES.find((c) => c.id === cadence)?.per ?? "";
  const yearly = cadence === "monthly" ? amount * 12 : cadence === "quarterly" ? amount * 4 : amount;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    if (name.trim().length < 2) return toast.error("أدخل اسمك الكريم");
    if (!(amount > 0)) return toast.error("أدخل مبلغًا صحيحًا");
    setBusy(true);
    try {
      const res = await donate({
        data: {
          name: name.trim(),
          email: email.trim(),
          phone: "",
          notify_channel: "none" as const,
          notify_stages: ["pending", "confirmed", "allocated", "impact_reported"] as (
            | "pending"
            | "confirmed"
            | "allocated"
            | "impact_reported"
          )[],
          whatsapp_opt_in: false,
          amount: Math.round(amount * 100) / 100,
          currency: "USD" as const,
          donation_type: type,
          purpose: `[تبرّع متكرّر] ${CADENCES.find((c) => c.id === cadence)?.label} — ${amount}$ ${per}`,
          lang: "ar" as const,
          payment_method: "card" as const,
          website,
        },
      });
      if (res?.receipt_number && res.receipt_number !== "BOT") {
        setReceipt(res.receipt_number);
        toast.success("سُجِّل تعهّدك — سنتواصل معك لتفعيل الدفعات");
      } else {
        toast.success("تمّ الاستلام");
      }
    } catch (err) {
      console.error(err);
      toast.error("تعذّر تسجيل التعهّد، حاول مرّة أخرى");
    } finally {
      setBusy(false);
    }
  }

  if (receipt) {
    return (
      <div className="rounded-3xl border border-gold/40 bg-card p-8 text-center">
        <CheckCircle2 className="w-10 h-10 text-gold mx-auto mb-3" />
        <h3 className="text-xl font-bold text-primary mb-2">سُجِّل تعهّدك المتكرّر</h3>
        <p className="text-sm text-foreground/75 mb-3">رقم الإيصال:</p>
        <div className="font-mono text-sm text-gold mb-4">{receipt}</div>
        <p className="text-sm text-foreground/70 leading-relaxed">
          احتفظ برقم الإيصال لمتابعة حالة تبرّعك في صفحة حالة التبرّع.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-3xl border border-gold/40 bg-card p-6 md:p-8 space-y-6">
      <div className="flex items-center gap-2">
        <Repeat className="w-5 h-5 text-gold" />
        <h3 className="text-xl font-bold text-primary">تبرّع متكرّر — صدقة تجري بلا انقطاع</h3>
      </div>

      <div>
        <Label className="mb-2 block">وجهة التبرّع</Label>
        <div className="grid grid-cols-2 gap-3">
          {([
            { id: "waqf", label: "وقف دائم" },
            { id: "sadaqah_jariyah", label: "صدقة جارية" },
          ] as const).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setType(t.id)}
              aria-pressed={type === t.id}
              className={`rounded-2xl border p-3 text-sm font-semibold transition-all ${
                type === t.id ? "border-gold bg-gold/10 text-gold" : "border-border/60 hover:border-gold/60"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <Label className="mb-2 block">دورة التكرار</Label>
        <div className="grid grid-cols-3 gap-3">
          {CADENCES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCadence(c.id)}
              aria-pressed={cadence === c.id}
              className={`rounded-2xl border p-3 text-sm font-semibold transition-all ${
                cadence === c.id ? "border-gold bg-gold/10 text-gold" : "border-border/60 hover:border-gold/60"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <Label className="mb-2 block">المبلغ بالدولار {per}</Label>
        <div className="flex flex-wrap gap-2 mb-3">
          {PRESETS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setAmount(p)}
              className={`px-4 py-2 rounded-full border text-sm transition-all ${
                amount === p ? "border-gold bg-gold/10 text-gold" : "border-border/60 hover:border-gold/60"
              }`}
            >
              ${p}
            </button>
          ))}
        </div>
        <Input
          type="number"
          min={1}
          step="1"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          className="text-right"
        />
        <p className="text-xs text-muted-foreground mt-2">
          الأثر السنويّ التقديريّ: <span className="text-gold font-semibold">${yearly.toLocaleString("en-US")}</span>
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="rw-name" className="mb-2 block">الاسم</Label>
          <Input id="rw-name" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div>
          <Label htmlFor="rw-email" className="mb-2 block">البريد الإلكترونيّ (اختياريّ)</Label>
          <Input id="rw-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
      </div>

      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        className="hidden"
      />

      <Button type="submit" disabled={busy} className="w-full h-12 bg-gold-gradient text-white font-bold rounded-full">
        {busy ? "جارٍ التسجيل…" : "سجّل تعهّدي المتكرّر"}
      </Button>
      <p className="text-xs text-muted-foreground text-center leading-relaxed">
        تسجيل التعهّد لا يخصم أيّ مبلغ الآن؛ نرسل لك رابط الدفع الآمن ويمكنك الإيقاف في أيّ وقت.
      </p>
    </form>
  );
}
