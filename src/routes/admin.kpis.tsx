import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { getKpiSummary } from "@/lib/kpis.functions";
import { supabase } from "@/integrations/supabase/client";
import { Link } from "@tanstack/react-router";
import {
  Users, Mail, Gift, HandHeart, HeartHandshake, BookOpen, Sparkles,
  ArrowRight, RefreshCw, Globe, Landmark, MessageCircle,
} from "lucide-react";

export const Route = createFileRoute("/admin/kpis")({
  head: () => ({
    meta: [
      { title: "لوحة مؤشّرات الأثر الدعوي | الفطرة" },
      { name: "description", content: "مؤشّرات أداء دعوية شاملة لمنصّة الفطرة." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: KpisPage,
});

type Summary = Awaited<ReturnType<typeof getKpiSummary>>;

const LANG_COUNT = 15; // ar, en + 13 translated (es fr pt de ru hi zh ja el tr id ur sw ko)

function KpisPage() {
  const fetchSummary = useServerFn(getKpiSummary);
  const [session, setSession] = useState<boolean | null>(null);
  const [data, setData] = useState<Summary | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data: u }) => setSession(!!u.user));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(!!s?.user));
    return () => sub.subscription.unsubscribe();
  }, []);

  async function load() {
    setLoading(true); setError(null);
    try { setData(await fetchSummary()); }
    catch (e) { setError(e instanceof Error ? e.message : String(e)); }
    finally { setLoading(false); }
  }

  useEffect(() => { if (session) load(); }, [session]);

  if (session === null) return <div dir="rtl" className="min-h-screen grid place-items-center text-foreground/60">جاري التحقّق…</div>;
  if (!session) return (
    <div dir="rtl" className="min-h-screen grid place-items-center px-6">
      <div className="max-w-md text-center bg-card border border-border/60 rounded-2xl p-8">
        <h1 className="text-2xl font-bold text-primary mb-3 font-arabic">لوحة KPIs محميّة</h1>
        <p className="text-foreground/70 mb-6 font-arabic">يجب تسجيل الدخول للاطّلاع على المؤشّرات.</p>
        <Link to="/auth" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold-gradient text-primary font-bold">
          تسجيل الدخول <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );

  const c = data?.counts ?? {};
  const cards = [
    { label: "المسلمون الجدد (طلبات هدايا)", value: c.gift_requests, icon: Gift, color: "text-emerald" },
    { label: "مسارات القراءة النشطة", value: data?.distinctJourneyUsers, icon: BookOpen, color: "text-gold" },
    { label: "مشتركون في المتابعة ٤٠ يومًا", value: c.follow_up_subscribers, icon: Sparkles, color: "text-sky-400" },
    { label: "طلبات مرشد (Buddy)", value: c.buddy_requests, icon: HeartHandshake, color: "text-rose-400" },
    { label: "هدايا مُرسَلة", value: c.gift_invites, icon: HandHeart, color: "text-pink-400" },
    { label: "رسائل تواصل", value: c.contact_messages, icon: Mail, color: "text-blue-400" },
    { label: "تبرّعات (إجمالي مثبّت)", value: `${(data?.totalDonationsConfirmed ?? 0).toLocaleString()} $`, icon: Landmark, color: "text-gold", raw: true },
    { label: "أحداث تتبّع (A/B)", value: c.ab_events, icon: MessageCircle, color: "text-indigo-400" },
    { label: "لغات المنصّة", value: LANG_COUNT, icon: Globe, color: "text-emerald", raw: true },
  ];

  return (
    <div dir="rtl" className="min-h-screen bg-background text-foreground">
      <main className="max-w-6xl mx-auto px-6 py-16 font-arabic">
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="text-[10px] tracking-[0.4em] text-gold font-display uppercase mb-2">DAWAH KPIs</div>
            <h1 className="text-3xl md:text-4xl font-bold text-primary">لوحة مؤشّرات الأثر</h1>
            <p className="text-sm text-muted-foreground mt-2">
              {data ? `آخر تحديث: ${new Date(data.generatedAt).toLocaleString("ar-EG")}` : "لم يُحدَّث بعد"}
            </p>
          </div>
          <button
            onClick={load}
            disabled={loading}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-gold/50 text-gold hover:bg-gold/10 transition disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            تحديث
          </button>
        </div>

        <Link to="/admin/messages" className="inline-flex items-center gap-2 mb-6 text-sm text-gold hover:underline"><Mail className="w-4 h-4" /> اقرأ رسائل الزوّار</Link>

        {error && <div className="mb-6 p-4 rounded-xl border border-destructive/40 bg-destructive/10 text-destructive text-sm">{error}</div>}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cards.map(({ label, value, icon: Icon, color, raw }) => (
            <div key={label} className="rounded-2xl border border-border/60 bg-card p-6 hover:border-gold/40 transition-colors">
              <div className="flex items-start justify-between mb-4">
                <Icon className={`w-6 h-6 ${color}`} />
                <Users className="w-4 h-4 text-muted-foreground/40" />
              </div>
              <div className="text-3xl font-display font-bold text-primary mb-1">
                {value == null ? "—" : raw ? value : Number(value).toLocaleString("ar-EG")}
              </div>
              <div className="text-xs text-foreground/70">{label}</div>
            </div>
          ))}
        </div>

        <div className="mt-10 p-6 rounded-2xl border border-gold/30 bg-gold/5 text-sm text-foreground/80 leading-loose">
          <strong className="text-gold">ملاحظة:</strong> هذه المؤشّرات إجماليّة فقط؛ لا يُعرض أيّ اسمٍ أو بريدٍ أو معلومةٍ شخصيّة.
          الأرقام الحقيقيّة هي: من هُدي، ومن ثبَت، ومن استمرّ في التعلّم — والله وحده يُحصيها.
        </div>
      </main>
    </div>
  );
}
