import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import { listContentReports, updateReportStatus } from "@/lib/reports.functions";
import { TRUST_REGISTRY, CERTAINTY_LABEL } from "@/lib/content-trust";
import { RefreshCw, ShieldCheck, Flag, History, BookOpen } from "lucide-react";

export const Route = createFileRoute("/admin/content-review")({
  head: () => ({
    meta: [
      { title: "مراجعة المحتوى | البيّنة" },
      { name: "description", content: "لوحة مراجعة المحتوى: الإسناد والمراجع وتاريخ المراجعة وحالات التصحيح." },
      { property: "og:title", content: "لوحة مراجعة المحتوى | البيّنة" },
      { property: "og:description", content: "الإسناد والمراجع وسجلّ التدقيق الكامل." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "لوحة مراجعة المحتوى | البيّنة" },
      { name: "twitter:description", content: "الإسناد والمراجع وسجلّ التدقيق الكامل." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ContentReviewPage,
});

type Data = Awaited<ReturnType<typeof listContentReports>>;

const STATUSES = ["received", "reviewing", "fixed", "rejected"] as const;
const STATUS_AR: Record<string, string> = {
  received: "مُستلَم",
  reviewing: "قيد المراجعة",
  fixed: "تمّ التصحيح",
  rejected: "مرفوض",
};

function ContentReviewPage() {
  const fetchAll = useServerFn(listContentReports);
  const setStatus = useServerFn(updateReportStatus);
  const [session, setSession] = useState<boolean | null>(null);
  const [data, setData] = useState<Data | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<"reports" | "registry" | "audit">("reports");

  useEffect(() => {
    supabase.auth.getUser().then(({ data: u }) => setSession(!!u.user));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(!!s?.user));
    return () => sub.subscription.unsubscribe();
  }, []);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      setData(await fetchAll());
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (session) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session]);

  async function changeStatus(id: string, status: (typeof STATUSES)[number]) {
    const note = window.prompt("ملاحظة على التغيير (اختياري)") ?? "";
    try {
      await setStatus({ data: { id, status, status_note: note, actor: "admin" } });
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  }

  if (session === null)
    return <div dir="rtl" className="grid min-h-screen place-items-center text-foreground/60">جاري التحقّق…</div>;

  if (!session)
    return (
      <div dir="rtl" className="grid min-h-screen place-items-center bg-background px-5 text-center">
        <div>
          <h1 className="font-arabic text-xl font-bold text-foreground">هذه اللوحة للمشرفين</h1>
          <p className="mt-2 text-sm text-muted-foreground">سجّل الدخول للمتابعة.</p>
          <Link to="/auth" className="mt-4 inline-block rounded-full bg-primary px-5 py-2 text-sm text-primary-foreground">
            تسجيل الدخول
          </Link>
        </div>
      </div>
    );

  return (
    <div dir="rtl" className="min-h-screen bg-background px-5 py-10">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h1 className="flex items-center gap-2 font-arabic text-2xl font-bold text-foreground">
            <ShieldCheck className="h-5 w-5 text-gold" /> مراجعة المحتوى
          </h1>
          <button
            onClick={load}
            className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs hover:bg-secondary"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} /> تحديث
          </button>
        </div>

        <div className="mb-5 inline-flex overflow-hidden rounded-full border border-border">
          {(
            [
              ["reports", "البلاغات", Flag],
              ["registry", "سجلّ الإسناد", BookOpen],
              ["audit", "سجلّ التدقيق", History],
            ] as const
          ).map(([k, label, Icon]) => (
            <button
              key={k}
              onClick={() => setTab(k)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold transition ${
                tab === k ? "bg-gold-gradient text-primary" : "hover:bg-secondary"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </div>

        {error && <p className="mb-4 text-sm text-destructive">{error}</p>}

        {tab === "reports" && (
          <div className="space-y-3">
            {(data?.reports ?? []).length === 0 && <p className="text-sm text-muted-foreground">لا بلاغات بعد.</p>}
            {(data?.reports ?? []).map((r) => (
              <div key={r.id} className="rounded-2xl border border-border bg-card p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                  <span dir="ltr" className="font-mono">{r.reference_number}</span>
                  <span>{new Date(r.created_at).toLocaleString("ar-EG")}</span>
                </div>
                <div className="mt-1 text-sm font-semibold text-foreground">
                  <span dir="ltr">{r.path}</span> — {r.kind}
                </div>
                <p className="mt-1 whitespace-pre-wrap text-sm text-muted-foreground">{r.message}</p>
                {r.status_note && <p className="mt-1 text-xs text-gold">ملاحظة: {r.status_note}</p>}
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-border px-2 py-1 text-[11px]">
                    الحالة: {STATUS_AR[r.status] ?? r.status}
                  </span>
                  {STATUSES.filter((s) => s !== r.status).map((s) => (
                    <button
                      key={s}
                      onClick={() => changeStatus(r.id, s)}
                      className="rounded-full border border-border px-3 py-1 text-[11px] hover:bg-secondary"
                    >
                      → {STATUS_AR[s]}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "registry" && (
          <div className="overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full text-right text-sm">
              <thead className="bg-secondary/60 text-xs text-muted-foreground">
                <tr>
                  <th className="p-3">الصفحة</th>
                  <th className="p-3">المُحرِّر</th>
                  <th className="p-3">المُراجِع</th>
                  <th className="p-3">آخر مراجعة</th>
                  <th className="p-3">المصادر</th>
                  <th className="p-3">درجة اليقين</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(TRUST_REGISTRY).map(([path, t]) => (
                  <tr key={path} className="border-t border-border/60">
                    <td className="p-3 font-mono text-xs" dir="ltr">{path}</td>
                    <td className="p-3 text-xs">{t.author}</td>
                    <td className="p-3 text-xs">{t.reviewer ?? "—"}</td>
                    <td className="p-3 text-xs">{t.lastReview ?? "—"}</td>
                    <td className="p-3 text-xs">{t.sources}</td>
                    <td className="p-3 text-xs">{CERTAINTY_LABEL[t.certainty].ar}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "audit" && (
          <div className="space-y-2">
            {(data?.audit ?? []).length === 0 && <p className="text-sm text-muted-foreground">لا سجلّات بعد.</p>}
            {(data?.audit ?? []).map((a) => (
              <div key={a.id} className="rounded-xl border border-border bg-card p-3 text-xs">
                <div className="flex flex-wrap justify-between gap-2 text-muted-foreground">
                  <span dir="ltr" className="font-mono">{a.path}</span>
                  <span>{new Date(a.created_at).toLocaleString("ar-EG")}</span>
                </div>
                <div className="mt-1 text-foreground">
                  <span className="font-semibold">{a.action}</span> — {a.actor}
                  {a.note ? ` — ${a.note}` : ""}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
