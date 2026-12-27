import { createFileRoute, useSearch } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { SiteHeader } from "@/components/site/SiteHeader";
import { lookupGiftRequest } from "@/lib/gift.functions";
import { CheckCircle2, Clock, Package, Truck, XCircle, Search, Loader2 } from "lucide-react";

const searchSchema = z.object({
  ref: z.string().optional(),
});

export const Route = createFileRoute("/order-status")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "تتبّع الطلب — الفطرة | Track Your Request — Al-Fitrah" },
      {
        name: "description",
        content:
          "تتبّع حالة طلب هديّة المسلم الجديد أو فلاشة الفطرة الدعويّة برقم الطلب. Track your New-Muslim gift or Al-Fitrah Da'wah USB request.",
      },
      { property: "og:title", content: "Track your request — Al-Fitrah" },
      { name: "robots", content: "noindex, nofollow" },
    ],
    links: [{ rel: "canonical", href: "/order-status" }],
  }),
  component: OrderStatusPage,
  errorComponent: () => <div className="p-10 text-center">Error loading page.</div>,
  notFoundComponent: () => <div className="p-10 text-center">Not found.</div>,
});

type StatusKey = "received" | "preparing" | "shipped" | "delivered" | "cancelled";

const STEPS: { key: StatusKey; ar: string; en: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: "received", ar: "تم استلام الطلب", en: "Request received", icon: CheckCircle2 },
  { key: "preparing", ar: "قيد التجهيز", en: "Preparing", icon: Package },
  { key: "shipped", ar: "تمّ الشحن", en: "Shipped", icon: Truck },
  { key: "delivered", ar: "تمّ التوصيل", en: "Delivered", icon: CheckCircle2 },
];

