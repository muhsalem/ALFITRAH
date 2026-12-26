import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { FulfilmentBars, MoneyList } from "@/components/site/MoneyList";
import { FiguresNotice } from "@/components/site/FiguresNotice";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { FileDown, RefreshCw, FileText, ExternalLink, Landmark, Sprout } from "lucide-react";
import { formatMoney, type CurrencyTotals } from "@/lib/finance-totals";
import { getImpactReport, listReportPeriods } from "@/lib/finance.functions";

export const Route = createFileRoute("/reports")({
  head: () => ({
    meta: [
      { title: "التقارير الشهريّة والسنويّة لأثر التبرّعات | الفطرة" },
      {
        name: "description",
        content:
          "تقارير دوريّة تلخّص أثر التبرّعات لكلّ وجهة (وقف دائم وصدقة جارية) مع مصادر البيانات وروابط المستندات، وإمكانيّة تنزيل التقرير PDF.",
      },
      { property: "og:title", content: "تقارير أثر التبرّعات | الفطرة" },
      {
        property: "og:description",
        content: "تقارير شهريّة وسنويّة لأثر التبرّعات مع مصادر البيانات وروابط المستندات.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/reports" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/reports" }],
  }),
  component: ReportsPage,
});

type Report = Awaited<ReturnType<typeof getImpactReport>>;

const moneyText = (
  totals: readonly CurrencyTotals[],
  figure: "pledged" | "collected" | "remaining" | "failed" | "refunded",
) => totals.map((t) => formatMoney(t[figure], t.currency)).join("<br/>") || "—";

function ReportsPage() {
  const [periodType, setPeriodType] = useState<"monthly" | "annual">("monthly");
  const [periods, setPeriods] = useState<{ months: string[]; years: string[] }>({
    months: [],
    years: [],
  });
  const [periodKey, setPeriodKey] = useState<string>("");
  const [report, setReport] = useState<Report | null>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);

  useEffect(() => {
    listReportPeriods()
      .then((p) => {
        setPeriods(p);
        setPeriodKey(p.months[0] ?? "");
      })
      .catch((e) => {
        console.error(e);
        setFailed(true);
        setLoading(false);
      });
  }, []);

  const options = periodType === "monthly" ? periods.months : periods.years;

  useEffect(() => {
    if (!options.length) return;
    if (!options.includes(periodKey)) setPeriodKey(options[0]!);
  }, [periodType, options, periodKey]);

  const load = useCallback(() => {
    if (!periodKey) return;
    setLoading(true);
    getImpactReport({ data: { period_type: periodType, period_key: periodKey } })
      .then((r) => {
        setReport(r);
        setFailed(false);
      })
      .catch((e) => {
        console.error(e);
        setReport(null);
        setFailed(true);
      })
      .finally(() => setLoading(false));
  }, [periodType, periodKey]);

  useEffect(() => {
    load();
  }, [load]);

  const periodLabel = useMemo(() => {
    if (!periodKey) return "";
    if (periodType === "annual") return `سنة ${periodKey}`;
    const [y, m] = periodKey.split("-");
    const names = [
      "يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو",
      "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر",
    ];
    return `${names[Number(m) - 1] ?? m} ${y}`;
  }, [periodType, periodKey]);

  async function downloadPdf() {
    if (!report) return;
    setPdfLoading(true);
    try {
      const [{ default: html2canvas }, jspdfMod] = await Promise.all([
        import("html2canvas"),
        import("jspdf"),
      ]);
      const JsPDF = jspdfMod.jsPDF;
      const node = buildReportNode(report, periodLabel, periodType);
      document.body.appendChild(node);
      const canvas = await html2canvas(node, { scale: 2, backgroundColor: "#ffffff", useCORS: true });
      document.body.removeChild(node);
      const img = canvas.toDataURL("image/png");
      const pdf = new JsPDF({ unit: "pt", format: "a4" });
      const pageW = pdf.internal.pageSize.getWidth();
      const pageH = pdf.internal.pageSize.getHeight();
      const margin = 28;
      const w = pageW - margin * 2;
      const h = (canvas.height * w) / canvas.width;
      let remaining = h;
      let position = margin;
      pdf.addImage(img, "PNG", margin, position, w, h);
      remaining -= pageH - margin * 2;
      while (remaining > 0) {
        pdf.addPage();
        position = margin - (h - remaining);
        pdf.addImage(img, "PNG", margin, position, w, h);
        remaining -= pageH - margin * 2;
      }
      pdf.save(
        `Al-Fitrah-Impact-${periodType === "annual" ? "Annual" : "Monthly"}-${report.periodKey}.pdf`,
      );
      toast.success("تمّ تنزيل التقرير");
    } catch (e) {
      console.error(e);
      toast.error("تعذّر إنشاء ملف PDF");
    } finally {
      setPdfLoading(false);
    }
  }

  return (
    <div dir="rtl" className="min-h-screen bg-background">
      <SiteHeader lang="ar" />
      <main className="pt-28 pb-24 px-6">
        <section className="max-w-5xl mx-auto">
          <div className="text-[10px] tracking-[0.4em] text-gold font-display uppercase mb-3">
            IMPACT REPORTS
          </div>
          <h1 className="font-display text-3xl md:text-4xl mb-3">
            تقارير أثر التبرّعات — شهريّة وسنويّة
          </h1>
          <p className="text-muted-foreground max-w-3xl leading-relaxed mb-8">
            كلّ تقريرٍ يلخّص ما تعهّد به المتبرّعون وما تحقّق فعليًّا لكلّ وجهة (وقف دائم / صدقة
            جارية)، مع بيان مصادر البيانات وروابط المستندات الداعمة، ولا يُنشر إلّا لفترةٍ لها بيانات
            مسجّلة.
          </p>

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-3 mb-10 p-4 rounded-xl border border-border bg-card/40">
            <div className="inline-flex rounded-lg border border-border overflow-hidden">
              {(["monthly", "annual"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setPeriodType(t)}
                  className={`px-4 py-2 text-sm transition ${
                    periodType === t ? "bg-gold text-background" : "hover:bg-muted"
                  }`}
                >
                  {t === "monthly" ? "شهريّ" : "سنويّ"}
                </button>
              ))}
            </div>

            <select
              value={periodKey}
              onChange={(e) => setPeriodKey(e.target.value)}
              className="bg-background border border-border rounded-lg px-3 py-2 text-sm"
              aria-label="اختر الفترة"
            >
              {options.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>

            <Button variant="outline" size="sm" onClick={load} disabled={loading}>
              <RefreshCw className={`w-4 h-4 ml-2 ${loading ? "animate-spin" : ""}`} />
              تحديث
            </Button>
            <Button size="sm" onClick={downloadPdf} disabled={!report || pdfLoading}>
              <FileDown className="w-4 h-4 ml-2" />
              {pdfLoading ? "جارٍ الإنشاء…" : "تنزيل التقرير PDF"}
            </Button>
            <Link
              to="/transparency-board"
              className="text-sm text-gold hover:underline ms-auto inline-flex items-center gap-1"
            >
              لوحة الشفافيّة <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>

          {report && (
            <>
              <h2 className="font-display text-2xl mb-4">{periodLabel}</h2>

              {/* Totals */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                {[
                  { label: "إجمالي التعهّدات", value: <MoneyList totals={report.totals.amounts} figure="pledged" /> },
                  { label: "المتحقّق فعليًّا", value: <MoneyList totals={report.totals.amounts} figure="collected" /> },
                  { label: "المتبقّي", value: <MoneyList totals={report.totals.amounts} figure="remaining" /> },
                  { label: "عدد التعهّدات", value: String(report.totals.pledgesCount) },
                ].map((s) => (
                  <div key={s.label} className="p-4 rounded-xl border border-border bg-card/40">
                    <div className="text-xs text-muted-foreground mb-1">{s.label}</div>
                    <div className="font-display text-xl text-gold">{s.value}</div>
                  </div>
                ))}
              </div>

              {/* Per destination */}
              <div className="grid md:grid-cols-2 gap-5 mb-12">
                {report.destinations.map((d) => {
                  const Icon = d.key === "waqf" ? Landmark : Sprout;
                  return (
                    <div key={d.key} className="p-6 rounded-2xl border border-border bg-card/40">
                      <div className="flex items-center gap-2 mb-4">
                        <Icon className="w-5 h-5 text-gold" />
                        <h3 className="font-display text-xl">{d.labelAr}</h3>
                        <span className="text-xs text-muted-foreground ms-auto">{d.labelEn}</span>
                      </div>
                      <FulfilmentBars totals={d.amounts} />
                      <dl className="grid grid-cols-2 gap-y-2 text-sm">
                        <dt className="text-muted-foreground">تعهّدات</dt>
                        <dd><MoneyList totals={d.amounts} figure="pledged" /></dd>
                        <dt className="text-muted-foreground">متحقّق</dt>
                        <dd className="text-emerald"><MoneyList totals={d.amounts} figure="collected" /></dd>
                        <dt className="text-muted-foreground">متبقٍّ</dt>
                        <dd><MoneyList totals={d.amounts} figure="remaining" /></dd>
                        <dt className="text-muted-foreground">دفعات متعثّرة</dt>
                        <dd><MoneyList totals={d.amounts} figure="failed" /></dd>
                        <dt className="text-muted-foreground">مستردّ</dt>
                        <dd><MoneyList totals={d.amounts} figure="refunded" /></dd>
                        <dt className="text-muted-foreground">خطط متكرّرة</dt>
                        <dd>{d.recurringCount}</dd>
                      </dl>
                    </div>
                  );
                })}
              </div>

              {/* Documents */}
              <h3 className="font-display text-xl mb-3">المستندات الداعمة</h3>
              {report.documents.length === 0 ? (
                <p className="text-sm text-muted-foreground mb-8">
                  لم تُنشر بعدُ مستنداتٌ لهذه الفترة.
                </p>
              ) : (
                <ul className="space-y-2 mb-8">
                  {report.documents.map((doc, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-3 p-3 rounded-lg border border-border bg-card/30"
                    >
                      <FileText className="w-4 h-4 text-gold shrink-0" />
                      <span className="text-sm">{doc.title}</span>
                      {doc.source && (
                        <span className="text-xs text-muted-foreground">— {doc.source}</span>
                      )}
                      {doc.url && (
                        <a
                          href={doc.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ms-auto text-xs text-gold hover:underline inline-flex items-center gap-1"
                        >
                          فتح المستند <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              )}

              {/* Sources */}
              <h3 className="font-display text-xl mb-3">مصادر البيانات</h3>
              <ul className="list-disc ps-6 space-y-1 text-sm text-muted-foreground mb-6">
                {report.sources.map((s, i) => (
                  <li key={i}>{s.ar}</li>
                ))}
              </ul>
              <p className="text-xs text-muted-foreground">
                أُنشئ هذا التقرير تلقائيًّا في{" "}
                {new Date(report.generatedAt).toLocaleString("ar-EG")} — للاطّلاع على سياسة توزيع
                المصارف راجع{" "}
                <Link to="/transparency" className="text-gold hover:underline">
                  صفحة الشفافيّة
                </Link>
                .
              </p>
            </>
          )}

          {!loading && !report && <FiguresNotice failed={failed} period={periodLabel} />}

          {loading && !report && (
            <p className="text-sm text-muted-foreground">جارٍ تحميل التقرير…</p>
          )}
        </section>
      </main>
    </div>
  );
}

function buildReportNode(r: NonNullable<Report>, periodLabel: string, periodType: "monthly" | "annual") {
  const el = document.createElement("div");
  el.style.cssText =
    "position:fixed;left:-10000px;top:0;width:820px;padding:40px;background:#ffffff;color:#111;font-family:'Segoe UI',Tahoma,Arial,sans-serif;direction:rtl;";
  const row = (a: string, b: string) =>
    `<tr><td style="padding:6px 10px;border:1px solid #e5e5e5">${a}</td><td style="padding:6px 10px;border:1px solid #e5e5e5">${b}</td></tr>`;
  el.innerHTML = `
    <div style="border-bottom:3px solid #c9a227;padding-bottom:12px;margin-bottom:20px">
      <div style="font-size:22px;font-weight:700">الفطرة — تقرير أثر التبرّعات</div>
      <div style="color:#666;font-size:13px">${periodType === "annual" ? "تقرير سنويّ" : "تقرير شهريّ"} · ${periodLabel}</div>
    </div>
    <table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:20px">
      ${row("إجمالي التعهّدات", moneyText(r.totals.amounts, "pledged"))}
      ${row("المتحقّق فعليًّا", moneyText(r.totals.amounts, "collected"))}
      ${row("المتبقّي", moneyText(r.totals.amounts, "remaining"))}
      ${row("دفعات متعثّرة", moneyText(r.totals.amounts, "failed"))}
      ${row("مبالغ مستردّة", moneyText(r.totals.amounts, "refunded"))}
      ${row("عدد التعهّدات", String(r.totals.pledgesCount))}
    </table>
    ${r.destinations
      .map(
        (d) => `
      <div style="margin-bottom:16px">
        <div style="font-size:16px;font-weight:700;margin-bottom:6px">${d.labelAr} (${d.labelEn})</div>
        <table style="width:100%;border-collapse:collapse;font-size:13px">
          ${row("تعهّدات", moneyText(d.amounts, "pledged"))}
          ${row("متحقّق", moneyText(d.amounts, "collected"))}
          ${row("متبقٍّ", moneyText(d.amounts, "remaining"))}
          ${row(
            "نسبة التحقّق",
            d.amounts
              .filter((t) => t.pledged > 0)
              .map((t) => `${t.currency}\u00a0${t.fulfilmentPct}%`)
              .join("<br/>") || "—",
          )}
          ${row("عدد الدفعات المسجّلة", String(d.paymentsCount))}
          ${row("خطط متكرّرة", String(d.recurringCount))}
        </table>
      </div>`,
      )
      .join("")}
    <div style="font-size:15px;font-weight:700;margin:18px 0 6px">المستندات الداعمة</div>
    <div style="font-size:12px;color:#333">${
      r.documents.length
        ? r.documents
            .map((d) => `• ${d.title}${d.source ? ` — ${d.source}` : ""}${d.url ? ` (${d.url})` : ""}`)
            .join("<br/>")
        : "لم تُنشر مستندات لهذه الفترة بعد."
    }</div>
    <div style="font-size:15px;font-weight:700;margin:18px 0 6px">مصادر البيانات</div>
    <div style="font-size:12px;color:#333">${r.sources.map((s) => `• ${s.ar}`).join("<br/>")}</div>
    <div style="margin-top:24px;font-size:11px;color:#777;border-top:1px solid #eee;padding-top:10px">
      أُنشئ تلقائيًّا في ${new Date(r.generatedAt).toLocaleString("ar-EG")} · منصّة الفطرة
    </div>`;
  return el;
}
