import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Button } from "@/components/ui/button";
import { RefreshCw, TrendingUp } from "lucide-react";
import { getAbStats, type AbStats, type AbTimelinePoint } from "@/lib/ab.functions";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/admin/ab-stats")({
  component: AbStatsPage,
  head: () => ({
    meta: [
      { title: "A/B Stats — البيّنة" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
});

const EVENT_LABELS: Record<string, string> = {
  assigned: "تعيين المتغيّر",
  impression: "مشاهدة القسم",
  quote_click: "تفاعل مع الشهادات",
  fatiha_play: "تشغيل الفاتحة",
  fatiha_complete: "إكمال الفاتحة",
  cta_journey_click: "نقر على «ابدأ مسار القراءة»",
  cta_reflect_click: "نقر على «بوّابة التأمل»",
  journey_start: "دخول صفحة المسار",
};

function AbStatsPage() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [stats, setStats] = useState<AbStats | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setAuthed(!!data.session);
    });
  }, []);

  async function load() {
    setLoading(true);
    setErr(null);
    try {
      const s = await getAbStats({ data: { experiment: "first_impression_v1" } });
      setStats(s);
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (authed) load();
  }, [authed]);

  if (authed === null) return null;

  if (!authed) {
    return (
      <div dir="rtl" className="min-h-screen bg-background text-foreground">
        <SiteHeader />
        <main className="mx-auto max-w-lg px-4 py-16 text-center">
          <h1 className="text-2xl font-bold mb-3">مطلوب تسجيل الدخول</h1>
          <p className="text-muted-foreground mb-6">
            هذه اللوحة للإدارة فقط. سجّل الدخول للاطلاع على نتائج التجربة.
          </p>
          <a
            href="/auth"
            className="inline-flex items-center px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold"
          >
            تسجيل الدخول
          </a>
        </main>
      </div>
    );
  }

  const variants = stats ? Object.keys(stats.conversion).sort() : [];
  const allEvents = new Set<string>();
  if (stats) {
    for (const v of Object.keys(stats.totals)) {
      for (const e of Object.keys(stats.totals[v])) allEvents.add(e);
    }
  }
  const eventList = Array.from(allEvents).sort((a, b) => {
    const order = Object.keys(EVENT_LABELS);
    const ai = order.indexOf(a);
    const bi = order.indexOf(b);
    return (ai < 0 ? 99 : ai) - (bi < 0 ? 99 : bi);
  });

  return (
    <div dir="rtl" className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-4xl px-4 py-10">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2">
              <TrendingUp className="h-6 w-6 text-primary" />
              نتائج تجربة الانطباع الأول
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              تجربة <code>first_impression_v1</code> — المتغيّر A: الشهادات
              أوّلًا. المتغيّر B: الفاتحة أوّلًا.
            </p>
          </div>
          <Button variant="outline" onClick={load} disabled={loading}>
            <RefreshCw className={`h-4 w-4 me-1 ${loading ? "animate-spin" : ""}`} />
            تحديث
          </Button>
        </div>

        {err && (
          <div className="rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm mb-6">
            {err}
          </div>
        )}

        {stats && variants.length === 0 && (
          <p className="text-muted-foreground">لا توجد بيانات بعد.</p>
        )}

        {stats && variants.length > 0 && (
          <>
            {/* Significance banner */}
            {(() => {
              if (variants.length < 2) return null;
              const [a, b] = variants;
              const ca = stats.conversion[a];
              const cb = stats.conversion[b];
              if (!ca?.impressions || !cb?.impressions) return null;
              const p1 = ca.rate, p2 = cb.rate;
              const n1 = ca.impressions, n2 = cb.impressions;
              const p = (ca.journeyStarts + cb.journeyStarts) / (n1 + n2);
              const se = Math.sqrt(p * (1 - p) * (1 / n1 + 1 / n2));
              const z = se > 0 ? (p2 - p1) / se : 0;
              const absZ = Math.abs(z);
              // two-tailed p-value approx via erfc
              const erfc = (x: number) => {
                const t = 1 / (1 + 0.3275911 * Math.abs(x));
                const y =
                  1 -
                  (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t -
                    0.284496736) *
                    t +
                    0.254829592) *
                    t *
                    Math.exp(-x * x);
                return x >= 0 ? 1 - y : 1 + y;
              };
              const pValue = erfc(absZ / Math.SQRT2);
              const winner = p2 > p1 ? b : a;
              const loser = winner === a ? b : a;
              const lift =
                p1 > 0 && p2 > 0
                  ? (((winner === b ? p2 : p1) / (loser === b ? p2 : p1)) - 1) * 100
                  : 0;
              const significant = pValue < 0.05 && n1 >= 100 && n2 >= 100;
              return (
                <div
                  className={`rounded-2xl border p-4 mb-6 text-sm ${
                    significant
                      ? "border-emerald/40 bg-emerald/5"
                      : "border-border/60 bg-muted/20"
                  }`}
                >
                  {significant ? (
                    <>
                      ✅ <b>المتغيّر {winner}</b> يتفوّق بفارق{" "}
                      <b>{lift.toFixed(1)}%</b> — دلالة إحصائية{" "}
                      (p={pValue.toFixed(3)}, z={z.toFixed(2)}).
                    </>
                  ) : (
                    <>
                      ⏳ لا توجد دلالة إحصائية بعد (p={pValue.toFixed(3)}, z=
                      {z.toFixed(2)}). تحتاج مزيدًا من الزوّار (الحد الأدنى ~100
                      لكل متغيّر).
                    </>
                  )}
                </div>
              );
            })()}

            {/* Conversion cards */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {variants.map((v) => {
                const c = stats.conversion[v];
                const pct = (c.rate * 100).toFixed(1);
                const other = variants.find((x) => x !== v);
                const isWinner =
                  other &&
                  stats.conversion[v].rate > stats.conversion[other].rate &&
                  stats.conversion[v].impressions >= 50;
                return (
                  <div
                    key={v}
                    className={`rounded-2xl border p-5 ${
                      isWinner
                        ? "border-gold/60 bg-gold/5 shadow-glow"
                        : "border-border/60 bg-card/50"
                    }`}
                  >
                    <div className="text-xs text-muted-foreground mb-1 flex items-center justify-between">
                      <span>
                        المتغيّر {v} —{" "}
                        {v === "A" ? "الشهادات أوّلًا" : "الفاتحة أوّلًا"}
                      </span>
                      {isWinner && (
                        <span className="text-gold font-bold">★ الأعلى</span>
                      )}
                    </div>
                    <div className="text-3xl font-bold text-primary">{pct}%</div>
                    <div className="text-sm text-muted-foreground mt-1">
                      تحويل إلى المسار: {c.journeyStarts} من {c.impressions}{" "}
                      مشاهدة
                    </div>
                    <div className="text-xs text-muted-foreground mt-2">
                      زوّار فريدون: {stats.visitors[v] ?? 0}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Funnel chart */}
            <div className="rounded-2xl border border-border/60 bg-card/50 p-5 mb-8">
              <h2 className="text-lg font-bold mb-1">مسار التحويل (Funnel)</h2>
              <p className="text-xs text-muted-foreground mb-5">
                مشاهدة → تفاعل (فاتحة/شهادات) → نقر «ابدأ الرحلة» → دخول
                صفحة المسار. النِّسب محسوبة من قمّة القمع لكل متغيّر.
              </p>
              <div className={`grid gap-6 ${variants.length > 1 ? "md:grid-cols-2" : ""}`}>
                {variants.map((v) => {
                  const t = stats.totals[v] ?? {};
                  const steps = [
                    { key: "impression", label: "مشاهدة القسم", count: t.impression ?? 0 },
                    {
                      key: "engage",
                      label: "تفاعل (فاتحة/شهادات)",
                      count: (t.fatiha_play ?? 0) + (t.quote_click ?? 0),
                    },
                    {
                      key: "cta",
                      label: "نقر «ابدأ الرحلة»",
                      count: t.cta_journey_click ?? 0,
                    },
                    {
                      key: "journey_start",
                      label: "دخول صفحة المسار",
                      count: t.journey_start ?? 0,
                    },
                  ];
                  const top = Math.max(steps[0].count, 1);
                  return (
                    <div key={v} className="space-y-2">
                      <div className="text-sm font-semibold mb-2">
                        المتغيّر {v} —{" "}
                        <span className="text-muted-foreground font-normal">
                          {v === "A" ? "الشهادات أوّلًا" : "الفاتحة أوّلًا"}
                        </span>
                      </div>
                      {steps.map((s, i) => {
                        const pctOfTop = (s.count / top) * 100;
                        const prev = i > 0 ? steps[i - 1].count : s.count;
                        const dropRate = prev > 0 ? ((prev - s.count) / prev) * 100 : 0;
                        const conv = top > 0 ? (s.count / top) * 100 : 0;
                        const worstDrop = i > 0 && dropRate >= 60 && prev >= 20;
                        return (
                          <div key={s.key}>
                            <div className="flex items-baseline justify-between text-xs mb-1">
                              <span className="font-medium">{s.label}</span>
                              <span className="tabular-nums text-muted-foreground">
                                {s.count} · {conv.toFixed(1)}%
                                {i > 0 && (
                                  <span className={`ms-2 ${worstDrop ? "text-destructive font-bold" : ""}`}>
                                    ▼ {dropRate.toFixed(0)}%
                                  </span>
                                )}
                              </span>
                            </div>
                            <div className="h-6 rounded-md bg-muted overflow-hidden">
                              <div
                                className={`h-full transition-all ${
                                  i === steps.length - 1
                                    ? "bg-gradient-to-l from-gold to-primary"
                                    : "bg-gradient-to-l from-primary to-primary/50"
                                }`}
                                style={{ width: `${Math.max(pctOfTop, 2)}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                      {(() => {
                        const drops = steps.slice(1).map((s, i) => ({
                          label: `${steps[i].label} → ${s.label}`,
                          rate: steps[i].count > 0 ? ((steps[i].count - s.count) / steps[i].count) * 100 : 0,
                          prev: steps[i].count,
                        }));
                        const worst = drops
                          .filter((d) => d.prev >= 20)
                          .sort((a, b) => b.rate - a.rate)[0];
                        if (!worst) return null;
                        return (
                          <div className="mt-3 text-xs rounded-lg border border-destructive/30 bg-destructive/5 p-2">
                            أكبر هبوط: <b>{worst.label}</b> ({worst.rate.toFixed(0)}%)
                          </div>
                        );
                      })()}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Timeline chart */}
            <TimelineChart timeline={stats.timeline} />

            {/* Detailed table */}



            <div className="rounded-2xl border border-border/60 overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-muted/40">
                  <tr>
                    <th className="text-start p-3">الحدث</th>
                    {variants.map((v) => (
                      <th key={v} className="text-center p-3 w-24">
                        {v}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {eventList.map((e) => (
                    <tr key={e} className="border-t border-border/40">
                      <td className="p-3">
                        <div className="font-medium">
                          {EVENT_LABELS[e] ?? e}
                        </div>
                        <div className="text-xs text-muted-foreground font-mono">
                          {e}
                        </div>
                      </td>
                      {variants.map((v) => (
                        <td key={v} className="p-3 text-center tabular-nums">
                          {stats.totals[v]?.[e] ?? 0}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-xs text-muted-foreground mt-4 leading-relaxed">
              «التحويل» = زوّار وصلوا لصفحة <code>/journey</code> بعد رؤية
              الانطباع الأول (مرّة واحدة لكل زائر). البيانات مجهولة الهوية
              (معرّف عشوائي في المتصفح فقط).
            </p>
          </>
        )}
      </main>
    </div>
  );
}
