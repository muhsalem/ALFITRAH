import { createFileRoute, useSearch, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { SiteHeader } from "@/components/site/SiteHeader";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { lookupDonation, type DonationStatus } from "@/lib/donation-status.functions";
import { notifyDonationStatus, manageDonationNotifications, listDonationNotificationLogs, toggleDonationChannel, previewChannelMessage, type DonationNotificationLog } from "@/lib/donation.functions";
import { generateImpactDraft } from "@/lib/impact-draft.functions";
import { toE164, phoneErrorMessage, phoneExample, phoneHint } from "@/lib/phone";
import { validateEmail, emailErrorMessage, emailHint } from "@/lib/email";
import {
  CheckCircle2,
  Clock,
  Wallet,
  Sparkles,
  BarChart3,
  XCircle,
  Search,
  Loader2,
  Mail,
  Printer,
  ArrowRight,
  Download,
  BookOpen,
  Globe2,
  Users,
  HeartHandshake,
  RefreshCw,
  FileText,
  Copy,
} from "lucide-react";


const searchSchema = z.object({
  ref: z.string().optional(),
  email: z.string().optional(),
  lang: z.enum(["ar", "en"]).optional(),
});

export const Route = createFileRoute("/donation-status")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "حالة التبرّع — الفرقان | Donation Status — Al-Furqan" },
      {
        name: "description",
        content:
          "تابع حالة تبرّعك خطوة بخطوة وتعرّف على ما سيحدث بعد ذلك. Track your donation status step-by-step and see what happens next.",
      },
      { property: "og:title", content: "Donation Status — Al-Furqan" },
      { name: "robots", content: "noindex, nofollow" },
    ],
    links: [{ rel: "canonical", href: "/donation-status" }],
  }),
  component: DonationStatusPage,
  errorComponent: () => <div className="p-10 text-center">Error loading page.</div>,
  notFoundComponent: () => <div className="p-10 text-center">Not found.</div>,
});

type StepDef = {
  key: DonationStatus;
  ar: { title: string; desc: string; next: string };
  en: { title: string; desc: string; next: string };
  icon: React.ComponentType<{ className?: string }>;
};

const STEPS: StepDef[] = [
  {
    key: "pending",
    ar: {
      title: "تم استلام التبرّع",
      desc: "سجّلنا تعهّدك بنجاح وأصدرنا رقم إيصال فريدًا. في انتظار تأكيد الدفع من مزوّد الدفع.",
      next: "التالي: خلال دقائق إلى 24 ساعة سيصلك بريد التأكيد ثم يتحوّل الطلب إلى «مؤكَّد».",
    },
    en: {
      title: "Donation received",
      desc: "Your pledge is logged and a unique receipt was issued. Awaiting payment confirmation from the processor.",
      next: "Next: within minutes to 24h you'll receive a confirmation email and it will move to 'Confirmed'.",
    },
    icon: Clock,
  },
  {
    key: "confirmed",
    ar: {
      title: "تم تأكيد الدفع",
      desc: "استلمنا المبلغ فعليًا وأصبح جزءًا من صندوق الوقف/الصدقة الجارية للبيّنة.",
      next: "التالي: خلال 3–7 أيام يُخصَّص المبلغ لمشروع محدّد (طباعة مصاحف، ترجمة، دعم مسلم جديد…).",
    },
    en: {
      title: "Payment confirmed",
      desc: "We've actually received the funds; they are now part of Al-Furqan's Waqf / Sadaqah Jariyah pool.",
      next: "Next: within 3–7 days it is allocated to a specific project (Qur'an printing, translation, new-Muslim kit…).",
    },
    icon: CheckCircle2,
  },
  {
    key: "allocated",
    ar: {
      title: "تم تخصيص المبلغ",
      desc: "خُصِّص تبرّعك لمشروع دعوي محدّد وبدأنا تنفيذه (طباعة، شحن، ترجمة، إرشاد…).",
      next: "التالي: خلال 2–8 أسابيع ننشر تقرير الأثر الأوّلي ونربطه بتبرّعك.",
    },
    en: {
      title: "Allocated to a project",
      desc: "Your donation was earmarked to a specific da'wah project that has now started (printing, shipping, translation, mentorship…).",
      next: "Next: within 2–8 weeks we publish an initial impact report linked to your donation.",
    },
    icon: Wallet,
  },
  {
    key: "impact_reported",
    ar: {
      title: "تم نشر تقرير الأثر",
      desc: "ثمرة تبرّعك ظهرت — عدد المصاحف، الترجمات، أو المستفيدين مذكور في تقرير الأثر.",
      next: "التالي: أجرها مستمر بإذن الله. تصلك تحديثات دورية عبر البريد كصدقة جارية.",
    },
    en: {
      title: "Impact report published",
      desc: "The fruit of your donation is visible — copies printed, translations delivered, or people helped are reflected in the impact report.",
      next: "Next: the reward continues, by Allah's permission. You'll receive periodic updates by email as ongoing charity.",
    },
    icon: BarChart3,
  },
];

function fmtMoney(a: number, c: string, lang: "ar" | "en") {
  try {
    return new Intl.NumberFormat(lang === "ar" ? "ar" : "en-US", {
      style: "currency",
      currency: c,
      maximumFractionDigits: 2,
    }).format(a);
  } catch {
    return `${a} ${c}`;
  }
}

