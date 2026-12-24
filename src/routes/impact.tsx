import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Button } from "@/components/ui/button";
import { getImpactStats } from "@/lib/impact.functions";
import { FUNDRAISING_PAUSED } from "@/lib/fundraising";
import { Heart, Gift, BookOpen, Users, TrendingUp, Loader2 } from "lucide-react";

export const Route = createFileRoute("/impact")({
  head: () => ({
    meta: [
      { title: "مؤشّرات الأثر — أعداد مسجَّلة فقط | الفطرة" },
      { name: "description", content: "أعداد من سجلّات منصّة الفطرة كما هي: المبالغ المستلمة فعلًا، طلبات الهدايا، ومستخدمو المسار — بلا تقديرات." },
      { property: "og:title", content: "مؤشّرات الأثر | الفطرة" },
      { property: "og:description", content: "أعداد من سجلّات المنصّة كما هي، بلا تقديرات." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/impact" },
    ],
    links: [{ rel: "canonical", href: "/impact" }],
  }),
  component: ImpactPage,
});

type Stats = Awaited<ReturnType<typeof getImpactStats>>;

function ImpactPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [failed, setFailed] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const load = () => {
    setRefreshing(true);
    return getImpactStats()
      .then((s) => {
        setStats(s);
        setFailed(false);
      })
      .catch((e) => {
        console.error(e);
        setFailed(true);
      })
      .finally(() => setRefreshing(false));
  };

  useEffect(() => {
    load();
    const t = setInterval(load, 60000);
    return () => clearInterval(t);
  }, []);

  const fmt = (n: number) => new Intl.NumberFormat("ar-EG").format(n);
  const money = (amount: number, currency: string) =>
    new Intl.NumberFormat("ar-EG", { style: "currency", currency, maximumFractionDigits: 0 }).format(amount);

  return (
    <main dir="rtl" className="min-h-screen bg-background text-foreground">
      <SiteHeader lang="ar" />

      <section className="max-w-5xl mx-auto px-6 pt-28 pb-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-xs tracking-[0.35em] font-display text-gold uppercase mb-3">
            <TrendingUp className="w-4 h-4" /> IMPACT
          </div>
          <h1 className="font-arabic text-3xl md:text-5xl font-bold text-primary mb-3">مؤشّرات الأثر</h1>
          <p className="font-arabic text-foreground/75 leading-loose max-w-2xl mx-auto">
            هذه الأعداد مأخوذة من سجلّات المنصّة كما هي. لا نعرض هنا تقديرات، ولا نعدّ المبلغ إلّا بعد وصوله.
          </p>
        </div>

        {failed && (
          <div role="alert" className="bg-destructive/10 border border-destructive/30 text-destructive rounded-2xl p-4 mb-6 font-arabic text-sm">
            تعذّر جلب الأعداد الآن. حدّث الصفحة بعد قليل.
          </div>
        )}
        {!stats && !failed && (
          <div className="flex items-center justify-center py-16 text-muted-foreground">
            <Loader2 className="w-6 h-6 animate-spin" />
          </div>
        )}

        {stats && (
          <>
            <div className="flex items-center justify-between gap-3 mb-4">
              <p className="font-arabic text-xs text-muted-foreground">
                آخر تحديث: {new Date(stats.updatedAt).toLocaleString("ar-EG")}
              </p>
              <Button variant="ghost" size="sm" className="font-arabic" onClick={() => load()} disabled={refreshing}>
                {refreshing ? <Loader2 className="w-4 h-4 animate-spin" /> : "تحديث الآن"}
              </Button>
            </div>

            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 mb-10">
              <StatCard
                icon={<Heart className="w-5 h-5" />}
                label="مبالغ وصلت فعلًا"
                value={stats.received.length ? stats.received.map((r) => money(r.amount, r.currency)).join(" · ") : fmt(0)}
                sub={`من ${fmt(stats.receivedCount)} تبرّع مؤكَّد، كلّ عملة على حدة`}
              />
              <StatCard
                icon={<Gift className="w-5 h-5" />}
                label="طلبات هدايا وصلتنا"
                value={fmt(stats.giftRequests)}
                sub="عدد الطلبات، لا عدد الهدايا المُرسلة"
              />
              <StatCard
                icon={<BookOpen className="w-5 h-5" />}
                label="مستخدمو المسار"
                value={fmt(stats.journeyUsers)}
                sub="حفظوا تقدّمًا في مسار التعلّم"
              />
              <StatCard
                icon={<Users className="w-5 h-5" />}
                label="مشتركو المتابعة"
                value={fmt(stats.followUpSubscribers)}
                sub="سجّلوا في رسائل المتابعة"
              />
            </div>
          </>
        )}

        <div className="bg-card border border-border/60 rounded-3xl p-6 md:p-8 font-arabic">
          <h2 className="text-xl font-bold text-primary mb-2">ما لا نعرضه بعد</h2>
          <p className="text-sm text-foreground/75 leading-loose">
            لا ننشر أرقامًا عن الهدايا المُسلَّمة أو المسلمين الجدد أو أوجه الصرف حتى تتوفّر لها مستندات يمكن الرجوع
            إليها. المستندات المنشورة تجدها في{" "}
            <Link to="/reports" className="text-gold hover:underline">صفحة التقارير</Link>.
          </p>
          {!FUNDRAISING_PAUSED && (
            <Button asChild size="lg" className="mt-5 bg-gold-gradient hover:opacity-90 text-white">
              <Link to="/donate">تبرّع الآن</Link>
            </Button>
          )}
        </div>
      </section>
    </main>
  );
}

function StatCard({ icon, label, value, sub }: { icon: React.ReactNode; label: string; value: string; sub: string }) {
  return (
    <div className="rounded-2xl p-5 border bg-card border-border/60">
      <div className="flex items-center gap-2 mb-2 text-gold">
        {icon}
        <span className="text-xs font-arabic font-medium">{label}</span>
      </div>
      <div className="text-2xl font-bold font-display text-primary">{value}</div>
      <div className="text-xs font-arabic mt-1 text-muted-foreground">{sub}</div>
    </div>
  );
}
