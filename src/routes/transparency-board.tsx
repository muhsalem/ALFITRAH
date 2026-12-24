import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { FiguresNotice } from "@/components/site/FiguresNotice";
import { Button } from "@/components/ui/button";
import { RefreshCw, Landmark, Sprout, ShieldCheck, FileDown } from "lucide-react";
import { getTransparencyBoard } from "@/lib/finance.functions";

export const Route = createFileRoute("/transparency-board")({
  head: () => ({
    meta: [
      { title: "لوحة الشفافيّة — التبرّعات والدفعات المسجّلة | الفطرة" },
      {
        name: "description",
        content:
          "صفحة تُنشر فيها التبرّعات والدفعات المسجّلة لكلّ خطّة وقف أو صدقة جارية عند توفّرها.",
      },
      { property: "og:title", content: "لوحة الشفافيّة | الفطرة" },
      {
        property: "og:description",
        content: "التبرّعات والدفعات المسجّلة لكلّ خطّة عند توفّرها.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/transparency-board" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/transparency-board" }],
  }),
  component: BoardPage,
});

type Board = Awaited<ReturnType<typeof getTransparencyBoard>>;

const money = (n: number) => `$${n.toLocaleString("en-US")}`;

const CADENCE_AR: Record<string, string> = {
  one_time: "دفعة واحدة",
  monthly: "اشتراك شهريّ",
  installments: "تقسيط",
};

const STATUS_AR: Record<string, string> = {
  pending: "قيد التحصيل",
  paid: "مكتمل",
  failed: "متعثّر",
  cancelled: "ملغى",
};

function BoardPage() {
  const [board, setBoard] = useState<Board | null>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  const load = useCallback(() => {
    setLoading(true);
    getTransparencyBoard()
      .then((b) => {
        setBoard(b);
        setFailed(false);
      })
      .catch((e) => {
        console.error(e);
        setBoard(null);
        setFailed(true);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    load();
    const id = setInterval(load, 60_000);
    return () => clearInterval(id);
  }, [load]);

  return (
    <div dir="rtl" className="min-h-screen bg-background">
      <SiteHeader lang="ar" />
      <main className="pt-28 pb-24 px-6">
        <section className="max-w-6xl mx-auto">
          <div className="text-[10px] tracking-[0.4em] text-gold font-display uppercase mb-3">
            TRANSPARENCY BOARD
          </div>
          <h1 className="font-display text-3xl md:text-4xl mb-3">لوحة الشفافيّة العامّة</h1>
          <p className="text-muted-foreground max-w-3xl leading-relaxed mb-6">
            هنا تُنشر التعهّدات والدفعات المستلمة والمبلغ المتبقّي لكلّ خطّة عندما تُسجَّل، دون أيّ
            بياناتٍ شخصيّة للمتبرّعين.
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-10">
            <Button variant="outline" size="sm" onClick={load} disabled={loading}>
              <RefreshCw className={`w-4 h-4 ml-2 ${loading ? "animate-spin" : ""}`} />
              تحديث الآن
            </Button>
            <Link to="/reports" className="text-sm text-gold hover:underline inline-flex items-center gap-1">
              <FileDown className="w-4 h-4" /> التقارير الشهريّة والسنويّة (PDF)
            </Link>
            <Link to="/transparency" className="text-sm text-muted-foreground hover:underline">
              سياسة توزيع المصارف
            </Link>
            {board && (
              <span className="text-xs text-muted-foreground ms-auto">
                آخر تحديث: {new Date(board.updatedAt).toLocaleTimeString("ar-EG")}
              </span>
            )}
          </div>

          {board && (
            <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-10">
                {[
                  { label: "إجمالي التعهّدات", value: money(board.totals.pledged) },
                  { label: "الدفعات المتحقّقة", value: money(board.totals.collected) },
                  { label: "المبلغ المتبقّي", value: money(board.totals.remaining) },
                  { label: "عدد الخطط", value: String(board.totals.plansCount) },
                  { label: "دفعات متعثّرة", value: String(board.totals.failedCount) },
                ].map((s) => (
                  <div key={s.label} className="p-4 rounded-xl border border-border bg-card/40">
                    <div className="text-xs text-muted-foreground mb-1">{s.label}</div>
                    <div className="font-display text-2xl text-gold">{s.value}</div>
                  </div>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-5 mb-12">
                {board.byDestination.map((d) => {
                  const Icon = d.key === "waqf" ? Landmark : Sprout;
                  const pct = d.pledged > 0 ? Math.round((d.collected / d.pledged) * 100) : 0;
                  return (
                    <div key={d.key} className="p-6 rounded-2xl border border-border bg-card/40">
                      <div className="flex items-center gap-2 mb-4">
                        <Icon className="w-5 h-5 text-gold" />
                        <h2 className="font-display text-xl">{d.labelAr}</h2>
                        <span className="text-xs text-muted-foreground ms-auto">
                          {d.plansCount} خطّة
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-muted overflow-hidden mb-2">
                        <div className="h-full bg-gold" style={{ width: `${pct}%` }} />
                      </div>
                      <div className="text-xs text-muted-foreground mb-4">تحقّق {pct}%</div>
                      <div className="grid grid-cols-3 gap-2 text-sm">
                        <div>
                          <div className="text-xs text-muted-foreground">تعهّدات</div>
                          <div>{money(d.pledged)}</div>
                        </div>
                        <div>
                          <div className="text-xs text-muted-foreground">متحقّق</div>
                          <div className="text-emerald">{money(d.collected)}</div>
                        </div>
                        <div>
                          <div className="text-xs text-muted-foreground">متبقٍّ</div>
                          <div>{money(d.remaining)}</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <h2 className="font-display text-2xl mb-4">الخطط الجارية</h2>
              <div className="overflow-x-auto rounded-xl border border-border">
                <table className="w-full text-sm">
                  <thead className="bg-card/60 text-muted-foreground text-xs">
                    <tr>
                      <th className="p-3 text-start">رقم الإيصال</th>
                      <th className="p-3 text-start">الوجهة</th>
                      <th className="p-3 text-start">نوع الخطّة</th>
                      <th className="p-3 text-start">تعهّد</th>
                      <th className="p-3 text-start">متحقّق</th>
                      <th className="p-3 text-start">متبقٍّ</th>
                      <th className="p-3 text-start">الحالة</th>
                    </tr>
                  </thead>
                  <tbody>
                    {board.plans.length === 0 && (
                      <tr>
                        <td colSpan={7} className="p-6 text-center text-muted-foreground">
                          لا توجد خطط مسجّلة بعد.
                        </td>
                      </tr>
                    )}
                    {board.plans.map((p, i) => (
                      <tr key={i} className="border-t border-border/60">
                        <td className="p-3 font-mono text-xs">{p.receiptMasked}</td>
                        <td className="p-3">
                          {p.destination === "waqf" ? "وقف دائم" : "صدقة جارية"}
                        </td>
                        <td className="p-3">
                          {CADENCE_AR[p.cadence] ?? p.cadence}
                          {p.installments && p.installments > 1 ? ` (${p.installments})` : ""}
                        </td>
                        <td className="p-3">{money(p.pledged)}</td>
                        <td className="p-3 text-emerald">{money(p.collected)}</td>
                        <td className="p-3">{money(p.remaining)}</td>
                        <td className="p-3">{STATUS_AR[p.status] ?? p.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-8 p-5 rounded-xl border border-border bg-card/30 text-sm text-muted-foreground flex gap-3">
                <ShieldCheck className="w-5 h-5 text-gold shrink-0" />
                <p>
                  تُسجَّل كلّ دفعة عبر إشعارٍ موقَّع (Webhook) من مزوّد الدفع، ويُتحقّق من توقيعه
                  قبل تحديث الحالة، ثمّ يُحفظ في سجلٍّ للمراجعة. أرقام الإيصالات معروضة مختصرة
                  حمايةً لخصوصيّة المتبرّعين.
                </p>
              </div>
            </>
          )}

          {!loading && !board && <FiguresNotice failed={failed} />}

          {loading && !board && <p className="text-sm text-muted-foreground">جارٍ التحميل…</p>}
        </section>
      </main>
    </div>
  );
}
