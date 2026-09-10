import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import { listCmsEntries, saveCmsEntry, type CmsEntry } from "@/lib/cms.functions";
import {
  TRANSLATABLE_PAGES,
  TRANSLATION_LOCALES,
  EMPTY_TRUST,
  encodeTrust,
  decodeTrust,
  type TranslationTrust,
} from "@/lib/page-translations";
import { CERTAINTY_LABEL, type Certainty } from "@/lib/content-trust";
import { ArrowRight, CheckCircle2, RefreshCw, Save, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/admin/translations")({
  head: () => ({
    meta: [
      { title: "إدارة ترجمات الصفحات | البيّنة" },
      {
        name: "description",
        content: "اختر الصفحة واللغة وأدخل النصّ المترجَم مع شارة ثقة لكلّ ترجمة.",
      },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: TranslationsAdmin,
});

const CERTAINTIES: Certainty[] = ["agreed", "disputed", "informational"];

function TranslationsAdmin() {
  const load = useServerFn(listCmsEntries);
  const save = useServerFn(saveCmsEntry);

  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  const [slug, setSlug] = useState(TRANSLATABLE_PAGES[0]!.slug);
  const [locale, setLocale] = useState("en");
  const [rows, setRows] = useState<CmsEntry[]>([]);
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [text, setText] = useState("");
  const [status, setStatus] = useState<"draft" | "published">("draft");
  const [trust, setTrust] = useState<TranslationTrust>(EMPTY_TRUST);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const page = TRANSLATABLE_PAGES.find((p) => p.slug === slug)!;
  const dir = TRANSLATION_LOCALES.find((l) => l.id === locale)?.dir ?? "ltr";

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setSignedIn(!!data.user));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSignedIn(!!s?.user));
    return () => sub.subscription.unsubscribe();
  }, []);

  async function refresh() {
    setBusy(true);
    setError(null);
    try {
      const all = await load({ data: { kind: "article", locale } });
      setRows(all);
      const found = all.find((r) => r.slug === slug);
      if (found) {
        const { trust: t, text: body } = decodeTrust(found.body ?? "");
        setTitle(found.title);
        setSummary(found.summary ?? "");
        setText(body);
        setStatus(found.status);
        setTrust(t ?? EMPTY_TRUST);
      } else {
        setTitle("");
        setSummary("");
        setText("");
        setStatus("draft");
        setTrust(EMPTY_TRUST);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    if (signedIn) refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signedIn, slug, locale]);

  async function onSave() {
    setBusy(true);
    setError(null);
    setMsg(null);
    try {
      await save({
        data: {
          kind: "article",
          locale,
          slug,
          title,
          summary: summary || null,
          body: encodeTrust(trust, text),
          status,
          sort_order: 0,
        },
      });
      setMsg("تم حفظ الترجمة مع شارة الثقة.");
      await refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }

  if (signedIn === null)
    return <div dir="rtl" className="min-h-screen grid place-items-center text-foreground/60">جاري التحقّق…</div>;

  if (!signedIn)
    return (
      <div dir="rtl" className="min-h-screen grid place-items-center px-6">
        <div className="max-w-md text-center bg-card border border-border/60 rounded-2xl p-8">
          <h1 className="text-2xl font-bold text-primary mb-3 font-arabic">لوحة الترجمات محميّة</h1>
          <p className="text-foreground/70 mb-6 font-arabic">يجب تسجيل الدخول بحساب مترجم أو مسؤول.</p>
          <Link to="/auth" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold-gradient text-white font-bold">
            تسجيل الدخول <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );

  const done = new Set(rows.filter((r) => r.status === "published").map((r) => r.slug));

  return (
    <main dir="rtl" className="min-h-screen bg-background text-foreground px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <h1 className="font-arabic text-3xl font-bold text-primary mb-2">إدارة ترجمات الصفحات</h1>
          <p className="font-arabic text-foreground/70">
            اختر الصفحة واللغة، أدخل النصّ المترجَم، وأضف شارة ثقة لكلّ ترجمة (المترجم، المراجع، تاريخ المراجعة، درجة اليقين).
          </p>
          <Link to="/admin/cms" className="inline-block mt-3 text-sm text-gold font-arabic hover:underline">
            ← لوحة المحتوى الكاملة (مقالات وأسئلة ومعجم)
          </Link>
        </header>

        <div className="flex flex-wrap items-center gap-3 mb-6">
          <select
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            className="h-10 px-3 rounded-lg border border-border/60 bg-card font-arabic"
          >
            {TRANSLATABLE_PAGES.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.titleAr} — {p.titleEn}
              </option>
            ))}
          </select>

          <select
            value={locale}
            onChange={(e) => setLocale(e.target.value)}
            className="h-10 px-3 rounded-lg border border-border/60 bg-card"
          >
            {TRANSLATION_LOCALES.map((l) => (
              <option key={l.id} value={l.id}>
                {l.label} ({l.id})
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

          <Link to={page.path} className="h-10 px-4 rounded-lg border border-gold/50 text-gold inline-flex items-center font-arabic">
            معاينة الصفحة الأصليّة
          </Link>
        </div>

        {error && <p className="mb-4 text-sm text-destructive font-arabic">{error}</p>}
        {msg && <p className="mb-4 text-sm text-gold font-arabic">{msg}</p>}

        <section className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 rounded-2xl border border-border/60 bg-card p-5 space-y-3">
            <h2 className="font-arabic text-lg font-bold text-primary">
              {page.titleAr} · {locale}
            </h2>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="العنوان بلغة الترجمة"
              dir={dir}
              className="w-full h-10 px-3 rounded-lg border border-border/60 bg-background"
            />
            <input
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="ملخّص قصير (اختياري)"
              dir={dir}
              className="w-full h-10 px-3 rounded-lg border border-border/60 bg-background"
            />
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="النصّ المترجَم الكامل"
              dir={dir}
              rows={16}
              className="w-full p-3 rounded-lg border border-border/60 bg-background leading-loose"
            />
            <div className="flex flex-wrap gap-3 items-center">
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as "draft" | "published")}
                className="h-10 px-3 rounded-lg border border-border/60 bg-background font-arabic"
              >
                <option value="draft">مسودّة</option>
                <option value="published">منشور</option>
              </select>
              <button
                onClick={onSave}
                disabled={busy || !title || !text}
                className="h-10 px-5 rounded-lg bg-gold-gradient text-white font-bold inline-flex items-center gap-2 font-arabic disabled:opacity-50"
              >
                <Save className="w-4 h-4" /> حفظ الترجمة
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-border/60 bg-card p-5 space-y-3">
            <h2 className="font-arabic text-lg font-bold text-primary inline-flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-gold" /> شارة ثقة الترجمة
            </h2>
            <input
              value={trust.translator}
              onChange={(e) => setTrust({ ...trust, translator: e.target.value })}
              placeholder="اسم المترجم"
              className="w-full h-10 px-3 rounded-lg border border-border/60 bg-background font-arabic"
            />
            <input
              value={trust.reviewer}
              onChange={(e) => setTrust({ ...trust, reviewer: e.target.value })}
              placeholder="المراجع الشرعيّ/اللغويّ"
              className="w-full h-10 px-3 rounded-lg border border-border/60 bg-background font-arabic"
            />
            <input
              value={trust.reviewedAt}
              onChange={(e) => setTrust({ ...trust, reviewedAt: e.target.value })}
              placeholder="تاريخ المراجعة (2026-09)"
              dir="ltr"
              className="w-full h-10 px-3 rounded-lg border border-border/60 bg-background"
            />
            <input
              type="number"
              min={0}
              value={trust.sources}
              onChange={(e) => setTrust({ ...trust, sources: Number(e.target.value) || 0 })}
              placeholder="عدد المصادر"
              dir="ltr"
              className="w-full h-10 px-3 rounded-lg border border-border/60 bg-background"
            />
            <select
              value={trust.certainty}
              onChange={(e) => setTrust({ ...trust, certainty: e.target.value as Certainty })}
              className="w-full h-10 px-3 rounded-lg border border-border/60 bg-background font-arabic"
            >
              {CERTAINTIES.map((c) => (
                <option key={c} value={c}>
                  {CERTAINTY_LABEL[c].ar}
                </option>
              ))}
            </select>
            <p className="text-xs text-muted-foreground font-arabic leading-loose">
              {CERTAINTY_LABEL[trust.certainty].hint}
            </p>

            <div className="pt-3 border-t border-border/50">
              <h3 className="font-arabic text-sm font-bold text-primary mb-2">حالة الصفحات في «{locale}»</h3>
              <ul className="space-y-1">
                {TRANSLATABLE_PAGES.map((p) => (
                  <li key={p.slug} className="flex items-center gap-2 text-sm font-arabic">
                    <CheckCircle2 className={`w-4 h-4 ${done.has(p.slug) ? "text-gold" : "text-muted-foreground/40"}`} />
                    <button onClick={() => setSlug(p.slug)} className="hover:text-gold text-start">
                      {p.titleAr}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