function DonationStatusPage() {
  const search = useSearch({ from: "/donation-status" });
  const lookup = useServerFn(lookupDonation);
  const notify = useServerFn(notifyDonationStatus);
  const initialLang: "ar" | "en" = search.lang === "en" ? "en" : "ar";
  const [lang, setLang] = useState<"ar" | "en">(initialLang);
  const isAr = lang === "ar";
  const [ref, setRef] = useState(search.ref ?? "");
  const [email, setEmail] = useState(search.email ?? "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Awaited<ReturnType<typeof lookup>> | null>(null);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [statusChanged, setStatusChanged] = useState(false);



  const t = isAr
    ? {
        title: "حالة تبرّعك",
        subtitle: "أدخل رقم الإيصال الذي وصلك بعد التبرّع لمتابعة حالته والخطوات التالية.",
        refLabel: "رقم الإيصال",
        emailLabel: "البريد الإلكتروني (اختياري للتحقّق)",
        submit: "تتبّع الحالة",
        notFound: "لم نعثر على تبرّع بهذا الرقم. تأكّد من الرقم أو من البريد الإلكتروني المرتبط به.",
        network: "تعذّر الاتصال، حاول مرة أخرى.",
        donor: "المتبرّع",
        amount: "المبلغ",
        type: "نوع التبرّع",
        purpose: "الغرض / الملاحظة",
        date: "تاريخ التسجيل",
        receiptSent: "أُرسِل الإيصال إلى بريدك في",
        notSent: "لم يُرسَل إيصال بعد إلى البريد.",
        cancelled: "تم إلغاء هذا التبرّع.",
        currentStep: "الخطوة الحالية",
        nextSteps: "الخطوات المتوقّعة بعد ذلك",
        supportLine: "أي سؤال؟ راسلنا مع رقم الإيصال:",
        printReceipt: "طباعة الإيصال",
        downloadPdf: "تنزيل الإيصال PDF",
        pdfBuilding: "جارٍ إنشاء الملف…",
        pdfDone: "تم تنزيل الإيصال",
        pdfFail: "تعذّر إنشاء الملف، حاول مرة أخرى.",
        pdfDisabled: "متاح بعد تأكيد الدفع",
        backHome: "الصفحة الرئيسية",
        makeAnother: "تبرّع مرة أخرى",

        toggleLang: "English",
        waqf: "وقف دائم",
        sj: "صدقة جارية",
        liveOn: "التحديث التلقائي مُفعّل",
        liveOff: "التحديث التلقائي متوقّف",
        lastUpdate: "آخر تحديث",
        refresh: "تحديث الآن",
        justUpdated: "تم تحديث الحالة للتوّ!",
      }
    : {
        title: "Your donation status",
        subtitle: "Enter the receipt number you got after donating to track its status and the next steps.",
        refLabel: "Receipt number",
        emailLabel: "Email (optional, for verification)",
        submit: "Track status",
        notFound: "We couldn't find a donation with that number. Double-check the receipt or the linked email.",
        network: "Connection failed, please try again.",
        donor: "Donor",
        amount: "Amount",
        type: "Donation type",
        purpose: "Purpose / note",
        date: "Recorded on",
        receiptSent: "Receipt emailed on",
        notSent: "Receipt hasn't been emailed yet.",
        cancelled: "This donation was cancelled.",
        currentStep: "Current step",
        nextSteps: "What happens next",
        supportLine: "Any question? Email us with the receipt number:",
        printReceipt: "Print receipt",
        downloadPdf: "Download receipt PDF",
        pdfBuilding: "Building file…",
        pdfDone: "Receipt downloaded",
        pdfFail: "Couldn't build the file, please try again.",
        pdfDisabled: "Available after payment is confirmed",
        backHome: "Home",
        makeAnother: "Donate again",

        toggleLang: "العربية",
        waqf: "Permanent Waqf",
        sj: "Sadaqah Jariyah",
        liveOn: "Auto-updating",
        liveOff: "Auto-update paused",
        lastUpdate: "Last update",
        refresh: "Refresh now",
        justUpdated: "Status just updated!",
      };

  async function run(refValue: string, emailValue: string, silent = false) {
    if (!refValue.trim()) return;
    if (!silent) setLoading(true);
    setError(null);
    try {
      const res = await lookup({ data: { receipt_number: refValue.trim(), email: emailValue.trim() } });
      setResult((prev) => {
        const prevStatus = prev && prev.found ? prev.donation.status : null;
        const newStatus = res.found ? res.donation.status : null;
        if (silent && prevStatus && newStatus && prevStatus !== newStatus) {
          setStatusChanged(true);
          setTimeout(() => setStatusChanged(false), 4000);
          // Fire-and-forget SMS/WhatsApp notification (server-side idempotent)
          notify({ data: { receipt_number: refValue.trim() } }).catch(() => {});
        }
        return res;
      });
      if (res.found) setLastUpdated(new Date());
      if (!res.found && !silent) setError("not_found");
    } catch (e) {
      console.error(e);
      if (!silent) setError("network");
    } finally {
      if (!silent) setLoading(false);
    }
  }

  useEffect(() => {
    if (search.ref && !result) run(search.ref, search.email ?? "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Prefer donation's stored language once loaded
  useEffect(() => {
    if (result?.found && (result.donation.lang === "ar" || result.donation.lang === "en")) {
      setLang(result.donation.lang);
    }
  }, [result]);

  // Live auto-refresh: poll every 15s while the donation is not in a terminal state
  // and the tab is visible. Pauses on hidden tabs and stops after impact_reported/cancelled.
  const currentStatus = result?.found ? result.donation.status : null;
  const isTerminal = currentStatus === "impact_reported" || currentStatus === "cancelled";
  useEffect(() => {
    if (!result?.found || isTerminal) return;
    const trackedRef = result.donation.receipt_number;
    const trackedEmail = email;
    let timer: ReturnType<typeof setInterval> | null = null;
    const start = () => {
      if (timer) return;
      timer = setInterval(() => {
        if (document.visibilityState === "visible") {
          run(trackedRef, trackedEmail, true);
        }
      }, 15000);
    };
    const stop = () => {
      if (timer) { clearInterval(timer); timer = null; }
    };
    const onVis = () => {
      if (document.visibilityState === "visible") {
        run(trackedRef, trackedEmail, true);
        start();
      } else {
        stop();
      }
    };
    start();
    document.addEventListener("visibilitychange", onVis);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVis);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result?.found, currentStatus, isTerminal]);


  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    run(ref, email);
  }

  const donation = result?.found ? result.donation : null;
  const cancelled = donation?.status === "cancelled";
  const currentIdx = donation && !cancelled
    ? Math.max(0, STEPS.findIndex((s) => s.key === donation.status))
    : -1;
  const paid = !!donation && !cancelled && donation.status !== "pending";

  const arFont = isAr ? "font-arabic" : "";
  const dir = isAr ? "rtl" : "ltr";

  async function downloadReceiptPdf() {
    if (!donation) return;
    setPdfLoading(true);
    try {
      const [{ default: html2canvas }, jspdfMod] = await Promise.all([
        import("html2canvas"),
        import("jspdf"),
      ]);
      const JsPDF = jspdfMod.jsPDF;
      const node = buildReceiptNode(donation, isAr, t);
      document.body.appendChild(node);
      const canvas = await html2canvas(node, { scale: 2, backgroundColor: "#ffffff", useCORS: true });
      document.body.removeChild(node);
      const img = canvas.toDataURL("image/png");
      const pdf = new JsPDF({ unit: "pt", format: "a4" });
      const pageW = pdf.internal.pageSize.getWidth();
      const pageH = pdf.internal.pageSize.getHeight();
      const margin = 32;
      const w = pageW - margin * 2;
      const h = (canvas.height * w) / canvas.width;
      pdf.addImage(img, "PNG", margin, margin, w, Math.min(h, pageH - margin * 2));
      pdf.save(`Al-Furqan-Receipt-${donation.receipt_number}.pdf`);
      // eslint-disable-next-line no-alert
    } catch (e) {
      console.error(e);
      alert(t.pdfFail);
    } finally {
      setPdfLoading(false);
    }
  }


  return (
    <div className="min-h-screen bg-background" dir={dir}>
      <SiteHeader lang={isAr ? "ar" : "en"} />
      <main className="max-w-3xl mx-auto px-6 py-16 md:py-20">
        <div className="flex justify-end mb-4">
          <button
            type="button"
            onClick={() => setLang(isAr ? "en" : "ar")}
            className="text-xs px-3 py-1.5 rounded-full border border-border hover:border-gold text-muted-foreground hover:text-primary transition-colors"
          >
            {t.toggleLang}
          </button>
        </div>
        <div className="text-center mb-8">
          <h1 className={`text-3xl md:text-5xl font-bold text-primary mb-3 ${arFont}`}>{t.title}</h1>
          <p className={`text-foreground/70 ${arFont}`}>{t.subtitle}</p>
        </div>

        <form onSubmit={onSubmit}
          className="bg-card rounded-2xl border border-gold/30 p-6 md:p-8 space-y-3 mb-8"
        >
          <div>
            <label className={`text-sm font-semibold text-primary mb-1 block ${arFont}`} htmlFor="don-ref">
              {t.refLabel}
            </label>
            <input
              id="don-ref"
              required
              value={ref}
              onChange={(e) => setRef(e.target.value.toUpperCase())}
              dir="ltr"
              placeholder="AL-FURQAN-XXXX-XXXX"
              className="w-full rounded-lg border border-border bg-background px-3 py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold tracking-wider"
            />
          </div>
          <div>
            <label className={`text-sm font-semibold text-primary mb-1 block ${arFont}`} htmlFor="don-email">
              {t.emailLabel}
            </label>
            <input
              id="don-email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              dir="ltr"
              placeholder="you@example.com"
              className="w-full rounded-lg border border-border bg-background px-3 py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            />
          </div>
          <button type="submit" disabled={loading}
            className="w-full px-4 py-3 rounded-full bg-primary text-white font-bold inline-flex items-center justify-center gap-2 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            <span className={arFont}>{t.submit}</span>
          </button>
        </form>

        {error === "not_found" && (
          <div role="alert" className={`bg-destructive/10 border border-destructive/30 text-destructive rounded-xl p-4 text-center ${arFont}`}>
            {t.notFound}
          </div>
        )}
        {error === "network" && (
          <div role="alert" className={`bg-destructive/10 border border-destructive/30 text-destructive rounded-xl p-4 text-center ${arFont}`}>
            {t.network}
          </div>
        )}

        {donation && cancelled && (
          <div className="bg-destructive/10 border border-destructive/30 rounded-2xl p-6 text-center">
            <XCircle className="w-8 h-8 text-destructive mx-auto mb-2" />
            <p className={`font-bold text-destructive ${arFont}`}>{t.cancelled}</p>
          </div>
        )}

        {donation && !cancelled && (
          <section aria-live="polite" className="space-y-6">
            {/* Live indicator */}
            <div className={`flex items-center justify-between flex-wrap gap-3 rounded-xl border px-4 py-2.5 text-xs ${statusChanged ? "border-gold bg-gold/10 animate-pulse" : "border-border/60 bg-card/50"}`}>
              <div className={`flex items-center gap-2 ${arFont}`}>
                <span className={`inline-block w-2 h-2 rounded-full ${isTerminal ? "bg-muted-foreground" : "bg-emerald-500 animate-pulse"}`} aria-hidden="true" />
                <span className="font-semibold text-primary">
                  {statusChanged ? t.justUpdated : (isTerminal ? t.liveOff : t.liveOn)}
                </span>
                {lastUpdated && (
                  <span className="text-muted-foreground">
                    · {t.lastUpdate}: <span dir="ltr">{lastUpdated.toLocaleTimeString(isAr ? "ar" : "en-US")}</span>
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => run(donation!.receipt_number, email, true)}
                disabled={loading}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-border hover:border-gold text-primary transition-colors disabled:opacity-60 ${arFont}`}
                aria-label={t.refresh}
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} aria-hidden="true" />
                {t.refresh}
              </button>
            </div>

            {/* Summary */}
            <div className="bg-card rounded-2xl border border-gold/30 p-6 md:p-8">
              <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
                <div>
                  <p className={`text-xs text-muted-foreground ${arFont}`}>{t.donor}</p>
                  <p className={`font-bold text-primary ${arFont}`}>{donation.donor_name}</p>
                </div>
                <div className={isAr ? "text-left" : "text-right"}>
                  <p className="text-xs text-muted-foreground" dir="ltr">Receipt</p>
                  <code className="font-bold text-primary tracking-wider text-sm" dir="ltr">
                    {donation.receipt_number}
                  </code>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                <div className="border border-border/60 rounded-lg p-3">
                  <div className={`text-xs text-muted-foreground ${arFont}`}>{t.amount}</div>
                  <div className="font-bold text-primary text-lg" dir="ltr">
                    {fmtMoney(donation.amount, donation.currency, isAr ? "ar" : "en")}
                  </div>
                </div>
                <div className="border border-border/60 rounded-lg p-3">
                  <div className={`text-xs text-muted-foreground ${arFont}`}>{t.type}</div>
                  <div className={`font-bold text-primary ${arFont}`}>
                    {donation.donation_type === "waqf" ? t.waqf : t.sj}
                  </div>
                </div>
                {donation.purpose && (
                  <div className="border border-border/60 rounded-lg p-3 sm:col-span-2">
                    <div className={`text-xs text-muted-foreground ${arFont}`}>{t.purpose}</div>
                    <div className={`text-foreground/85 ${arFont}`}>{donation.purpose}</div>
                  </div>
                )}
                <div className="border border-border/60 rounded-lg p-3">
                  <div className={`text-xs text-muted-foreground ${arFont}`}>{t.date}</div>
                  <div className="font-medium" dir="ltr">
                    {new Date(donation.created_at).toLocaleString(isAr ? "ar" : "en-US")}
                  </div>
                </div>
                <div className="border border-border/60 rounded-lg p-3">
                  <div className={`text-xs text-muted-foreground flex items-center gap-1 ${arFont}`}>
                    <Mail className="w-3.5 h-3.5" />
                    {donation.receipt_sent_at ? t.receiptSent : ""}
                  </div>
                  <div className={`text-foreground/85 ${arFont}`}>
                    {donation.receipt_sent_at
                      ? new Date(donation.receipt_sent_at).toLocaleString(isAr ? "ar" : "en-US")
                      : t.notSent}
                  </div>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="bg-card rounded-2xl border border-gold/30 p-6 md:p-8">
              <h2 className={`text-lg font-bold text-primary mb-1 flex items-center gap-2 ${arFont}`}>
                <Sparkles className="w-5 h-5 text-gold" aria-hidden="true" />
                {t.currentStep}
              </h2>
              <p className={`text-xs text-muted-foreground mb-5 ${arFont}`}>
                {isAr
                  ? "الخطوة المضاءة بالذهبي هي حالتك الآن. الأسفل يشرح المتوقّع بعدها."
                  : "The gold-highlighted step is where you are now. Below it shows what to expect next."}
              </p>

              <ol className={`relative space-y-6 ${isAr ? "border-r-2 mr-4 pr-6" : "border-l-2 ml-4 pl-6"} border-gold/30`}>
                {STEPS.map((s, i) => {
                  const Icon = s.icon;
                  const reached = i <= currentIdx;
                  const active = i === currentIdx;
                  const copy = isAr ? s.ar : s.en;
                  return (
                    <li key={s.key} className="relative">
                      <span
                        aria-hidden="true"
                        className={`absolute ${isAr ? "-right-[37px]" : "-left-[37px]"} top-0 w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                          active
                            ? "bg-gold-gradient border-gold text-primary shadow-glow"
                            : reached
                              ? "bg-gold/20 border-gold text-primary"
                              : "bg-background border-border text-muted-foreground"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <h3
                        className={`font-bold ${arFont} ${
                          active ? "text-primary text-lg" : reached ? "text-foreground" : "text-muted-foreground"
                        }`}
                      >
                        {copy.title}
                        {active && (
                          <span className={`ms-2 text-[10px] uppercase tracking-wider bg-gold text-white px-2 py-0.5 rounded-full align-middle ${arFont}`}>
                            {isAr ? "الآن" : "Now"}
                          </span>
                        )}
                      </h3>
                      <p className={`text-sm text-foreground/70 mt-1 ${arFont}`}>{copy.desc}</p>
                      {active && (
                        <div className={`mt-2 rounded-lg border border-gold/40 bg-gold/5 px-3 py-2 text-[13px] text-foreground/85 ${arFont}`}>
                          <span className="font-semibold text-gold">
                            {isAr ? "الخطوة التالية: " : "Next step: "}
                          </span>
                          {copy.next}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ol>

              <p className={`text-xs text-muted-foreground mt-6 text-center ${arFont}`}>
                {t.supportLine}{" "}
                <a href={`mailto:support@al-bayyinah.org?subject=${encodeURIComponent(donation.receipt_number)}`}
                  className="text-primary underline" dir="ltr">
                  support@al-bayyinah.org
                </a>
              </p>
            </div>

            {(donation.status === "allocated" || donation.status === "impact_reported") && (
              <ImpactPreview donation={donation} isAr={isAr} arFont={arFont} email={email} />
            )}



            <NotificationPrefs
              receipt={donation.receipt_number}
              email={email}
              emailOnFile={(donation as { donor_email_on_file?: boolean }).donor_email_on_file ?? false}
              emailMasked={(donation as { email_masked?: string | null }).email_masked ?? null}
              channel={(donation as { notify_channel?: "none" | "sms" | "whatsapp" }).notify_channel ?? "none"}
              stages={(donation as { notify_stages?: Array<"pending" | "confirmed" | "allocated" | "impact_reported"> }).notify_stages ?? ["pending", "confirmed", "allocated", "impact_reported"]}
              phoneMasked={(donation as { phone_masked?: string | null }).phone_masked ?? null}
              smsEnabled={(donation as { notify_sms_enabled?: boolean }).notify_sms_enabled ?? false}
              whatsappEnabled={(donation as { notify_whatsapp_enabled?: boolean }).notify_whatsapp_enabled ?? false}
              emailEnabled={(donation as { notify_email_enabled?: boolean }).notify_email_enabled ?? false}
              isAr={isAr}
              arFont={arFont}
              onChanged={() => run(donation.receipt_number, email, true)}
            />

            <NotificationLog
              receipt={donation.receipt_number}
              email={email}
              emailOnFile={(donation as { donor_email_on_file?: boolean }).donor_email_on_file ?? false}
              isAr={isAr}
              arFont={arFont}
              refreshKey={`${donation.status}|${(donation as { notify_channel?: string }).notify_channel ?? "none"}|${(donation as { phone_masked?: string | null }).phone_masked ?? ""}|${(donation as { notify_sms_enabled?: boolean }).notify_sms_enabled ? 1 : 0}${(donation as { notify_whatsapp_enabled?: boolean }).notify_whatsapp_enabled ? 1 : 0}${(donation as { notify_email_enabled?: boolean }).notify_email_enabled ? 1 : 0}`}
            />


            {/* Actions */}
            <div className="flex flex-wrap gap-3 justify-center">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-border hover:border-gold text-sm font-semibold"
              >
                <Printer className="w-4 h-4" />
                <span className={arFont}>{t.printReceipt}</span>
              </button>
              <button
                type="button"
                onClick={downloadReceiptPdf}
                disabled={!paid || pdfLoading}
                title={!paid ? t.pdfDisabled : undefined}
                aria-label={t.downloadPdf}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-gold text-gold hover:bg-gold/10 text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {pdfLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                <span className={arFont}>{pdfLoading ? t.pdfBuilding : t.downloadPdf}</span>
              </button>

              <Link
                to="/donate"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gold-gradient text-white text-sm font-semibold hover:shadow-glow"
              >
                <span className={arFont}>{t.makeAnother}</span>
                <ArrowRight className={`w-4 h-4 ${isAr ? "rotate-180" : ""}`} />
              </Link>
              <Link
                to="/"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-border hover:border-gold text-sm font-semibold"
              >
                <span className={arFont}>{t.backHome}</span>
              </Link>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

type DonationForReceipt = {
  receipt_number: string;
  donor_name: string;
  amount: number;
  currency: string;
  donation_type: string;
  purpose?: string | null;
  status: string;
  created_at: string;
  receipt_sent_at?: string | null;
};

function buildReceiptNode(
  d: DonationForReceipt,
  isAr: boolean,
  t: { waqf: string; sj: string; donor: string; amount: number | string; type: string; purpose: string; date: string; currentStep: string },
) {
  const el = document.createElement("div");
  el.dir = isAr ? "rtl" : "ltr";
  el.style.cssText = `position:fixed;left:-10000px;top:0;width:800px;padding:40px;background:#ffffff;color:#111;font-family:${
    isAr ? "'Segoe UI','Tahoma',Arial,sans-serif" : "'Segoe UI',Arial,sans-serif"
  };`;
  const typeLabel = d.donation_type === "waqf" ? t.waqf : t.sj;
  const dateStr = new Date(d.created_at).toLocaleString(isAr ? "ar" : "en-US");
  const amountStr = (() => {
    try {
      return new Intl.NumberFormat(isAr ? "ar" : "en-US", { style: "currency", currency: d.currency }).format(d.amount);
    } catch {
      return `${d.amount} ${d.currency}`;
    }
  })();
  const statusLabelAr: Record<string, string> = {
    pending: "قيد الانتظار",
    confirmed: "مؤكَّد",
    allocated: "مخصَّص",
    impact_reported: "تقرير الأثر مُنشور",
    cancelled: "ملغى",
  };
  const statusLabelEn: Record<string, string> = {
    pending: "Pending",
    confirmed: "Confirmed",
    allocated: "Allocated",
    impact_reported: "Impact reported",
    cancelled: "Cancelled",
  };
  const statusLabel = (isAr ? statusLabelAr : statusLabelEn)[d.status] ?? d.status;

  el.innerHTML = `
    <div style="border-bottom:3px solid #c9a227;padding-bottom:16px;margin-bottom:20px;display:flex;justify-content:space-between;align-items:flex-end;">
      <div>
        <div style="font-size:24px;font-weight:800;color:#1a1a1a;">${isAr ? "منصة الفرقان" : "Al-Furqan"}</div>
        <div style="font-size:12px;color:#666;margin-top:4px;">${isAr ? "إيصال تبرّع رسمي" : "Official donation receipt"}</div>
      </div>
      <div style="text-align:${isAr ? "left" : "right"};">
        <div style="font-size:10px;color:#666;text-transform:uppercase;letter-spacing:1px;">Receipt</div>
        <div style="font-family:monospace;font-weight:700;color:#1a1a1a;letter-spacing:1px;">${d.receipt_number}</div>
      </div>
    </div>

    <table style="width:100%;border-collapse:collapse;font-size:13px;">
      <tbody>
        <tr><td style="padding:8px 0;color:#666;width:35%;">${t.donor}</td><td style="padding:8px 0;font-weight:700;">${escapeHtml(d.donor_name)}</td></tr>
        <tr><td style="padding:8px 0;color:#666;">${isAr ? "المبلغ" : "Amount"}</td><td style="padding:8px 0;font-weight:800;color:#c9a227;font-size:16px;" dir="ltr">${amountStr}</td></tr>
        <tr><td style="padding:8px 0;color:#666;">${t.type}</td><td style="padding:8px 0;font-weight:700;">${typeLabel}</td></tr>
        ${d.purpose ? `<tr><td style="padding:8px 0;color:#666;">${t.purpose}</td><td style="padding:8px 0;">${escapeHtml(d.purpose)}</td></tr>` : ""}
        <tr><td style="padding:8px 0;color:#666;">${t.date}</td><td style="padding:8px 0;" dir="ltr">${dateStr}</td></tr>
        <tr><td style="padding:8px 0;color:#666;">${isAr ? "الحالة" : "Status"}</td><td style="padding:8px 0;font-weight:700;color:#0a7c3f;">${statusLabel}</td></tr>
        ${d.receipt_sent_at ? `<tr><td style="padding:8px 0;color:#666;">${isAr ? "تاريخ إرسال الإيصال" : "Receipt emailed on"}</td><td style="padding:8px 0;" dir="ltr">${new Date(d.receipt_sent_at).toLocaleString(isAr ? "ar" : "en-US")}</td></tr>` : ""}
      </tbody>
    </table>

    <div style="margin-top:24px;padding:14px;background:#faf6ea;border:1px solid #e8d78a;border-radius:8px;font-size:12px;color:#4a3d10;line-height:1.7;">
      ${isAr
        ? "جزاك الله خيرًا. يُصرف تبرّعك في أوجه الوقف والصدقة الجارية عبر منصة الفرقان، ويصلك تقرير الأثر عند تخصيصه لمشروع محدّد."
        : "May Allah reward you. Your donation supports Al-Furqan's Waqf and Sadaqah Jariyah projects. You'll receive an impact report once it's allocated."}
    </div>

    <div style="margin-top:20px;text-align:center;font-size:10px;color:#888;">Al-Furqan — al-bayyinah.org</div>
  `;
  return el;
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] as string));
}

/** Shown when a donation has no email on file, so changes can't be verified online. */
function verificationUnavailableMsg(isAr: boolean) {
  return isAr
    ? "لا يوجد بريد مسجّل مع هذا التبرّع، لذا لا يمكن التحقق من هويتك إلكترونيًا. يمكنك إيقاف الإشعارات، ولأي تعديل آخر تواصل معنا عبر صفحة الاتصال."
    : "This donation has no email on file, so we can't verify you online. You can turn notifications off; for any other change, please reach us via the contact page.";
}

function ImpactPreview({
  donation,
  isAr,
  arFont,
  email,
}: {
  donation: { amount: number; currency: string; donation_type: string; purpose?: string | null; receipt_number: string };
  isAr: boolean;
  arFont: string;
  email: string;
}) {
  // Deterministic estimates from amount (approximate unit costs in USD-equivalent).
  // These are conservative averages published on /impact and /transparency.
  const usdApprox = estimateUsd(donation.amount, donation.currency);
  const mushafs = Math.max(1, Math.floor(usdApprox / 6)); // ~$6 per printed & shipped mushaf
  const translations = Math.max(0, Math.floor(usdApprox / 25)); // ~$25 per translated booklet batch
  const newMuslimKits = Math.max(0, Math.floor(usdApprox / 40)); // ~$40 per welcome kit
  const peopleReached = Math.max(mushafs * 3, Math.round(usdApprox * 2)); // reading circles + digital reach

  const t = isAr
    ? {
        badge: "تقرير الأثر — معاينة",
        title: "ثمرة تبرّعك ظهرت — إليك أبرز النتائج",
        summary:
          "خُصِّص تبرّعك ونُفِّذ ضمن مشاريع الفرقان للوقف والصدقة الجارية. الأرقام أدناه ملخّص أوّلي مبني على متوسّط تكلفة كل مشروع، وسيصلك التقرير الكامل بالتفاصيل والصور والمصادر.",
        mushafs: "مصحف مطبوع ومُوصَل",
        translations: "دفعة ترجمة/كتيّب دعوي",
        kits: "هدية مسلم جديد",
        reached: "شخص وصلته الدعوة (تقديري)",
        note: "هذه معاينة سريعة قبل فتح التقرير الكامل. الأرقام النهائية قد تختلف قليلًا بحسب موقع التنفيذ وسعر الصرف وقت الصرف الفعلي.",
        openFull: "افتح تقرير الأثر الكامل",
        share: "شارك أثر تبرّعك",
        continuous: "أجرها مستمر بإذن الله — كلما قُرِئ منها آية أو انتفع بها إنسان، وصل الأجر إليك.",
      }
    : {
        badge: "Impact report — preview",
        title: "Your donation has borne fruit — here are the highlights",
        summary:
          "Your donation was allocated and delivered through Al-Furqan's Waqf and Sadaqah Jariyah projects. The figures below are an initial summary based on average project unit costs; the full report will follow with detail, photos, and sources.",
        mushafs: "Qur'ans printed & delivered",
        translations: "Translation / da'wah booklet batches",
        kits: "New-Muslim welcome kits",
        reached: "People reached (est.)",
        note: "This is a quick preview before opening the full report. Final numbers may vary slightly depending on delivery location and the exchange rate at time of disbursement.",
        openFull: "Open the full impact report",
        share: "Share your donation impact",
        continuous:
          "The reward continues, insha'Allah — whenever a verse is recited or a person benefits, your share of the reward reaches you.",
      };

  const items: { icon: React.ComponentType<{ className?: string }>; value: number; label: string; hidden?: boolean }[] = [
    { icon: BookOpen, value: mushafs, label: t.mushafs },
    { icon: Globe2, value: translations, label: t.translations, hidden: translations === 0 },
    { icon: HeartHandshake, value: newMuslimKits, label: t.kits, hidden: newMuslimKits === 0 },
    { icon: Users, value: peopleReached, label: t.reached },
  ];
  const shown = items.filter((i) => !i.hidden);

  const shareText = isAr
    ? `تبرّعت عبر منصة الفرقان، وبفضل الله كان الأثر: ${mushafs} مصحف ${translations ? `و ${translations} دفعة ترجمة ` : ""}ووصلت الدعوة لنحو ${peopleReached.toLocaleString("ar")} شخص. #صدقة_جارية`
    : `I donated through Al-Furqan — impact so far: ${mushafs} Qur'ans printed${translations ? `, ${translations} translation batches` : ""}, reaching ~${peopleReached.toLocaleString("en-US")} people. #SadaqahJariyah`;
  const shareHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`;

  return (
    <div className="bg-card rounded-2xl border-2 border-gold/60 shadow-glow p-6 md:p-8 relative overflow-hidden">
      <div className="absolute -top-10 -end-10 w-40 h-40 rounded-full bg-gold/10 blur-3xl" aria-hidden="true" />
      <div className="flex items-center gap-2 mb-3">
        <span className={`inline-flex items-center gap-1 text-[11px] uppercase tracking-widest bg-gold text-white px-2.5 py-1 rounded-full ${arFont}`}>
          <BarChart3 className="w-3.5 h-3.5" aria-hidden="true" />
          {t.badge}
        </span>
      </div>
      <h2 className={`text-xl md:text-2xl font-bold text-primary mb-3 ${arFont}`}>{t.title}</h2>
      <p className={`text-sm text-foreground/80 leading-relaxed mb-6 ${arFont}`}>{t.summary}</p>

      <div className={`grid gap-3 ${shown.length === 4 ? "sm:grid-cols-4" : shown.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
        {shown.map((it) => {
          const Icon = it.icon;
          return (
            <div key={it.label} className="rounded-xl border border-gold/30 bg-gold/5 p-4 text-center">
              <Icon className="w-6 h-6 text-gold mx-auto mb-2" aria-hidden="true" />
              <div className="text-2xl font-extrabold text-primary tabular-nums" dir="ltr">
                {it.value.toLocaleString(isAr ? "ar" : "en-US")}
              </div>
              <div className={`text-[12px] text-foreground/70 mt-1 ${arFont}`}>{it.label}</div>
            </div>
          );
        })}
      </div>

      <p className={`text-[12px] text-muted-foreground mt-5 leading-relaxed ${arFont}`}>{t.note}</p>

      <div className={`mt-4 rounded-lg bg-gold/5 border border-gold/30 px-4 py-3 text-sm text-foreground/85 ${arFont}`}>
        ✨ {t.continuous}
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <Link
          to="/impact"
          search={{ ref: donation.receipt_number }}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gold-gradient text-white text-sm font-bold hover:shadow-glow"
        >
          <BarChart3 className="w-4 h-4" />
          <span className={arFont}>{t.openFull}</span>
        </Link>
        <ImpactDraftButton receipt={donation.receipt_number} email={email} isAr={isAr} arFont={arFont} />
        <a
          href={shareHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-gold text-gold hover:bg-gold/10 text-sm font-semibold"
        >
          <HeartHandshake className="w-4 h-4" />
          <span className={arFont}>{t.share}</span>
        </a>
      </div>
    </div>
  );
}

function ImpactDraftButton({
  receipt, email, isAr, arFont,
}: { receipt: string; email: string; isAr: boolean; arFont: string }) {
  const gen = useServerFn(generateImpactDraft);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [draft, setDraft] = useState<null | {
    arabic: string; english: string; subject_ar: string; subject_en: string;
  }>(null);
  const [copied, setCopied] = useState<"ar" | "en" | null>(null);

  const t = isAr
    ? { btn: "توليد مسودّة تقرير أثر", modal: "مسودّة تقرير الأثر المبدئي",
        hint: "مسودّة جاهزة للإرسال — راجعها قبل الإرسال، وسنُلحق بها التقرير الكامل لاحقًا.",
        ar: "النسخة العربية", en: "English version", subject: "عنوان الرسالة",
        copy: "نسخ", copied: "تم النسخ", download: "تنزيل .txt", mailto: "أرسل بالبريد",
        close: "إغلاق", loading: "جارٍ التوليد…",
        emailErr: "أدخل بريد المتبرّع أعلاه للتحقق قبل توليد المسودّة.",
        stageErr: "المسودّة تُتاح بعد تخصيص التبرّع (مرحلة \"مُوجّه\").",
        genericErr: "تعذّر توليد المسودّة، حاول مرة أخرى." }
    : { btn: "Generate impact-report draft", modal: "Preliminary impact-report draft",
        hint: "A ready-to-send draft — review before sending; the full report will follow.",
        ar: "Arabic version", en: "English version", subject: "Subject",
        copy: "Copy", copied: "Copied", download: "Download .txt", mailto: "Send by email",
        close: "Close", loading: "Generating…",
        emailErr: "Enter the donor's email above to verify before generating the draft.",
        stageErr: "Draft is available once the donation is allocated.",
        genericErr: "Could not generate the draft. Please try again." };

  const run = async () => {
    setLoading(true); setErr(null); setDraft(null);
    try {
      const r = await gen({ data: { receipt_number: receipt, email: email || "" } });
      if (r.ok) {
        setDraft({ arabic: r.arabic, english: r.english, subject_ar: r.subject_ar, subject_en: r.subject_en });
        setOpen(true);
      } else if (r.reason === "email_mismatch") setErr(t.emailErr);
      else if (r.reason === "stage_not_ready") setErr(t.stageErr);
      else if (r.reason === "verification_unavailable") setErr(verificationUnavailableMsg(isAr));
      else setErr(t.genericErr);
    } catch {
      setErr(t.genericErr);
    } finally { setLoading(false); }
  };

  const copy = async (which: "ar" | "en") => {
    if (!draft) return;
    const text = which === "ar" ? `${draft.subject_ar}\n\n${draft.arabic}` : `${draft.subject_en}\n\n${draft.english}`;
    try { await navigator.clipboard.writeText(text); setCopied(which); setTimeout(() => setCopied(null), 1600); } catch { /* noop */ }
  };
  const download = (which: "ar" | "en") => {
    if (!draft) return;
    const text = which === "ar" ? `${draft.subject_ar}\n\n${draft.arabic}` : `${draft.subject_en}\n\n${draft.english}`;
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `impact-draft-${receipt}-${which}.txt`; a.click();
    URL.revokeObjectURL(url);
  };
  const mailto = (which: "ar" | "en") => {
    if (!draft) return;
    const subject = which === "ar" ? draft.subject_ar : draft.subject_en;
    const body = which === "ar" ? draft.arabic : draft.english;
    window.location.href = `mailto:${encodeURIComponent(email || "")}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      <button
        type="button"
        onClick={run}
        disabled={loading}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-primary/60 bg-primary/5 text-primary hover:bg-primary/10 text-sm font-semibold disabled:opacity-60"
      >
        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileText className="w-4 h-4" />}
        <span className={arFont}>{loading ? t.loading : t.btn}</span>
      </button>
      {err && (
        <div className={`w-full text-xs text-red-600 ${arFont}`}>{err}</div>
      )}

      {open && draft && (
        <div
          className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-card rounded-2xl border border-gold/50 shadow-glow w-full max-w-3xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-card border-b border-border p-4 flex items-center justify-between">
              <h3 className={`text-base md:text-lg font-bold text-primary ${arFont}`}>{t.modal}</h3>
              <button onClick={() => setOpen(false)} className="text-muted-foreground hover:text-foreground p-1" aria-label={t.close}>
                <XCircle className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 md:p-6 space-y-6">
              <p className={`text-xs text-muted-foreground ${arFont}`}>{t.hint}</p>

              {/* Arabic */}
              <div className="rounded-xl border border-gold/30 bg-gold/5 p-4" dir="rtl">
                <div className={`text-[11px] uppercase tracking-widest text-gold mb-2 ${arFont}`}>{t.ar}</div>
                <div className={`text-xs text-muted-foreground mb-1 ${arFont}`}>{t.subject}</div>
                <div className={`text-sm font-semibold text-primary mb-3 ${arFont}`}>{draft.subject_ar}</div>
                <pre className={`whitespace-pre-wrap text-sm leading-relaxed text-foreground/90 ${arFont}`}>{draft.arabic}</pre>
                <div className="flex flex-wrap gap-2 mt-4">
                  <button onClick={() => copy("ar")} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-semibold">
                    <Copy className="w-3.5 h-3.5" /> <span className={arFont}>{copied === "ar" ? t.copied : t.copy}</span>
                  </button>
                  <button onClick={() => download("ar")} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gold text-gold text-xs font-semibold hover:bg-gold/10">
                    <Download className="w-3.5 h-3.5" /> <span className={arFont}>{t.download}</span>
                  </button>
                  {email && (
                    <button onClick={() => mailto("ar")} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-primary/40 text-primary text-xs font-semibold hover:bg-primary/5">
                      <Mail className="w-3.5 h-3.5" /> <span className={arFont}>{t.mailto}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* English */}
              <div className="rounded-xl border border-primary/30 bg-primary/5 p-4" dir="ltr">
                <div className="text-[11px] uppercase tracking-widest text-primary mb-2">{t.en}</div>
                <div className="text-xs text-muted-foreground mb-1">{t.subject}</div>
                <div className="text-sm font-semibold text-primary mb-3">{draft.subject_en}</div>
                <pre className="whitespace-pre-wrap text-sm leading-relaxed text-foreground/90">{draft.english}</pre>
                <div className="flex flex-wrap gap-2 mt-4">
                  <button onClick={() => copy("en")} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-semibold">
                    <Copy className="w-3.5 h-3.5" /> {copied === "en" ? t.copied : t.copy}
                  </button>
                  <button onClick={() => download("en")} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gold text-gold text-xs font-semibold hover:bg-gold/10">
                    <Download className="w-3.5 h-3.5" /> {t.download}
                  </button>
                  {email && (
                    <button onClick={() => mailto("en")} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-primary/40 text-primary text-xs font-semibold hover:bg-primary/5">
                      <Mail className="w-3.5 h-3.5" /> {t.mailto}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// Rough conversion to USD for impact estimation only. Not for accounting.
function estimateUsd(amount: number, currency: string): number {
  const rates: Record<string, number> = {
    USD: 1, EUR: 1.08, GBP: 1.27, AED: 0.27, SAR: 0.27, EGP: 0.02, TRY: 0.03,
    KWD: 3.25, QAR: 0.27, BHD: 2.65, OMR: 2.6, JOD: 1.41, MAD: 0.1, DZD: 0.0075,
    TND: 0.32, IDR: 0.000063, MYR: 0.21, PKR: 0.0036, INR: 0.012, CAD: 0.73,
    AUD: 0.66, CHF: 1.12, SEK: 0.095, NOK: 0.093, DKK: 0.145, JPY: 0.0067,
    CNY: 0.14, ZAR: 0.055, NGN: 0.00065, BRL: 0.2, MXN: 0.055, RUB: 0.011,
  };
  const rate = rates[currency.toUpperCase()] ?? 1;
  return amount * rate;
}



type NotifyStage = "pending" | "confirmed" | "allocated" | "impact_reported";

type ChannelKey = "sms" | "whatsapp" | "email";

function ChannelToggles({
  receipt,
  email,
  emailOnFile,
  emailMasked,
  phoneMasked,
  smsEnabled,
  whatsappEnabled,
  emailEnabled,
  isAr,
  arFont,
  toggle,
  onChanged,
  setMsg,
  openManage,
}: {
  receipt: string;
  email: string;
  emailOnFile: boolean;
  emailMasked: string | null;
  phoneMasked: string | null;
  smsEnabled: boolean;
  whatsappEnabled: boolean;
  emailEnabled: boolean;
  isAr: boolean;
  arFont: string;
  toggle: ReturnType<typeof useServerFn<typeof toggleDonationChannel>>;
  onChanged: () => void;
  setMsg: (m: { kind: "ok" | "err"; text: string } | null) => void;
  openManage: () => void;
}) {
  const [dlg, setDlg] = useState<{ channel: ChannelKey; enable: boolean } | null>(null);
  const [waConsent, setWaConsent] = useState(false);
  const [busy, setBusy] = useState<ChannelKey | null>(null);
  const [verifyEmail, setVerifyEmail] = useState(email);
  const [verifyEmailError, setVerifyEmailError] = useState<string | null>(null);
  const [preview, setPreview] = useState<{ body: string; source: "template" | "default" } | null>(null);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [previewError, setPreviewError] = useState<string | null>(null);
  const previewFn = useServerFn(previewChannelMessage);
  const lang: "ar" | "en" = isAr ? "ar" : "en";

  // Live email validator — updates state as user types, no side effects.
  function checkEmailLive(next: string) {
    setVerifyEmail(next);
    if (!next.trim()) { setVerifyEmailError(null); return; }
    const r = validateEmail(next);
    setVerifyEmailError(r.ok ? null : emailErrorMessage(r.code, lang));
  }

  const t = isAr
    ? {
        heading: "قنوات الإشعار — تحكّم مستقل لكل قناة",
        subtitle: "كل قناة تُفعَّل أو تُوقَف بشكل مستقل، وتُسجَّل عمليتها في سجلّ الإشعارات.",
        sms: "رسائل SMS",
        wa: "واتساب",
        em: "البريد الإلكتروني",
        on: "مُفعَّل",
        off: "مُوقَف",
        enable: "تفعيل",
        disable: "إيقاف",
        needPhone: "أضف رقم هاتفك أولًا",
        addPhone: "إدخال رقم الهاتف",
        needEmail: "لا يوجد بريد مرتبط بهذا التبرّع",
        enableTitleSms: "تفعيل إشعارات SMS",
        enableTitleWa: "تفعيل إشعارات واتساب",
        enableTitleEm: "تفعيل إشعارات البريد الإلكتروني",
        disableTitleSms: "إيقاف إشعارات SMS",
        disableTitleWa: "إيقاف إشعارات واتساب",
        disableTitleEm: "إيقاف إشعارات البريد الإلكتروني",
        enableDescSms: "سنُرسل تحديثات مراحل هذا التبرّع عبر SMS إلى الرقم المسجَّل. سيُدوَّن التفعيل في سجلّ الإشعارات فورًا.",
        enableDescWa: "سنُرسل تحديثات هذا التبرّع عبر واتساب إلى الرقم المسجَّل. يشترط موافقتك الصريحة أدناه، وسيُدوَّن التفعيل مع طابع الوقت في سجلّ الإشعارات.",
        enableDescEm: "سنُرسل تحديثات حالة هذا التبرّع إلى بريدك المسجَّل. لن يُشارك البريد مع أي طرف ثالث.",
        disableDesc: "بتأكيدك: تتوقّف كل رسائل هذه القناة لهذا التبرّع فورًا، وتُسجَّل عملية سحب الموافقة كسجلٍّ لا يُعدَّل. قنوات الإشعار الأخرى (إن وُجدت) تبقى كما هي.",
        waOptIn: "أوافق على استلام تحديثات هذا التبرّع عبر واتساب. يمكنني الإلغاء لاحقًا من هنا أو بالرد بكلمة \"إيقاف\".",
        needWaOptIn: "يلزم الموافقة الصريحة لتفعيل واتساب.",
        confirmEnable: "تأكيد التفعيل",
        confirmDisable: "نعم، أوقف الإرسال",
        cancel: "تراجع",
        working: "جارٍ التنفيذ…",
        okEnabled: "تم تفعيل القناة وتسجيل الموافقة.",
        okDisabled: "تم إيقاف القناة وتسجيل سحب الموافقة.",
        errPhone: "لتفعيل هذه القناة نحتاج رقم هاتف. افتح إدارة الرقم وأدخِله.",
        errNoEmail: "لا يمكن تفعيل إشعارات البريد لعدم وجود بريد مسجّل مع هذا التبرّع.",
        errEmail: "البريد لا يطابق البريد المرتبط بالتبرّع.",
        errGeneric: "تعذّر إتمام الطلب. حاول لاحقًا.",
        previewLabel: "معاينة الرسالة التي ستُرسل (أوّل مرحلة)",
        previewHint: "هذا هو نص أول رسالة ستصلك على هذه القناة. راجعه قبل التأكيد.",
        previewLoading: "جارٍ تجهيز المعاينة…",
        previewFailed: "تعذّر تحميل المعاينة. يمكنك المتابعة أو التراجع.",
        previewSourceTpl: "المصدر: قالب مُخصَّص",
        previewSourceDefault: "المصدر: القالب الافتراضي",
        cancelPreview: "تراجع — لم يعجبني المحتوى",
      }
    : {
        heading: "Notification channels — independent per-channel control",
        subtitle: "Each channel can be enabled or disabled on its own, and each action is written to the notification log.",
        sms: "SMS",
        wa: "WhatsApp",
        em: "Email",
        on: "On",
        off: "Off",
        enable: "Enable",
        disable: "Disable",
        needPhone: "Add your phone first",
        addPhone: "Enter phone number",
        needEmail: "No email is linked to this donation",
        enableTitleSms: "Enable SMS notifications",
        enableTitleWa: "Enable WhatsApp notifications",
        enableTitleEm: "Enable email notifications",
        disableTitleSms: "Disable SMS notifications",
        disableTitleWa: "Disable WhatsApp notifications",
        disableTitleEm: "Disable email notifications",
        enableDescSms: "We'll send stage updates for this donation via SMS to the phone on file. The activation will be recorded in the notification log immediately.",
        enableDescWa: "We'll send updates for this donation via WhatsApp to the phone on file. Explicit opt-in below is required, and the activation is logged with a timestamp.",
        enableDescEm: "We'll email status updates for this donation to the email on file. It won't be shared with third parties.",
        disableDesc: "By confirming: all messages on this channel stop immediately for this donation, and the withdrawal is recorded as an immutable log entry. Other channels (if any) stay as they are.",
        waOptIn: "I opt in to receive updates for this donation via WhatsApp. I can opt out anytime here or by replying STOP.",
        needWaOptIn: "Explicit opt-in is required to enable WhatsApp.",
        confirmEnable: "Confirm enable",
        confirmDisable: "Yes, stop messages",
        cancel: "Go back",
        working: "Processing…",
        okEnabled: "Channel enabled and consent recorded.",
        okDisabled: "Channel disabled and withdrawal recorded.",
        errPhone: "This channel needs a phone number. Open channel management and enter one.",
        errNoEmail: "Cannot enable email notifications because no email is on file.",
        errEmail: "Email does not match the one linked to this donation.",
        errGeneric: "Couldn't process the request. Please try later.",
        previewLabel: "Preview of the message we'll send (first stage)",
        previewHint: "This is the first message that will be delivered on this channel. Review it before confirming.",
        previewLoading: "Loading preview…",
        previewFailed: "Couldn't load the preview. You can still continue or cancel.",
        previewSourceTpl: "Source: custom template",
        previewSourceDefault: "Source: default template",
        cancelPreview: "Cancel — I don't want this",
      };

  const rows: { key: ChannelKey; label: string; enabled: boolean; canEnable: boolean; hint: string | null; target: string | null }[] = [
    {
      key: "sms",
      label: t.sms,
      enabled: smsEnabled,
      canEnable: !!phoneMasked,
      hint: !phoneMasked ? t.needPhone : null,
      target: phoneMasked,
    },
    {
      key: "whatsapp",
      label: t.wa,
      enabled: whatsappEnabled,
      canEnable: !!phoneMasked,
      hint: !phoneMasked ? t.needPhone : null,
      target: phoneMasked,
    },
    {
      key: "email",
      label: t.em,
      enabled: emailEnabled,
      canEnable: emailOnFile,
      hint: !emailOnFile ? t.needEmail : null,
      target: emailMasked,
    },
  ];

  function openDialog(channel: ChannelKey, enable: boolean) {
    setWaConsent(false);
    // Reset verification input from the parent-provided email and validate live.
    setVerifyEmail(email);
    if (enable && email.trim()) {
      const r = validateEmail(email);
      setVerifyEmailError(r.ok ? null : emailErrorMessage(r.code, lang));
    } else {
      setVerifyEmailError(null);
    }
    setPreview(null);
    setPreviewError(null);
    setDlg({ channel, enable });
    if (enable) {
      setPreviewLoading(true);
      previewFn({ data: { receipt_number: receipt, channel, status: "pending", lang } })
        .then((res) => {
          if (res?.ok) setPreview({ body: res.body, source: res.source });
          else setPreviewError(t.previewFailed);
        })
        .catch(() => setPreviewError(t.previewFailed))
        .finally(() => setPreviewLoading(false));
    }
  }

  async function confirmDialog() {
    if (!dlg) return;
    if (dlg.enable) {
      const r = validateEmail(verifyEmail);
      if (!r.ok) {
        setVerifyEmailError(emailErrorMessage(r.code, lang));
        return;
      }
      if (dlg.channel === "whatsapp" && !waConsent) {
        setMsg({ kind: "err", text: t.needWaOptIn });
        return;
      }
    }
    setBusy(dlg.channel);
    setMsg(null);
    try {
      const res = await toggle({
        data: {
          receipt_number: receipt,
          email: dlg.enable ? verifyEmail.trim() : email,
          channel: dlg.channel,
          enable: dlg.enable,
          whatsapp_opt_in: dlg.channel === "whatsapp" && dlg.enable ? waConsent : false,
        },
      });
      if (!res.ok) {
        const reason = (res as { reason?: string }).reason;
        const txt =
          reason === "email_mismatch"
            ? t.errEmail
            : reason === "phone_required"
              ? t.errPhone
              : reason === "no_email_on_file"
                ? t.errNoEmail
                : reason === "whatsapp_opt_in_required"
                  ? t.needWaOptIn
                  : reason === "verification_unavailable"
                    ? verificationUnavailableMsg(isAr)
                    : t.errGeneric;
        setMsg({ kind: "err", text: txt });
      } else {
        setMsg({ kind: "ok", text: dlg.enable ? t.okEnabled : t.okDisabled });
        onChanged();
        setDlg(null);
      }
    } catch (e) {
      console.error(e);
      setMsg({ kind: "err", text: t.errGeneric });
    } finally {
      setBusy(null);
    }
  }

  const dlgTitle = !dlg
    ? ""
    : dlg.enable
      ? dlg.channel === "sms"
        ? t.enableTitleSms
        : dlg.channel === "whatsapp"
          ? t.enableTitleWa
          : t.enableTitleEm
      : dlg.channel === "sms"
        ? t.disableTitleSms
        : dlg.channel === "whatsapp"
          ? t.disableTitleWa
          : t.disableTitleEm;
  const dlgDesc = !dlg
    ? ""
    : dlg.enable
      ? dlg.channel === "sms"
        ? t.enableDescSms
        : dlg.channel === "whatsapp"
          ? t.enableDescWa
          : t.enableDescEm
      : t.disableDesc;

  return (
    <div className="mb-3 rounded-xl border border-border/70 bg-background/60 p-3 md:p-4">
      <div className="mb-2">
        <div className={`text-sm font-semibold text-primary ${arFont}`}>{t.heading}</div>
        <p className={`text-xs text-muted-foreground mt-0.5 ${arFont}`}>{t.subtitle}</p>
      </div>
      <ul className="divide-y divide-border/60">
        {rows.map((r) => (
          <li key={r.key} className="flex items-center justify-between gap-3 py-2">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className={`text-sm font-semibold ${arFont}`}>{r.label}</span>
                <span
                  className={`text-[11px] px-2 py-0.5 rounded-full ${
                    r.enabled
                      ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30"
                      : "bg-muted text-muted-foreground border border-border"
                  } ${arFont}`}
                >
                  {r.enabled ? t.on : t.off}
                </span>
              </div>
              <div className={`text-[11px] text-muted-foreground mt-0.5 ${arFont}`}>
                {r.target ? (
                  <span dir="ltr" className="font-mono">{r.target}</span>
                ) : (
                  r.hint
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              {!r.enabled && !r.canEnable && r.key !== "email" && (
                <button
                  type="button"
                  onClick={openManage}
                  className={`text-xs px-2.5 py-1 rounded-full border border-gold/60 text-gold hover:bg-gold/10 ${arFont}`}
                >
                  {t.addPhone}
                </button>
              )}
              <button
                type="button"
                disabled={busy === r.key || (!r.enabled && !r.canEnable)}
                onClick={() => openDialog(r.key, !r.enabled)}
                className={`text-xs px-3 py-1.5 rounded-full border font-semibold disabled:opacity-50 ${
                  r.enabled
                    ? "border-destructive/40 text-destructive hover:bg-destructive/10"
                    : "border-gold text-gold hover:bg-gold/10"
                } ${arFont}`}
              >
                {busy === r.key ? t.working : r.enabled ? t.disable : t.enable}
              </button>
            </div>
          </li>
        ))}
      </ul>

      <AlertDialog open={!!dlg} onOpenChange={(v) => { if (!v) setDlg(null); }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className={arFont}>{dlgTitle}</AlertDialogTitle>
            <AlertDialogDescription className={arFont}>{dlgDesc}</AlertDialogDescription>
          </AlertDialogHeader>
          {dlg?.enable && (
            <div className="space-y-2">
              <label className={`text-xs font-semibold text-primary block ${arFont}`} htmlFor="ct-verify-email">
                {isAr ? "بريدك الإلكتروني (للتحقّق قبل التفعيل)" : "Your email (verify before enabling)"}
              </label>
              <input
                id="ct-verify-email"
                type="email"
                dir="ltr"
                value={verifyEmail}
                onChange={(e) => checkEmailLive(e.target.value)}
                placeholder="you@example.com"
                aria-invalid={!!verifyEmailError}
                aria-describedby={verifyEmailError ? "ct-verify-email-error" : "ct-verify-email-hint"}
                className={`w-full rounded-lg border bg-background px-3 py-2 text-sm focus-visible:ring-2 outline-none ${
                  verifyEmailError ? "border-destructive focus-visible:ring-destructive" : "border-border focus-visible:ring-gold"
                }`}
              />
              {verifyEmailError ? (
                <p id="ct-verify-email-error" role="alert" className={`text-[11px] text-destructive ${arFont}`}>
                  {verifyEmailError}
                </p>
              ) : (
                <p id="ct-verify-email-hint" className={`text-[11px] text-muted-foreground ${arFont}`}>
                  {emailHint(lang)}
                </p>
              )}
              {(dlg.channel === "sms" || dlg.channel === "whatsapp") && phoneMasked && (
                <p className={`text-[11px] text-muted-foreground ${arFont}`}>
                  {isAr ? "الرقم المسجَّل:" : "Phone on file:"}{" "}
                  <span dir="ltr" className="font-mono text-primary">{phoneMasked}</span>
                </p>
              )}
            </div>
          )}
          {dlg?.enable && dlg.channel === "whatsapp" && (
            <label className={`flex items-start gap-2 rounded-lg border border-emerald-400/40 bg-emerald-500/5 p-2 text-[12px] ${arFont}`}>
              <input
                type="checkbox"
                className="mt-0.5"
                checked={waConsent}
                onChange={(e) => setWaConsent(e.target.checked)}
              />
              <span>{t.waOptIn}</span>
            </label>
          )}
          {dlg?.enable && (
            <div className="mt-1 rounded-lg border border-gold/40 bg-gold/5 p-3">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <div className={`text-xs font-semibold text-primary ${arFont}`}>{t.previewLabel}</div>
                {preview && (
                  <span className={`text-[10px] px-2 py-0.5 rounded-full border border-border text-muted-foreground ${arFont}`}>
                    {preview.source === "template" ? t.previewSourceTpl : t.previewSourceDefault}
                  </span>
                )}
              </div>
              <p className={`text-[11px] text-muted-foreground mb-2 ${arFont}`}>{t.previewHint}</p>
              {previewLoading ? (
                <div className={`text-xs text-muted-foreground ${arFont}`}>{t.previewLoading}</div>
              ) : previewError ? (
                <div className={`text-xs text-destructive ${arFont}`} role="alert">{previewError}</div>
              ) : preview ? (
                <pre
                  dir="auto"
                  className="whitespace-pre-wrap break-words rounded-md bg-background/70 border border-border/60 p-2.5 text-[12px] leading-relaxed font-sans max-h-48 overflow-auto"
                >
                  {preview.body}
                </pre>
              ) : null}
            </div>
          )}
          <AlertDialogFooter>
            <AlertDialogCancel className={arFont} disabled={busy !== null}>
              {dlg?.enable ? t.cancelPreview : t.cancel}
            </AlertDialogCancel>
            <AlertDialogAction
              disabled={
                busy !== null ||
                (dlg?.enable === true && (!!verifyEmailError || !verifyEmail.trim() || (dlg.channel === "whatsapp" && !waConsent)))
              }
              onClick={(e) => { e.preventDefault(); void confirmDialog(); }}
              className={
                dlg?.enable
                  ? "bg-gold-gradient text-white"
                  : "bg-destructive text-destructive-foreground hover:bg-destructive/90"
              }
            >
              <span className={arFont}>
                {busy !== null ? t.working : dlg?.enable ? t.confirmEnable : t.confirmDisable}
              </span>
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function NotificationPrefs({
  receipt,
  email,
  emailOnFile,
  emailMasked,
  channel,
  stages: initialStages,
  phoneMasked,
  smsEnabled,
  whatsappEnabled,
  emailEnabled,
  isAr,
  arFont,
  onChanged,
}: {
  receipt: string;
  email: string;
  emailOnFile: boolean;
  emailMasked: string | null;
  channel: "none" | "sms" | "whatsapp";
  stages: NotifyStage[];
  phoneMasked: string | null;
  smsEnabled: boolean;
  whatsappEnabled: boolean;
  emailEnabled: boolean;
  isAr: boolean;
  arFont: string;
  onChanged: () => void;
}) {
  const manage = useServerFn(manageDonationNotifications);
  const toggleChannel = useServerFn(toggleDonationChannel);
  const [open, setOpen] = useState(false);
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [ch, setCh] = useState<"sms" | "whatsapp">(channel === "sms" ? "sms" : "whatsapp");
  const [stages, setStages] = useState<NotifyStage[]>(
    initialStages.length ? initialStages : ["pending", "confirmed", "allocated", "impact_reported"],
  );
  const toggleStage = (s: NotifyStage) =>
    setStages((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));
  const [verifyEmail, setVerifyEmail] = useState(email);
  const [verifyEmailError, setVerifyEmailError] = useState<string | null>(null);
  const npLang: "ar" | "en" = isAr ? "ar" : "en";
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const [consent, setConsent] = useState(false);
  const [waOptIn, setWaOptIn] = useState(false);
  const [unsubOpen, setUnsubOpen] = useState(false);

  const enabled = channel !== "none" && !!phoneMasked;

  const t = isAr
    ? {
        heading: "إشعارات حالة التبرّع",
        subOn: "الإشعارات مُفعّلة على",
        subOff: "الإشعارات غير مُفعّلة.",
        via: "عبر",
        sms: "SMS",
        wa: "WhatsApp",
        manage: "إدارة الرقم والقناة",
        cancel: "إغلاق",
        phone: "رقم الهاتف (بصيغة دولية)",
        channel: "قناة التحديث",
        emailVerify: "بريدك الإلكتروني (للتحقّق)",
        emailHint: "أدخل نفس البريد المستخدم عند التبرّع لتأكيد ملكيّتك للطلب.",
        save: "حفظ التغييرات",
        unsub: "سحب الموافقة وإيقاف الإشعارات",
        unsubConfirm: "هل تريد إيقاف كل إشعارات هذا التبرّع؟ يمكنك إعادة تفعيلها لاحقًا.",
        unsubDialogTitle: "سحب الموافقة وإيقاف الإشعارات",
        unsubDialogDesc: "بتأكيدك: سيتم فورًا حذف رقم هاتفك من هذا التبرّع، وإيقاف كل رسائل SMS/واتساب لكل المراحل، وتسجيل عملية سحب الموافقة في سجلّ الإشعارات كسجلٍّ لا يمكن تعديله. يمكنك دائمًا إعادة التفعيل لاحقًا برقم جديد وموافقة جديدة.",
        unsubConfirmBtn: "نعم، اسحب الموافقة الآن",
        unsubCancelBtn: "تراجع",
        okUpdated: "تم تحديث بيانات الإشعارات وتسجيل الموافقة.",
        okUnsub: "تم سحب الموافقة وإيقاف كل الإشعارات، وسُجِّلت العملية.",
        errEmail: "البريد لا يطابق البريد المرتبط بالتبرّع.",
        errInput: "أدخل رقمًا صحيحًا بصيغة دولية واختر قناة.",
        errGeneric: "تعذّر إتمام الطلب. حاول لاحقًا.",
        errConsent: "يرجى الموافقة على سياسة الخصوصية قبل تفعيل الإشعارات.",
        privacyTitle: "خصوصية بياناتك",
        privacyBody:
          "نستخدم رقم هاتفك فقط لإرسال تحديثات حالة هذا التبرّع عبر SMS أو واتساب. لا نشارك الرقم مع طرف ثالث لأغراض تسويقية، وقد يمرّ عبر مزوّد الرسائل (مثل Twilio) لغرض التسليم فقط. يمكنك تعديل القناة أو سحب موافقتك في أي وقت من هذه الصفحة. قد يُطبَّق سعر رسائل قياسي من مشغّلك.",
        privacyLink: "اقرأ سياسة الخصوصية الكاملة",
        consentLabel:
          "أوافق على معالجة رقم هاتفي وبريدي لإرسال إشعارات حالة هذا التبرّع فقط، وأؤكّد أنني قرأت سياسة الخصوصية.",
      }
    : {
        heading: "Donation status notifications",
        subOn: "Notifications enabled on",
        subOff: "Notifications are not enabled.",
        via: "via",
        sms: "SMS",
        wa: "WhatsApp",
        manage: "Manage phone & channel",
        cancel: "Close",
        phone: "Phone number (international format)",
        channel: "Update channel",
        emailVerify: "Your email (for verification)",
        emailHint: "Enter the same email used when donating to confirm ownership of this record.",
        save: "Save changes",
        unsub: "Withdraw consent & stop notifications",
        unsubConfirm: "Turn off all notifications for this donation? You can re-enable later.",
        unsubDialogTitle: "Withdraw consent & stop notifications",
        unsubDialogDesc: "By confirming: your phone number will be removed from this donation immediately, all SMS/WhatsApp messages for every stage will stop, and the withdrawal will be recorded in the notification log as an immutable audit entry. You can always re-enable later with a new number and a fresh consent.",
        unsubConfirmBtn: "Yes, withdraw consent now",
        unsubCancelBtn: "Go back",
        okUpdated: "Notification preferences updated and consent recorded.",
        okUnsub: "Consent withdrawn — all notifications stopped and the action was logged.",
        errEmail: "Email does not match the one linked to this donation.",
        errInput: "Enter a valid international phone number and pick a channel.",
        errGeneric: "Couldn't process the request. Please try later.",
        errConsent: "Please accept the privacy policy before enabling notifications.",
        privacyTitle: "Your data privacy",
        privacyBody:
          "We use your phone number only to send status updates for this donation via SMS or WhatsApp. We do not share it with third parties for marketing; it may pass through our messaging provider (e.g. Twilio) solely to deliver the message. You can change the channel or withdraw consent at any time from this page. Standard carrier message rates may apply.",
        privacyLink: "Read the full privacy policy",
        consentLabel:
          "I agree to the processing of my phone number and email solely to send notifications about this donation, and I confirm I have read the privacy policy.",
      };

  async function submit(action: "update" | "unsubscribe") {
    // Unsubscribe is now gated by an AlertDialog (see JSX below); no browser confirm().
    let phoneToSend = "";
    if (action === "update") {
      if (!consent) {
        setMsg({ kind: "err", text: t.errConsent });
        return;
      }
      if (emailOnFile) {
        const er = validateEmail(verifyEmail);
        if (!er.ok) {
          const em = emailErrorMessage(er.code, npLang);
          setVerifyEmailError(em);
          setMsg({ kind: "err", text: em });
          return;
        }
      }
      const c = toE164(phone);
      if (!c.ok) {
        const em = phoneErrorMessage(c.code, npLang);
        setPhoneError(em);
        setMsg({ kind: "err", text: em });
        return;
      }
      phoneToSend = c.e164;
      setPhone(c.e164);
      setPhoneError(null);
    }
    if (action === "update" && ch === "whatsapp" && !waOptIn) {
      setMsg({ kind: "err", text: isAr
        ? "لتفعيل واتساب، يرجى الموافقة على استلام التحديثات عبر واتساب."
        : "To enable WhatsApp, please opt in to receive updates via WhatsApp." });
      return;
    }
    setSaving(true);
    setMsg(null);
    try {
      const res = await manage({
        data: {
          receipt_number: receipt,
          email: verifyEmail,
          action,
          phone: phoneToSend,
          notify_channel: action === "update" ? ch : "none",
          notify_stages: action === "update" ? stages : ["pending", "confirmed", "allocated", "impact_reported"],
          whatsapp_opt_in: action === "update" && ch === "whatsapp" && waOptIn,
        },
      });
      if (!res.ok) {
        const reason = (res as { reason?: string }).reason;
        const txt =
          reason === "email_mismatch"
            ? t.errEmail
            : reason === "whatsapp_opt_in_required"
              ? (isAr
                  ? "يتطلب واتساب موافقة صريحة قبل التفعيل."
                  : "WhatsApp requires an explicit opt-in.")
              : reason === "invalid_input"
              ? t.errInput
              : reason === "verification_unavailable"
              ? verificationUnavailableMsg(isAr)
              : t.errGeneric;
        setMsg({ kind: "err", text: txt });
      } else {
        setMsg({
          kind: "ok",
          text: (res as { action?: string }).action === "unsubscribed" ? t.okUnsub : t.okUpdated,
        });
        if ((res as { action?: string }).action === "updated") {
          setPhone("");
        }
        onChanged();
        if ((res as { action?: string }).action === "unsubscribed") setOpen(false);
      }
    } catch (e) {
      console.error(e);
      setMsg({ kind: "err", text: t.errGeneric });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="bg-card rounded-2xl border border-gold/30 p-6 md:p-8">
      <div className="flex items-start justify-between flex-wrap gap-3 mb-3">
        <div>
          <h2 className={`text-lg font-bold text-primary flex items-center gap-2 ${arFont}`}>
            <Mail className="w-5 h-5 text-gold" aria-hidden="true" />
            {t.heading}
          </h2>
          <p className={`text-sm text-foreground/70 mt-1 ${arFont}`}>
            {enabled ? (
              <>
                {t.subOn} <span dir="ltr" className="font-mono text-primary">{phoneMasked}</span>{" "}
                {t.via}{" "}
                <span className="font-semibold text-primary">
                  {channel === "sms" ? t.sms : t.wa}
                </span>
              </>
            ) : (
              t.subOff
            )}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => { setOpen((v) => !v); setMsg(null); }}
            className="text-sm px-3 py-1.5 rounded-full border border-gold text-gold hover:bg-gold/10"
          >
            <span className={arFont}>{open ? t.cancel : t.manage}</span>
          </button>
          {enabled && !open && (
            <button
              type="button"
              onClick={() => setUnsubOpen(true)}
              disabled={saving}
              className="text-sm px-3 py-1.5 rounded-full border border-destructive/40 text-destructive hover:bg-destructive/10 disabled:opacity-60"
            >
              <span className={arFont}>{t.unsub}</span>
            </button>
          )}
        </div>
      </div>

      {msg && (
        <div
          role="status"
          className={`text-sm rounded-lg px-3 py-2 mb-3 ${arFont} ${
            msg.kind === "ok"
              ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300"
              : "bg-destructive/10 border border-destructive/30 text-destructive"
          }`}
        >
          {msg.text}
        </div>
      )}

      <ChannelToggles
        receipt={receipt}
        email={email}
        emailOnFile={emailOnFile}
        emailMasked={emailMasked}
        phoneMasked={phoneMasked}
        smsEnabled={smsEnabled}
        whatsappEnabled={whatsappEnabled}
        emailEnabled={emailEnabled}
        isAr={isAr}
        arFont={arFont}
        toggle={toggleChannel}
        onChanged={onChanged}
        setMsg={setMsg}
        openManage={() => { setOpen(true); setMsg(null); }}
      />

      {open && (
        <div className="space-y-3 pt-2 border-t border-border/60">
          {emailOnFile && (
            <div>
              <label className={`text-sm font-semibold text-primary mb-1 block ${arFont}`} htmlFor="np-email">
                {t.emailVerify}
              </label>
              <input
                id="np-email"
                type="email"
                dir="ltr"
                value={verifyEmail}
                onChange={(e) => {
                  const v = e.target.value;
                  setVerifyEmail(v);
                  if (!v.trim()) { setVerifyEmailError(null); return; }
                  const r = validateEmail(v);
                  setVerifyEmailError(r.ok ? null : emailErrorMessage(r.code, npLang));
                }}
                placeholder="you@example.com"
                aria-invalid={!!verifyEmailError}
                aria-describedby={verifyEmailError ? "np-email-error" : "np-email-hint"}
                className={`w-full rounded-lg border bg-background px-3 py-2 focus-visible:ring-2 outline-none ${
                  verifyEmailError ? "border-destructive focus-visible:ring-destructive" : "border-border focus-visible:ring-gold"
                }`}
              />
              {verifyEmailError ? (
                <p id="np-email-error" role="alert" className={`text-[11px] text-destructive mt-1 ${arFont}`}>
                  {verifyEmailError}
                </p>
              ) : (
                <p id="np-email-hint" className={`text-xs text-muted-foreground mt-1 ${arFont}`}>{t.emailHint}</p>
              )}
            </div>
          )}
          <div>
            <label className={`text-sm font-semibold text-primary mb-1 block ${arFont}`} htmlFor="np-phone">
              {t.phone}
            </label>
            <input
              id="np-phone"
              type="tel"
              dir="ltr"
              value={phone}
              onChange={(e) => {
                const v = e.target.value;
                setPhone(v);
                if (!v.trim()) { setPhoneError(null); return; }
                const c = toE164(v);
                setPhoneError(c.ok ? null : phoneErrorMessage(c.code, npLang));
              }}
              onBlur={() => {
                if (!phone.trim()) { setPhoneError(null); return; }
                const c = toE164(phone);
                if (c.ok) { setPhone(c.e164); setPhoneError(null); }
                else setPhoneError(phoneErrorMessage(c.code, npLang));
              }}
              placeholder={phoneExample(npLang)}
              maxLength={20}
              aria-invalid={!!phoneError}
              aria-describedby={phoneError ? "np-phone-error" : "np-phone-hint"}
              className={`w-full rounded-lg border bg-background px-3 py-2 focus-visible:ring-2 outline-none ${
                phoneError ? "border-destructive focus-visible:ring-destructive" : "border-border focus-visible:ring-gold"
              }`}
            />
            {phoneError ? (
              <p id="np-phone-error" role="alert" className={`text-[11px] text-destructive mt-1 ${arFont}`}>
                {phoneError}{" "}
                <span className="text-muted-foreground">
                  {isAr ? "مثال صحيح:" : "Correct example:"}{" "}
                  <span dir="ltr" className="font-mono">{phoneExample(isAr ? "ar" : "en")}</span>
                </span>
              </p>
            ) : (
              <p id="np-phone-hint" className={`text-[11px] text-muted-foreground mt-1 ${arFont}`}>
                {phoneHint(isAr ? "ar" : "en")}
              </p>
            )}
          </div>
          <div>
            <div className={`text-sm font-semibold text-primary mb-1 ${arFont}`}>{t.channel}</div>
            <div className="inline-flex rounded-lg border border-border p-1">
              {(["whatsapp", "sms"] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCh(c)}
                  className={`px-3 py-1 rounded-md text-sm ${
                    ch === c ? "bg-primary text-white" : "text-muted-foreground"
                  }`}
                >
                  {c === "whatsapp" ? t.wa : t.sms}
                </button>
              ))}
            </div>
            {ch === "whatsapp" && (
              <label className={`mt-2 flex items-start gap-2 rounded-lg border border-emerald-400/40 bg-emerald-500/5 p-2 text-[12px] ${arFont}`}>
                <input
                  type="checkbox"
                  className="mt-0.5"
                  checked={waOptIn}
                  onChange={(e) => setWaOptIn(e.target.checked)}
                />
                <span>
                  {isAr
                    ? "أوافق على استلام تحديثات هذا التبرّع عبر واتساب. يمكنني الإلغاء في أي وقت من هنا أو بالرد بكلمة \"إيقاف\"."
                    : "I opt in to receive updates for this donation via WhatsApp. I can opt out anytime here or by replying STOP."}
                </span>
              </label>
            )}
          </div>
          <fieldset className="rounded-lg border border-border p-3">
            <legend className={`px-1 text-xs font-semibold text-primary ${arFont}`}>
              {isAr ? "المراحل التي تريد إشعارًا عنها" : "Stages you want to be notified about"}
            </legend>
            <div className="grid grid-cols-2 gap-2 mt-1">
              {([
                { key: "pending", ar: "بانتظار الدفع", en: "Pending" },
                { key: "confirmed", ar: "تأكيد التبرّع", en: "Confirmed" },
                { key: "allocated", ar: "تم التوجيه للمشروع", en: "Allocated" },
                { key: "impact_reported", ar: "تقرير الأثر", en: "Impact report" },
              ] as { key: NotifyStage; ar: string; en: string }[]).map((s) => {
                const checked = stages.includes(s.key);
                return (
                  <label
                    key={s.key}
                    className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm cursor-pointer transition ${
                      checked ? "border-gold bg-gold/10 text-primary" : "border-border bg-card text-muted-foreground hover:border-gold/60"
                    }`}
                  >
                    <input
                      type="checkbox"
                      className="accent-[hsl(var(--gold))]"
                      checked={checked}
                      onChange={() => toggleStage(s.key)}
                    />
                    <span className={arFont}>{isAr ? s.ar : s.en}</span>
                  </label>
                );
              })}
            </div>
            {stages.length === 0 && (
              <p className={`text-[11px] text-destructive mt-2 ${arFont}`}>
                {isAr ? "اختر مرحلة واحدة على الأقل." : "Pick at least one stage."}
              </p>
            )}
          </fieldset>
          <div className="rounded-lg border border-gold/30 bg-gold/5 p-3 space-y-2">
            <div className={`text-sm font-semibold text-primary ${arFont}`}>{t.privacyTitle}</div>
            <p className={`text-xs leading-relaxed text-foreground/80 ${arFont}`}>{t.privacyBody}</p>
            <a
              href="/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-block text-xs font-semibold text-gold underline underline-offset-2 ${arFont}`}
            >
              {t.privacyLink} ↗
            </a>
            <label className="flex items-start gap-2 pt-1 cursor-pointer">
              <input
                type="checkbox"
                className="mt-0.5 accent-[hsl(var(--gold))]"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
              />
              <span className={`text-xs text-foreground/90 ${arFont}`}>{t.consentLabel}</span>
            </label>
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => submit("update")}
              disabled={saving || !phone.trim() || !!phoneError || stages.length === 0 || !consent || (emailOnFile && (!!verifyEmailError || !verifyEmail.trim()))}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-gradient text-white text-sm font-semibold disabled:opacity-60"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
              <span className={arFont}>{t.save}</span>
            </button>
            {enabled && (
              <button
                type="button"
                onClick={() => setUnsubOpen(true)}
                disabled={saving}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-destructive/40 text-destructive hover:bg-destructive/10 text-sm font-semibold disabled:opacity-60"
              >
                <XCircle className="w-4 h-4" />
                <span className={arFont}>{t.unsub}</span>
              </button>
            )}
          </div>
        </div>
      )}

      <AlertDialog open={unsubOpen} onOpenChange={setUnsubOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className={arFont}>{t.unsubDialogTitle}</AlertDialogTitle>
            <AlertDialogDescription className={arFont}>
              {t.unsubDialogDesc}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className={arFont} disabled={saving}>
              {t.unsubCancelBtn}
            </AlertDialogCancel>
            <AlertDialogAction
              disabled={saving}
              onClick={async (e) => {
                e.preventDefault();
                await submit("unsubscribe");
                setUnsubOpen(false);
              }}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              <span className={arFont}>
                {saving ? (isAr ? "جارٍ التنفيذ…" : "Processing…") : t.unsubConfirmBtn}
              </span>
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function NotificationLog({
  receipt,
  email,
  emailOnFile,
  isAr,
  arFont,
  refreshKey,
}: {
  receipt: string;
  email: string;
  emailOnFile: boolean;
  isAr: boolean;
  arFont: string;
  refreshKey: string;
}) {
  const list = useServerFn(listDonationNotificationLogs);
  const [logs, setLogs] = useState<DonationNotificationLog[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<null | "email_mismatch" | "not_found" | "network">(null);

  const t = isAr
    ? {
        title: "سجلّ إشعارات SMS / واتساب",
        subtitle: "كل محاولة إرسال لهذا التبرّع (الأحدث أولًا).",
        refresh: "تحديث السجلّ",
        emailNeeded: "أدخل البريد المرتبط بالتبرّع أعلى الصفحة لعرض السجلّ.",
        emailMismatch: "البريد المُدخل لا يطابق البريد المرتبط بهذا التبرّع.",
        notFound: "لم نعثر على هذا التبرّع.",
        network: "تعذّر جلب السجلّ، حاول مرة أخرى.",
        empty: "لا توجد محاولات إشعار بعد.",
        sent: "تم الإرسال",
        failed: "فشل",
        skipped: "لم يُرسَل",
        via: "عبر",
        stage: "المرحلة",
        to: "إلى",
        reason: "السبب",
        provider: "استجابة المزوّد",
        sms: "SMS",
        whatsapp: "واتساب",
        stages: {
          pending: "قيد الانتظار",
          confirmed: "مؤكَّد",
          allocated: "مخصَّص",
          impact_reported: "تقرير الأثر",
          cancelled: "ملغى",
          paid: "تم الدفع",
          failed: "فشل الدفع",
          consent_withdrawn: "سحب الموافقة",
          preferences_updated: "تحديث التفضيلات",
        } as Record<string, string>,
        skippedReasons: {
          invalid_phone: "رقم الهاتف غير صالح",
          twilio_not_configured: "خدمة الإرسال غير مُهيّأة",
          missing_from_number: "لا يوجد رقم مُرسِل",
          same_status: "لم تتغيّر الحالة",
          stage_opted_out: "المرحلة غير مُفعَّلة في تفضيلاتك",
          consent_withdrawn: "سحب الموافقة وإيقاف كل الإشعارات",
          preferences_updated: "تم تحديث تفضيلات الإشعارات",
        } as Record<string, string>,
      }
    : {
        title: "SMS / WhatsApp notification log",
        subtitle: "Every delivery attempt for this donation (newest first).",
        refresh: "Refresh log",
        emailNeeded: "Enter the email tied to this donation above to view the log.",
        emailMismatch: "The email doesn't match the one on file for this donation.",
        notFound: "Donation not found.",
        network: "Couldn't load the log, please try again.",
        empty: "No notification attempts yet.",
        sent: "Sent",
        failed: "Failed",
        skipped: "Skipped",
        via: "via",
        stage: "Stage",
        to: "To",
        reason: "Reason",
        provider: "Provider response",
        sms: "SMS",
        whatsapp: "WhatsApp",
        stages: {
          pending: "Pending",
          confirmed: "Confirmed",
          allocated: "Allocated",
          impact_reported: "Impact reported",
          cancelled: "Cancelled",
          paid: "Paid",
          failed: "Payment failed",
          consent_withdrawn: "Consent withdrawn",
          preferences_updated: "Preferences updated",
        } as Record<string, string>,
        skippedReasons: {
          invalid_phone: "Invalid phone number",
          twilio_not_configured: "Messaging service not configured",
          missing_from_number: "No sender number configured",
          same_status: "Status hadn't changed",
          stage_opted_out: "Stage disabled in your preferences",
          consent_withdrawn: "Consent withdrawn — all notifications stopped",
          preferences_updated: "Notification preferences updated",
        } as Record<string, string>,
      };

  async function load() {
    if (emailOnFile && !email.trim()) {
      setLogs(null);
      setErr(null);
      return;
    }
    setLoading(true);
    setErr(null);
    try {
      const res = await list({ data: { receipt_number: receipt, email: email.trim() } });
      if (!res.ok) {
        setLogs(null);
        setErr(res.reason === "email_mismatch" ? "email_mismatch" : "not_found");
      } else {
        setLogs(res.logs);
      }
    } catch (e) {
      console.error(e);
      setErr("network");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [receipt, email, refreshKey]);

  return (
    <div className="bg-card rounded-2xl border border-gold/30 p-6 md:p-8">
      <div className="flex items-start justify-between flex-wrap gap-3 mb-4">
        <div>
          <h2 className={`text-lg font-bold text-primary flex items-center gap-2 ${arFont}`}>
            <Mail className="w-5 h-5 text-gold" aria-hidden="true" />
            {t.title}
          </h2>
          <p className={`text-xs text-muted-foreground mt-1 ${arFont}`}>{t.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={load}
          disabled={loading}
          className={`inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border border-border hover:border-gold text-primary transition-colors disabled:opacity-60 ${arFont}`}
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} aria-hidden="true" />
          {t.refresh}
        </button>
      </div>

      {emailOnFile && !email.trim() && (
        <p className={`text-sm text-muted-foreground ${arFont}`}>{t.emailNeeded}</p>
      )}
      {err === "email_mismatch" && (
        <p className={`text-sm text-destructive ${arFont}`}>{t.emailMismatch}</p>
      )}
      {err === "not_found" && (
        <p className={`text-sm text-destructive ${arFont}`}>{t.notFound}</p>
      )}
      {err === "network" && (
        <p className={`text-sm text-destructive ${arFont}`}>{t.network}</p>
      )}

      {logs && logs.length === 0 && !err && (
        <p className={`text-sm text-muted-foreground ${arFont}`}>{t.empty}</p>
      )}

      {logs && logs.length > 0 && (
        <ul className="divide-y divide-border/60">
          {logs.map((l) => {
            const badgeCls = l.success
              ? "bg-emerald-500/15 text-emerald-600 border-emerald-500/40"
              : l.skipped
                ? "bg-muted text-muted-foreground border-border"
                : "bg-destructive/10 text-destructive border-destructive/40";
            const badgeLabel = l.success ? t.sent : l.skipped ? t.skipped : t.failed;
            const stageLabel = t.stages[l.status] ?? l.status;
            const channelLabel = l.channel === "whatsapp" ? t.whatsapp : t.sms;
            const skipReason = l.skipped ? (t.skippedReasons[l.skipped] ?? l.skipped) : null;
            return (
              <li key={l.id} className="py-3 flex flex-col gap-1 text-sm">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[11px] font-semibold ${badgeCls}`}>
                      {l.success ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                      <span className={arFont}>{badgeLabel}</span>
                    </span>
                    <span className={`text-xs text-muted-foreground ${arFont}`}>
                      {t.via} <span className="font-semibold text-primary">{channelLabel}</span>
                      {" · "}
                      {t.stage}: <span className="font-semibold text-primary">{stageLabel}</span>
                    </span>
                  </div>
                  <span className="text-[11px] text-muted-foreground" dir="ltr">
                    {new Date(l.created_at).toLocaleString(isAr ? "ar" : "en-US")}
                  </span>
                </div>
                <div className={`text-xs text-muted-foreground flex flex-wrap gap-x-3 gap-y-1 ${arFont}`}>
                  {l.to_masked && (
                    <span>
                      {t.to}: <span className="font-mono text-foreground/80" dir="ltr">{l.to_masked}</span>
                    </span>
                  )}
                  {skipReason && (
                    <span>
                      {t.reason}: <span className="text-foreground/80">{skipReason}</span>
                    </span>
                  )}
                  {l.error && (
                    <span className="text-destructive">
                      {t.reason}: <span className="font-mono">{l.error.slice(0, 140)}</span>
                    </span>
                  )}
                  {(l.provider_status || l.provider_sid) && (
                    <span>
                      {t.provider}:{" "}
                      <span className="font-mono text-foreground/80" dir="ltr">
                        {l.provider_status ?? ""}{l.provider_sid ? ` · ${l.provider_sid}` : ""}
                      </span>
                    </span>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

