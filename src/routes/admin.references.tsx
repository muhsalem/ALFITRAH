import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import { listCmsEntries, saveCmsEntry, deleteCmsEntry, type CmsEntry } from "@/lib/cms.functions";
import {
  LINKABLE_PATHS,
  REFERENCES,
  REFERENCE_CMS_KIND,
  REFERENCE_CMS_LOCALE,
  REFERENCE_KIND_LABEL,
  decodeReference,
  encodeReference,
  suggestPaths,
  originalReferenceUrl,
  type ReferenceKind,
  type StoredReference,
} from "@/lib/references";
import { ArrowRight, BookOpen, RefreshCw, Save, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TRANSLATABLE_PAGES, TRANSLATION_LOCALES } from "@/lib/page-translations";
import { isReviewableGuidance } from "@/lib/guidance-review";

export const Route = createFileRoute("/admin/references")({
  validateSearch: (search: Record<string, unknown>): { page?: string } => ({ page: typeof search.page === "string" && LINKABLE_PATHS.some((p) => p.path === search.page) ? search.page : undefined }),
  head: () => ({
    meta: [
      { title: "إدارة المراجع ونصوصها الأصلية | الفطرة" },
      { name: "description", content: "أضف مرجعًا شرعيًّا واربطه بصفحات الدعوة ليظهر في شارة الثقة." },
      { property: "og:title", content: "إدارة المراجع ونصوصها الأصلية | الفطرة" },
      { property: "og:description", content: "إدارة روابط النصوص الأصلية وربط المراجع بصفحات الدعوة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ReferencesAdmin,
});

const KINDS: ReferenceKind[] = ["quran", "hadith", "book", "fatwa", "paper"];

type Draft = StoredReference & { id?: string; slug: string; title: string };

const EMPTY: Draft = {
  slug: "",
  title: "",
  kind: "book",
  author: "",
  publisher: "",
  year: "",
  url: "",
  paths: [],
};

function ReferencesAdmin() {
  const { page: selectedPage } = Route.useSearch();
  const load = useServerFn(listCmsEntries);
  const save = useServerFn(saveCmsEntry);
  const remove = useServerFn(deleteCmsEntry);

  const [session, setSession] = useState<boolean | null>(null);
  const [rows, setRows] = useState<CmsEntry[]>([]);
  const [draft, setDraft] = useState<Draft>(() => ({ ...EMPTY, paths: selectedPage ? [selectedPage] : [] }));
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const suggestedPaths = suggestPaths(draft.title);
  const effectivePaths = draft.paths.length ? draft.paths : suggestedPaths;
  const sourceUrl = originalReferenceUrl(draft.url ?? "");

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setSession(!!data.user));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(!!s?.user));
    return () => sub.subscription.unsubscribe();
  }, []);

  async function refresh() {
    setBusy(true);
    setError(null);
    try {
      const all = await load({ data: { kind: REFERENCE_CMS_KIND, locale: REFERENCE_CMS_LOCALE } });
      setRows(all);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    if (session) refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session]);

  function togglePath(p: string) {
    setDraft((d) => ({
      ...d,
      paths: d.paths.includes(p) ? d.paths.filter((x) => x !== p) : [...d.paths, p],
    }));
  }

  async function onSave() {
    setBusy(true);
    setError(null);
    setMsg(null);
    const url = originalReferenceUrl(draft.url ?? "", window.location.origin);
    if (!url) {
      setError("أدخل رابط HTTPS خارجيًا للنص الأصلي، وليس رابطًا لصفحة داخل المنصة.");
      setBusy(false);
      return;
    }
    const paths = effectivePaths;
    if (!paths.length) {
      setError("اختر صفحة واحدة على الأقل؛ لم نجد صفحة مناسبة تلقائيًا.");
      setBusy(false);
      return;
    }
    try {
      await save({
        data: {
          id: draft.id,
          kind: REFERENCE_CMS_KIND,
          locale: REFERENCE_CMS_LOCALE,
          slug: draft.slug,
          title: draft.title,
          summary: draft.author || null,
          body: encodeReference({
            kind: draft.kind,
            author: draft.author,
            publisher: draft.publisher || undefined,
            year: draft.year || undefined,
            url,
            paths,
          }),
          status: "published",
          sort_order: 0,
        },
      });
      setMsg(`تم حفظ المرجع وربطه بـ ${paths.map((path) => LINKABLE_PATHS.find((page) => page.path === path)?.label ?? path).join("، ")}.`);
      setDraft(EMPTY);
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
          <h1 className="text-2xl font-bold text-primary mb-3 font-arabic">لوحة المراجع محميّة</h1>
          <p className="text-foreground/70 mb-6 font-arabic">يجب تسجيل الدخول بحساب مسؤول أو مترجم.</p>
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
          <h1 className="font-arabic text-3xl font-bold text-primary mb-2">لوحة المراجع الشرعيّة</h1>
          <p className="font-arabic text-foreground/70">
            المراجع المرتبطة لا تعني اعتماد الصفحة؛ يلزم إتمام مراجعتها البشرية والشرعية بشكل مستقل.
          </p>
          <Link to="/admin/cms" className="inline-block mt-3 text-sm text-gold font-arabic hover:underline">
            ← عودة إلى لوحة المحتوى
          </Link>
          <Link to="/admin/reviews" className="block mt-3 text-sm text-gold font-arabic hover:underline">مراجعات الصفحات والتصحيحات والاعتماد ←</Link>
        </header>

        {error && <p className="mb-4 text-sm text-destructive font-arabic">{error}</p>}
        {msg && <p className="mb-4 text-sm text-gold font-arabic">{msg}</p>}

        <section className="mb-8 border-y border-border py-5" aria-labelledby="guidance-review-heading">
          <h2 id="guidance-review-heading" className="font-arabic text-xl text-primary mb-4">مراجع الصفحات ومراجعتها</h2>
          <div className="space-y-4">
            {TRANSLATABLE_PAGES.filter((p) => isReviewableGuidance(p.slug)).map((p) => <div key={p.slug} className="flex flex-wrap items-center gap-3">
              <a href={p.path} className="font-arabic text-gold underline">{p.titleAr} ↗</a>
              <Button variant="outline" size="sm" onClick={() => setDraft({ ...EMPTY, paths: [p.path] })}>إضافة مرجع لهذه الصفحة</Button>
              {TRANSLATION_LOCALES.filter((l) => ["ar", "tr", "id", "ur"].includes(l.id)).map((l) => <Link key={l.id} to="/admin/reviews" search={{ page: p.slug, locale: l.id }} className="text-sm text-gold hover:underline">مراجعة {l.label}</Link>)}
            </div>)}
          </div>
        </section>

        <section className="grid lg:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-border/60 bg-card p-5">
            <h2 className="font-arabic text-lg font-bold text-primary mb-4">
              {draft.id ? "تعديل مرجع" : "مرجع جديد"}
            </h2>
            <div className="space-y-3">
              <input
                value={draft.slug}
                onChange={(e) => setDraft({ ...draft, slug: e.target.value })}
                placeholder="المعرّف (a-z0-9-)"
                dir="ltr"
                className="w-full h-10 px-3 rounded-lg border border-border/60 bg-background"
              />
              <input
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                placeholder="عنوان المرجع"
                className="w-full h-10 px-3 rounded-lg border border-border/60 bg-background font-arabic"
              />
              <div className="grid sm:grid-cols-2 gap-3">
                <select
                  value={draft.kind}
                  onChange={(e) => setDraft({ ...draft, kind: e.target.value as ReferenceKind })}
                  className="h-10 px-3 rounded-lg border border-border/60 bg-background font-arabic"
                >
                  {KINDS.map((k) => (
                    <option key={k} value={k}>
                      {REFERENCE_KIND_LABEL[k].ar}
                    </option>
                  ))}
                </select>
                <input
                  value={draft.author}
                  onChange={(e) => setDraft({ ...draft, author: e.target.value })}
                  placeholder="المؤلّف"
                  className="h-10 px-3 rounded-lg border border-border/60 bg-background font-arabic"
                />
                <input
                  value={draft.publisher ?? ""}
                  onChange={(e) => setDraft({ ...draft, publisher: e.target.value })}
                  placeholder="الناشر (اختياري)"
                  className="h-10 px-3 rounded-lg border border-border/60 bg-background font-arabic"
                />
                <input
                  value={draft.year ?? ""}
                  onChange={(e) => setDraft({ ...draft, year: e.target.value })}
                  placeholder="السنة (اختياري)"
                  className="h-10 px-3 rounded-lg border border-border/60 bg-background font-arabic"
                />
              </div>
              <label htmlFor="reference-original-url" className="block font-arabic text-sm">رابط النص الأصلي *</label>
              <input
                id="reference-original-url"
                type="url"
                required
                value={draft.url ?? ""}
                onChange={(e) => setDraft({ ...draft, url: e.target.value })}
                placeholder="https://…"
                dir="ltr"
                className="w-full h-10 px-3 rounded-lg border border-border/60 bg-background"
              />
              {draft.url && !sourceUrl && <p role="alert" className="text-sm text-destructive font-arabic">يلزم رابط HTTPS خارجي للنص الأصلي.</p>}
              {sourceUrl && <Button asChild variant="link" size="sm"><a href={sourceUrl} target="_blank" rel="noopener noreferrer">النص الأصلي ↗</a></Button>}

              <div>
                <p className="font-arabic text-sm text-foreground/70 mb-2">الصفحات المرتبطة</p>
                <p aria-live="polite" className="font-arabic text-sm text-muted-foreground mb-2">{draft.paths.length ? "الاختيار اليدوي:" : "الربط التلقائي:"} {effectivePaths.length ? effectivePaths.map((path) => LINKABLE_PATHS.find((page) => page.path === path)?.label ?? path).join("، ") : "لم تُحدَّد صفحة مناسبة بعد"}</p>
                {draft.paths.length > 0 && <Button variant="link" size="sm" onClick={() => setDraft((d) => ({ ...d, paths: [] }))}>استعادة الربط التلقائي</Button>}
                <div className="flex flex-wrap gap-2 max-h-48 overflow-auto">
                  {LINKABLE_PATHS.map((p) => (
                    <Button
                      variant="outline"
                      size="sm"
                      key={p.path}
                      type="button"
                      aria-pressed={effectivePaths.includes(p.path)}
                      onClick={() => togglePath(p.path)}
                      className={`px-3 py-1.5 rounded-full text-xs font-arabic border ${
                        effectivePaths.includes(p.path)
                          ? "border-gold text-gold bg-gold/10"
                          : "border-border/60 text-foreground/70"
                      }`}
                    >
                      {p.label}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-1">
                <Button
                  onClick={onSave}
                  disabled={busy || !draft.slug || !draft.title || !draft.author || !sourceUrl}
                  className="font-arabic"
                >
                  <Save className="w-4 h-4" /> حفظ المرجع
                </Button>
                <Button
                  variant="outline"
                  onClick={refresh}
                  disabled={busy}
                  className="h-10 px-4 rounded-lg border border-border/60 inline-flex items-center gap-2 font-arabic"
                >
                  <RefreshCw className={`w-4 h-4 ${busy ? "animate-spin" : ""}`} /> تحديث
                </Button>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-border/60 bg-card p-5">
              <h2 className="font-arabic text-lg font-bold text-primary mb-4">المراجع المضافة ({rows.length})</h2>
              {rows.length === 0 && (
                <p className="font-arabic text-sm text-muted-foreground">لا توجد مراجع مضافة بعد.</p>
              )}
              <ul className="space-y-2 max-h-[320px] overflow-auto">
                {rows.map((r) => {
                  const ref = decodeReference(r.body);
                  return (
                    <li key={r.id} className="flex items-center gap-2 border border-border/50 rounded-lg px-3 py-2">
                      <Button
                        variant="ghost"
                        onClick={() =>
                          setDraft({
                            id: r.id,
                            slug: r.slug,
                            title: r.title,
                            kind: ref?.kind ?? "book",
                            author: ref?.author ?? r.summary ?? "",
                            publisher: ref?.publisher ?? "",
                            year: ref?.year ?? "",
                            url: ref?.url ?? "",
                            paths: ref?.paths ?? [],
                          })
                        }
                        className="flex-1 min-w-0 h-auto whitespace-normal block text-start font-arabic text-sm hover:text-gold"
                      >
                        {r.title}
                        <span className="block text-[11px] text-muted-foreground">
                          {ref ? REFERENCE_KIND_LABEL[ref.kind].ar : "—"} · {ref?.paths.length ?? 0} صفحة
                        </span>
                      </Button>
                      <div className="flex flex-col items-start gap-1 text-xs font-arabic">
                        {ref?.url && originalReferenceUrl(ref.url) ? <a href={originalReferenceUrl(ref.url) ?? undefined} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">النص الأصلي ↗</a> : <span className="text-muted-foreground">رابط النص الأصلي مفقود</span>}
                        {ref?.paths.map((path) => <a key={path} href={path} className="text-gold hover:underline">{LINKABLE_PATHS.find((page) => page.path === path)?.label ?? path}</a>)}
                      </div>
                      <Button variant="ghost" size="icon" onClick={() => onDelete(r.id)} aria-label={`حذف ${r.title}`} className="text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="rounded-2xl border border-border/60 bg-card p-5">
              <h2 className="font-arabic text-lg font-bold text-primary mb-4 inline-flex items-center gap-2">
                <BookOpen className="w-4 h-4" /> المراجع المدمجة ({REFERENCES.length})
              </h2>
              <ul className="space-y-1 text-sm font-arabic text-foreground/75 max-h-48 overflow-auto">
                {REFERENCES.map((r) => (
                  <li key={r.id}>
                    {r.title.ar} — {r.author.ar}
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
