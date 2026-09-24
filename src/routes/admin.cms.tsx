import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import {
  CMS_KINDS,
  listCmsEntries,
  saveCmsEntry,
  deleteCmsEntry,
  type CmsEntry,
  type CmsKind,
} from "@/lib/cms.functions";
import { SITE_LANGS } from "@/lib/hreflang";
import { ArrowRight, Plus, RefreshCw, Save, Trash2 } from "lucide-react";

export const Route = createFileRoute("/admin/cms")({
  head: () => ({
    meta: [
      { title: "لوحة الترجمة وإدارة المحتوى | الفرقان" },
      { name: "description", content: "لوحة إدارية للمترجمين لتحرير المقالات والأسئلة والمعجم بأيّ لغة." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: CmsAdmin,
});

const KIND_LABEL: Record<CmsKind, string> = {
  article: "مقالات",
  question: "أسئلة",
  glossary: "معجم",
};

type Draft = {
  id?: string;
  kind: CmsKind;
  locale: string;
  slug: string;
  title: string;
  summary: string;
  body: string;
  status: "draft" | "published";
  sort_order: number;
};

function emptyDraft(kind: CmsKind, locale: string): Draft {
  return { kind, locale, slug: "", title: "", summary: "", body: "", status: "draft", sort_order: 0 };
}

function CmsAdmin() {
  const load = useServerFn(listCmsEntries);
  const save = useServerFn(saveCmsEntry);
  const remove = useServerFn(deleteCmsEntry);

  const [session, setSession] = useState<boolean | null>(null);
  const [kind, setKind] = useState<CmsKind>("article");
  const [locale, setLocale] = useState<string>("en");
  const [rows, setRows] = useState<CmsEntry[]>([]);
  const [draft, setDraft] = useState<Draft>(emptyDraft("article", "en"));
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setSession(!!data.user));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(!!s?.user));
    return () => sub.subscription.unsubscribe();
  }, []);

  async function refresh() {
    setBusy(true);
    setError(null);
    try {
      setRows(await load({ data: { kind, locale } }));
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    if (session) refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session, kind, locale]);

  async function onSave() {
    setBusy(true);
    setError(null);
    setMsg(null);
    try {
      await save({
        data: {
          ...draft,
          summary: draft.summary || null,
          sort_order: Number(draft.sort_order) || 0,
        },
      });
      setMsg("تم الحفظ — يظهر التعديل فورًا دون إعادة بناء الموقع.");
      setDraft(emptyDraft(kind, locale));
      await refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }

  async function onDelete(id: string) {
    setBusy(true);
    try {
      await remove({ data: { id } });
      await refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }

  if (session === null)
    return <div dir="rtl" className="min-h-screen grid place-items-center text-foreground/60">جاري التحقّق…</div>;

  if (!session)
    return (
      <div dir="rtl" className="min-h-screen grid place-items-center px-6">
        <div className="max-w-md text-center bg-card border border-border/60 rounded-2xl p-8">
          <h1 className="text-2xl font-bold text-primary mb-3 font-arabic">لوحة الترجمة محميّة</h1>
          <p className="text-foreground/70 mb-6 font-arabic">يجب تسجيل الدخول بحساب مترجم أو مسؤول.</p>
          <Link to="/auth" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold-gradient text-white font-bold">
            تسجيل الدخول <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );

  return (
    <main dir="rtl" className="min-h-screen bg-background text-foreground px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <h1 className="font-arabic text-3xl font-bold text-primary mb-2">لوحة الترجمة وإدارة المحتوى</h1>
          <p className="font-arabic text-foreground/70">
            حرّر المقالات والأسئلة والمعجم بأيّ لغة. المحتوى المنشور يُقرأ مباشرةً من قاعدة البيانات — بلا إعادة بناء.
          </p>
          <div className="flex flex-wrap gap-4 mt-3">
            <Link to="/admin/translations" className="text-sm text-gold font-arabic hover:underline">
              ← صفحة ترجمة الصفحات الستّ (اختر الصفحة واللغة مع شارة ثقة)
            </Link>
            <Link to="/admin/references" className="text-sm text-gold font-arabic hover:underline">
              ← لوحة المراجع الشرعيّة (أضف مرجعًا واربطه بالصفحات)
            </Link>
          </div>
        </header>

        <div className="flex flex-wrap items-center gap-3 mb-6">
          <select
            value={kind}
            onChange={(e) => {
              const k = e.target.value as CmsKind;
              setKind(k);
              setDraft((d) => ({ ...d, kind: k }));
            }}
            className="h-10 px-3 rounded-lg border border-border/60 bg-card font-arabic"
          >
            {CMS_KINDS.map((k) => (
              <option key={k} value={k}>
                {KIND_LABEL[k]}
              </option>
            ))}
          </select>

          <select
            value={locale}
            onChange={(e) => {
              setLocale(e.target.value);
              setDraft((d) => ({ ...d, locale: e.target.value }));
            }}
            className="h-10 px-3 rounded-lg border border-border/60 bg-card"
          >
            {SITE_LANGS.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>

          <button
            onClick={refresh}
            disabled={busy}
            className="h-10 px-4 rounded-lg border border-border/60 inline-flex items-center gap-2 font-arabic"
          >
            <RefreshCw className={`w-4 h-4 ${busy ? "animate-spin" : ""}`} /> تحديث
          </button>

          <button
            onClick={() => setDraft(emptyDraft(kind, locale))}
            className="h-10 px-4 rounded-lg border border-gold/50 text-gold inline-flex items-center gap-2 font-arabic"
          >
            <Plus className="w-4 h-4" /> مُدخل جديد
          </button>
        </div>

        {error && <p className="mb-4 text-sm text-destructive font-arabic">{error}</p>}
        {msg && <p className="mb-4 text-sm text-gold font-arabic">{msg}</p>}

        <section className="grid lg:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-border/60 bg-card p-5">
            <h2 className="font-arabic text-lg font-bold text-primary mb-4">
              {draft.id ? "تعديل مُدخل" : "مُدخل جديد"}
            </h2>
            <div className="space-y-3">
              <input
                value={draft.slug}
                onChange={(e) => setDraft({ ...draft, slug: e.target.value })}
                placeholder="slug (a-z0-9-)"
                dir="ltr"
                className="w-full h-10 px-3 rounded-lg border border-border/60 bg-background"
              />
              <input
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                placeholder="العنوان"
                className="w-full h-10 px-3 rounded-lg border border-border/60 bg-background font-arabic"
              />
              <input
                value={draft.summary}
                onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
                placeholder="ملخّص قصير (اختياري)"
                className="w-full h-10 px-3 rounded-lg border border-border/60 bg-background font-arabic"
              />
              <textarea
                value={draft.body}
                onChange={(e) => setDraft({ ...draft, body: e.target.value })}
                placeholder="النصّ الكامل"
                rows={10}
                className="w-full p-3 rounded-lg border border-border/60 bg-background font-arabic leading-loose"
              />
              <div className="flex gap-3">
                <select
                  value={draft.status}
                  onChange={(e) => setDraft({ ...draft, status: e.target.value as "draft" | "published" })}
                  className="h-10 px-3 rounded-lg border border-border/60 bg-background font-arabic"
                >
                  <option value="draft">مسودّة</option>
                  <option value="published">منشور</option>
                </select>
                <input
                  type="number"
                  value={draft.sort_order}
                  onChange={(e) => setDraft({ ...draft, sort_order: Number(e.target.value) })}
                  className="h-10 w-24 px-3 rounded-lg border border-border/60 bg-background"
                />
                <button
                  onClick={onSave}
                  disabled={busy || !draft.slug || !draft.title}
                  className="h-10 px-5 rounded-lg bg-gold-gradient text-white font-bold inline-flex items-center gap-2 font-arabic disabled:opacity-50"
                >
                  <Save className="w-4 h-4" /> حفظ
                </button>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border/60 bg-card p-5">
            <h2 className="font-arabic text-lg font-bold text-primary mb-4">
              {KIND_LABEL[kind]} — {locale} ({rows.length})
            </h2>
            {rows.length === 0 && <p className="font-arabic text-sm text-muted-foreground">لا توجد مُدخلات بعد.</p>}
            <ul className="space-y-2 max-h-[520px] overflow-auto">
              {rows.map((r) => (
                <li key={r.id} className="flex items-center gap-2 border border-border/50 rounded-lg px-3 py-2">
                  <button
                    onClick={() =>
                      setDraft({
                        id: r.id,
                        kind: r.kind,
                        locale: r.locale,
                        slug: r.slug,
                        title: r.title,
                        summary: r.summary ?? "",
                        body: r.body,
                        status: r.status,
                        sort_order: r.sort_order,
                      })
                    }
                    className="flex-1 text-start font-arabic text-sm hover:text-gold"
                  >
                    {r.title}
                    <span className="block text-[11px] text-muted-foreground" dir="ltr">
                      {r.slug} · {r.status}
                    </span>
                  </button>
                  <button onClick={() => onDelete(r.id)} aria-label="حذف" className="text-destructive p-2">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