function OrderStatusPage() {
  const search = useSearch({ from: "/order-status" });
  const lookup = useServerFn(lookupGiftRequest);
  const [ref, setRef] = useState(search.ref ?? "");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Awaited<ReturnType<typeof lookup>> | null>(null);

  async function run(refValue: string, emailValue: string) {
    if (!refValue.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await lookup({ data: { reference_number: refValue.trim(), email: emailValue.trim() } });
      setResult(res);
      if (!res.found) setError("not_found");
    } catch (e) {
      console.error(e);
      setError("network");
    } finally {
      setLoading(false);
    }
  }

  // Reference-only links prefill the form; the visitor supplies any saved email.

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    run(ref, email);
  }

  const currentIdx = result?.found
    ? STEPS.findIndex((s) => s.key === result.request.status)
    : -1;
  const cancelled = result?.found && result.request.status === "cancelled";

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      <SiteHeader lang="ar" />
      <main className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-5xl font-bold font-arabic text-primary mb-3">
            تتبّع طلبك
          </h1>
          <p className="text-foreground/70 font-arabic">
            أدخل رقم الطلب الذي وصلك بعد التسجيل لمعرفة حالته الحاليّة.
          </p>
          <p className="text-xs text-muted-foreground mt-1" dir="ltr">
            Track your request — enter the reference number you received.
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          className="bg-card rounded-2xl border border-gold/30 p-6 md:p-8 space-y-3 mb-8"
        >
          <div>
            <label htmlFor="order-ref" className="text-sm font-arabic font-semibold text-primary mb-1 block">
              رقم الطلب <span className="text-muted-foreground text-xs" dir="ltr">(Reference)</span>
            </label>
            <input
              id="order-ref"
              required
              value={ref}
              onChange={(e) => setRef(e.target.value.toUpperCase())}
              dir="ltr"
              placeholder="GIFT-XXXX-XXXX or FLASH-XXXX-XXXX"
              className="w-full rounded-lg border border-border bg-background px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gold/60 tracking-wider"
            />
          </div>
          <div>
            <label htmlFor="order-email" className="text-sm font-arabic font-semibold text-primary mb-1 block">
              البريد الإلكتروني <span className="text-muted-foreground text-xs">(مطلوب إن سجّلته مع الطلب)</span>
            </label>
            <input
              id="order-email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              dir="ltr"
              placeholder="you@example.com"
              className="w-full rounded-lg border border-border bg-background px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gold/60"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full px-4 py-3 rounded-full bg-primary text-white font-bold inline-flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            <span className="font-arabic">تتبّع الحالة</span>
          </button>
        </form>

        {search.ref && !result && !loading && !error && (
          <p role="status" className="mb-8 text-center text-sm text-muted-foreground font-arabic">
            رقم الطلب جاهز. أدخل البريد الذي سجّلته ثم اضغط «تتبّع الحالة». إن لم تسجّل بريدًا، اتركه فارغًا واضغط الزر.
          </p>
        )}

        {error === "not_found" && (
          <div className="bg-destructive/10 border border-destructive/30 text-destructive rounded-xl p-4 text-center font-arabic">
            لم نعثر على طلب بهذا الرقم. تأكّد من الرقم أو من البريد الإلكتروني المُرتبط.
          </div>
        )}
        {error === "network" && (
          <div className="bg-destructive/10 border border-destructive/30 text-destructive rounded-xl p-4 text-center font-arabic">
            تعذّر الاتصال. حاول مرة أخرى.
          </div>
        )}

        {result?.found && !cancelled && (
          <div className="bg-card rounded-2xl border border-gold/30 p-6 md:p-8">
            <div className="flex items-center justify-between mb-6 flex-wrap gap-2">
              <div>
                <p className="text-xs text-muted-foreground font-arabic">نوع الطلب</p>
                <p className="font-bold text-primary font-arabic">
                  {result.request.request_type === "gift_box"
                    ? "بوكس هديّة المسلم الجديد"
                    : "فلاشة «الفطرة» الدعويّة"}
                </p>
              </div>
              <div className="text-left">
                <p className="text-xs text-muted-foreground" dir="ltr">Reference</p>
                <code className="font-bold text-primary tracking-wider" dir="ltr">
                  {result.request.reference_number}
                </code>
              </div>
            </div>

            <ol className="relative border-r-2 border-gold/30 mr-4 space-y-6 pr-6">
              {STEPS.map((s, i) => {
                const Icon = s.icon;
                const reached = i <= currentIdx;
                const active = i === currentIdx;
                return (
                  <li key={s.key} className="relative">
                    <span
                      className={`absolute -right-[37px] top-0 w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                        reached
                          ? "bg-gold-gradient border-gold text-primary"
                          : "bg-background border-border text-muted-foreground"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <h3
                      className={`font-bold font-arabic ${
                        active ? "text-primary" : reached ? "text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      {s.ar}
                    </h3>
                    <p className="text-xs text-muted-foreground" dir="ltr">
                      {s.en}
                    </p>
                  </li>
                );
              })}
            </ol>

            {result.request.status_note && (
              <div className="mt-6 bg-muted rounded-xl p-4">
                <p className="text-xs text-muted-foreground font-arabic mb-1">ملاحظة من الفريق</p>
                <p className="text-sm font-arabic">{result.request.status_note}</p>
              </div>
            )}

            <p className="text-xs text-muted-foreground mt-6 font-arabic text-center">
              آخر تحديث: {new Date(result.request.updated_at).toLocaleString("ar")}
            </p>
          </div>
        )}

        {result?.found && cancelled && (
          <div className="bg-destructive/10 border border-destructive/30 rounded-2xl p-6 text-center">
            <XCircle className="w-8 h-8 text-destructive mx-auto mb-2" />
            <p className="font-arabic font-bold text-destructive">تمّ إلغاء هذا الطلب.</p>
            {result.request.status_note && (
              <p className="text-sm font-arabic mt-2">{result.request.status_note}</p>
            )}
          </div>
        )}

        <div className="mt-10 text-center">
          <a href="/#downloads" className="text-sm text-primary underline font-arabic">
            تقديم طلب جديد
          </a>
        </div>
      </main>
    </div>
  );
}
