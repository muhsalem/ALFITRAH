import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Button } from "@/components/ui/button";
import { getImpactStats } from "@/lib/impact.functions";
import { Heart, Gift, BookOpen, Users, TrendingUp, Calendar, Sparkles, Loader2 } from "lucide-react";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/impact")({
  head: () => ({
    meta: [
      { title: "شاشة الأثر — تقدّم الوقف | البيّنة" },
      { name: "description", content: "لوحة شفافة تعرض إجمالي المساهمات، المستفيدين، وتحديثات دورية من جهة الوقف." },
      { property: "og:title", content: "شاشة الأثر — تقدّم الوقف | البيّنة" },
      { property: "og:description", content: "شفافيّة كاملة لأثر تبرّعك: أرقام حيّة وتحديثات دوريّة." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/impact" },
    ],
    links: [{ rel: "canonical", href: "/impact" }],
  }),
  component: ImpactPage,
});

type Stats = Awaited<ReturnType<typeof getImpactStats>>;

const UPDATES = [
  {
    date: "2026-07-15",
    title: "توزيع 320 هديّة للمسلمين الجدد",
    body: "أُرسلت صناديق الهدية (مصحف، سواك، لباس شرعيّ، أذكار) إلى 27 دولة خلال الأسبوعين الماضيين، بفضل تبرّعاتكم.",
    tag: "توزيع",
  },
  {
    date: "2026-07-01",
    title: "إطلاق ترجمات جديدة (كوريّ، سواحيليّ، أوردو)",
    body: "أُضيفت ثلاث لغات إلى المسار التعليميّ، ما رفع عدد اللغات المدعومة إلى 15 لغة.",
    tag: "منتج",
  },
  {
    date: "2026-06-20",
    title: "اعتماد لجنة استشاريّة شرعيّة",
    body: "انضمّ ثلاثة علماء إلى الهيئة الاستشاريّة لمراجعة المحتوى الشرعيّ للمسار وضمان دقّته العقديّة.",
    tag: "حوكمة",
  },
  {
    date: "2026-06-05",
    title: "متابعة 40 يومًا: 1,240 مسلمًا جديدًا",
    body: "برنامج المتابعة اليوميّة يخدم حاليًّا أكثر من 1,240 مسلمًا جديدًا، بمعدّل إتمام 62٪.",
    tag: "أثر",
  },
];

function ImpactPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const load = () => {
    setRefreshing(true);
    return getImpactStats()
      .then((s) => {
        setStats(s);
        setErr(null);
      })
      .catch((e) => setErr(String(e?.message ?? e)))
      .finally(() => setRefreshing(false));
  };

  useEffect(() => {
    load();
    const t = setInterval(load, 60000);
    return () => clearInterval(t);
  }, []);

  const fmt = (n: number) => new Intl.NumberFormat("ar-EG").format(n);


  return (
    <main dir="rtl" className="min-h-screen bg-background text-foreground">
      <SiteHeader lang="ar" />

      <section className="max-w-5xl mx-auto px-6 pt-28 pb-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-xs tracking-[0.35em] font-display text-gold uppercase mb-3">
            <TrendingUp className="w-4 h-4" /> IMPACT · TRANSPARENCY
          </div>
          <h1 className="font-arabic text-3xl md:text-5xl font-bold text-primary mb-3">شاشة الأثر</h1>
          <p className="font-arabic text-foreground/75 leading-loose max-w-2xl mx-auto">
            كلّ ريال يُوثَّق. هذه لوحة حيّة تعرض تقدّم الوقف الرقميّ وأثر تبرّعاتكم — تُحدَّث مع كلّ عمليّة.
          </p>
        </div>

        {/* Stats */}
        {err && (
          <div className="bg-destructive/10 border border-destructive/30 text-destructive rounded-2xl p-4 mb-6 font-arabic text-sm">
            تعذّر جلب الأرقام حاليًّا: {err}
          </div>
        )}
        {!stats && !err && (
          <div className="flex items-center justify-center py-16 text-muted-foreground">
            <Loader2 className="w-6 h-6 animate-spin" />
          </div>
        )}

        {stats && (
          <>
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="inline-flex items-center gap-2 font-arabic text-xs text-muted-foreground">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500/70" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                </span>
                مؤشرات حيّة — تُحدَّث تلقائيًّا كل دقيقة
              </div>
              <Button variant="ghost" size="sm" className="font-arabic" onClick={() => load()} disabled={refreshing}>
                {refreshing ? <Loader2 className="w-4 h-4 animate-spin" /> : "تحديث الآن"}
              </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
              <StatCard icon={<Heart className="w-5 h-5" />} label="إجماليّ المبالغ المجمّعة" value={`$${fmt(stats.totalUSD)}`} sub={`آخر 30 يومًا: $${fmt(stats.last30Total)}`} delta={stats.amountChangePct} accent />
              <StatCard icon={<Users className="w-5 h-5" />} label="المتبرّعون" value={fmt(stats.supportersCount)} sub={`${fmt(stats.last30Count)} خلال الشهر`} delta={stats.supportersChangePct} />
              <StatCard icon={<Gift className="w-5 h-5" />} label="هدايا مُرسلة" value={fmt(stats.giftsCount)} sub="صناديق للمسلمين الجدد" />
              <StatCard icon={<BookOpen className="w-5 h-5" />} label="طلّاب المسار" value={fmt(stats.seekers + stats.followCount)} sub="نشطون في التعلّم" />
            </div>

            {/* Top spending */}
            <div className="bg-card border border-border/60 rounded-3xl p-6 md:p-8 mb-10">
              <h2 className="font-arabic text-xl font-bold text-primary mb-1">أبرز أوجه الصرف</h2>
              <p className="font-arabic text-sm text-muted-foreground mb-6">
                توزيع المبالغ المجمّعة على أوجه الأثر، مرتّبة من الأكبر إلى الأصغر.
              </p>
              <div className="space-y-4">
                {stats.spending.map((a) => (
                  <div key={a.key}>
                    <div className="flex justify-between text-sm font-arabic mb-1.5 gap-3">
                      <span className="text-foreground/80">{a.labelAr}</span>
                      <span className="text-gold font-bold">
                        ${fmt(a.spentUSD)} · {a.sharePct}٪
                      </span>
                    </div>
                    <div className="h-2.5 bg-border/40 rounded-full overflow-hidden">
                      <div className="h-full bg-gold-gradient transition-all" style={{ width: `${a.sharePct}%` }} />
                    </div>
                    <div className="font-arabic text-[11px] text-muted-foreground mt-1">
                      خلال آخر 30 يومًا: ${fmt(a.last30USD)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Goals vs last update */}
            <div className="bg-card border border-border/60 rounded-3xl p-6 md:p-8 mb-10">
              <h2 className="font-arabic text-xl font-bold text-primary mb-1">الأهداف الحالية مقارنةً بآخر تحديث</h2>
              <p className="font-arabic text-sm text-muted-foreground mb-6">
                الشريط الفاتح = ما كان عليه الحال في آخر تحديث (قبل 30 يومًا)، والذهبيّ = الوضع الآن.
              </p>
              <div className="space-y-6">
                {stats.goals.map((g) => (
                  <div key={g.key}>
                    <div className="flex justify-between items-baseline text-sm font-arabic mb-2 gap-3">
                      <span className="text-foreground/80 font-bold">{g.labelAr}</span>
                      <span className="text-muted-foreground">
                        ${fmt(g.currentUSD)} من ${fmt(g.targetUSD)}
                      </span>
                    </div>
                    <div className="relative h-3 bg-border/40 rounded-full overflow-hidden">
                      <div className="absolute inset-y-0 right-0 bg-gold/25" style={{ width: `${g.lastUpdatePct}%` }} />
                      <div className="absolute inset-y-0 right-0 bg-gold-gradient" style={{ width: `${g.currentPct}%`, opacity: 0.9 }} />
                    </div>
                    <div className="flex justify-between font-arabic text-[11px] mt-1.5">
                      <span className="text-muted-foreground">آخر تحديث: {g.lastUpdatePct}٪</span>
                      <span className={g.deltaUSD > 0 ? "text-emerald-500 font-bold" : "text-muted-foreground"}>
                        {g.deltaUSD > 0 ? `+$${fmt(g.deltaUSD)} (+${g.currentPct - g.lastUpdatePct} نقطة)` : "بلا تغيّر منذ آخر تحديث"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 grid sm:grid-cols-2 gap-3 font-arabic text-sm">
                <div className="rounded-2xl border border-border/60 p-4">
                  <div className="text-muted-foreground text-xs mb-1">آخر 30 يومًا</div>
                  <div className="text-primary font-bold text-lg">${fmt(stats.last30Total)}</div>
                </div>
                <div className="rounded-2xl border border-border/60 p-4">
                  <div className="text-muted-foreground text-xs mb-1">الـ30 يومًا السابقة</div>
                  <div className="text-primary font-bold text-lg">${fmt(stats.prev30Total)}</div>
                </div>
              </div>
            </div>
          </>
        )}


        {/* Updates */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-6">
            <Calendar className="w-5 h-5 text-gold" />
            <h2 className="font-arabic text-2xl font-bold text-primary">تحديثات دوريّة من جهة الوقف</h2>
          </div>
          <div className="space-y-4">
            {UPDATES.map((u, i) => (
              <article key={i} className="bg-card border border-border/60 rounded-2xl p-5 hover:border-gold/50 transition">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gold/15 text-gold tracking-wider">{u.tag}</span>
                  <time className="text-xs text-muted-foreground font-arabic">{new Date(u.date).toLocaleDateString("ar-EG", { year: "numeric", month: "long", day: "numeric" })}</time>
                </div>
                <h3 className="font-arabic text-lg font-bold text-primary mb-1">{u.title}</h3>
                <p className="font-arabic text-sm text-foreground/75 leading-relaxed">{u.body}</p>
              </article>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-br from-gold/10 to-primary/5 border border-gold/30 rounded-3xl p-8 text-center">
          <Sparkles className="w-8 h-8 text-gold mx-auto mb-3" />
          <h2 className="font-arabic text-2xl font-bold text-primary mb-2">كن جزءًا من الأثر</h2>
          <p className="font-arabic text-foreground/75 mb-5">تبرّعك يترجم اليوم إلى مصحف، هديّة، درس، ولغة جديدة تصل إلى قلب باحث عن الحقّ.</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Button asChild size="lg" className="font-arabic bg-gold-gradient hover:opacity-90 text-white">
              <Link to="/donate">تبرّع الآن</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="font-arabic">
              <Link to="/waqf">تعرّف على الوقف الرقميّ</Link>
            </Button>
          </div>
        </div>

        {stats && (
          <p className="text-center text-xs text-muted-foreground font-arabic mt-6">
            آخر تحديث: {new Date(stats.updatedAt).toLocaleString("ar-EG")}
          </p>
        )}
      </section>
    </main>
  );
}

function StatCard({ icon, label, value, sub, accent, delta }: { icon: React.ReactNode; label: string; value: string; sub?: string; accent?: boolean; delta?: number }) {
  return (
    <div className={`rounded-2xl p-5 border ${accent ? "bg-gold-gradient text-white border-gold shadow-glow" : "bg-card border-border/60"}`}>
      <div className={`flex items-center gap-2 mb-2 ${accent ? "text-white/90" : "text-gold"}`}>
        {icon}
        <span className="text-xs font-arabic font-medium">{label}</span>
      </div>
      <div className={`text-2xl md:text-3xl font-bold font-display ${accent ? "text-white" : "text-primary"}`}>{value}</div>
      {sub && <div className={`text-xs font-arabic mt-1 ${accent ? "text-white/80" : "text-muted-foreground"}`}>{sub}</div>}
      {typeof delta === "number" && (
        <div
          className={`inline-flex items-center gap-1 mt-2 text-[11px] font-arabic font-bold px-2 py-0.5 rounded-full ${
            accent
              ? "bg-white/20 text-white"
              : delta >= 0
                ? "bg-emerald-500/15 text-emerald-500"
                : "bg-destructive/15 text-destructive"
          }`}
        >
          {delta >= 0 ? "▲" : "▼"} {Math.abs(delta)}٪ مقارنةً بالشهر السابق
        </div>
      )}
    </div>
  );
}

    </div>
  );
}
