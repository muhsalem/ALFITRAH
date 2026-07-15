import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { supabase } from "@/integrations/supabase/client";
import {
  listExperiments,
  upsertExperiment,
  toggleExperiment,
  deleteExperiment,
  listAssignments,
  listEvents,
  ALLOWED_PRIMARY_EVENTS,
  type Experiment,
  type AssignmentRow,
} from "@/lib/experiments.functions";
import {
  Plus,
  Save,
  Trash2,
  RefreshCw,
  BarChart3,
  Play,
  Pause,
  Search,
  Copy,
  Bug,
  Download,
} from "lucide-react";

export const Route = createFileRoute("/admin/experiments")({
  component: ExperimentsAdminPage,
  head: () => ({
    meta: [
      { title: "إدارة التجارب — البيّنة" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
});

type FormState = {
  id?: string;
  key: string;
  name: string;
  description: string;
  variantsCsv: string;
  weightsCsv: string;
  active: boolean;
  start_at: string;
  end_at: string;
  primary_event: string;
};

const EMPTY: FormState = {
  key: "",
  name: "",
  description: "",
  variantsCsv: "A, B",
  weightsCsv: "50, 50",
  active: true,
  start_at: "",
  end_at: "",
  primary_event: "journey_start",
};

function toLocalInput(iso: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function fromLocalInput(v: string): string | null {
  if (!v) return null;
  const d = new Date(v);
  if (isNaN(d.getTime())) return null;
  return d.toISOString();
}

function fmtDate(iso: string | null): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleString("ar-EG", {
    dateStyle: "short",
    timeStyle: "short",
  });
}

function ExperimentsAdminPage() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [rows, setRows] = useState<Experiment[]>([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<FormState>(EMPTY);
  const [primaryEventSearch, setPrimaryEventSearch] = useState("");

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setAuthed(!!data.session));
  }, []);

  async function load() {
    setLoading(true);
    setErr(null);
    try {
      const r = await listExperiments();
      setRows(r);
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (authed) load();
  }, [authed]);

  function edit(row: Experiment) {
    const variants = row.variants ?? [];
    const weights = row.weights ?? [];
    setForm({
      id: row.id,
      key: row.key,
      name: row.name,
      description: row.description ?? "",
      variantsCsv: variants.join(", "),
      weightsCsv:
        weights.length === variants.length && weights.length > 0
          ? weights.join(", ")
          : variants.map(() => Math.floor(100 / Math.max(variants.length, 1))).join(", "),
      active: row.active,
      start_at: toLocalInput(row.start_at),
      end_at: toLocalInput(row.end_at),
      primary_event: row.primary_event ?? "journey_start",
    });
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function reset() {
    setForm(EMPTY);
  }

  async function save() {
    setSaving(true);
    setErr(null);
    try {
      const variants = form.variantsCsv
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      const weightsRaw = form.weightsCsv
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      let weights: number[] = [];
      if (weightsRaw.length > 0) {
        if (weightsRaw.length !== variants.length) {
          throw new Error("عدد النسب يجب أن يطابق عدد المتغيّرات");
        }
        weights = weightsRaw.map((w) => {
          const n = Number(w);
          if (!Number.isFinite(n) || n < 0) throw new Error("نسبة غير صالحة: " + w);
          return Math.round(n);
        });
        if (weights.reduce((a, b) => a + b, 0) <= 0) {
          throw new Error("مجموع النسب يجب أن يكون أكبر من صفر");
        }
      }
      await upsertExperiment({
        data: {
          id: form.id,
          key: form.key.trim(),
          name: form.name.trim(),
          description: form.description.trim() || null,
          variants,
          weights,
          active: form.active,
          start_at: fromLocalInput(form.start_at),
          end_at: fromLocalInput(form.end_at),
          primary_event: form.primary_event.trim() || null,
        },
      });
      reset();
      await load();
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setSaving(false);
    }
  }

  async function toggle(row: Experiment) {
    try {
      await toggleExperiment({ data: { id: row.id, active: !row.active } });
      await load();
    } catch (e) {
      setErr((e as Error).message);
    }
  }

  async function remove(row: Experiment) {
    if (!confirm(`حذف التجربة «${row.name}»؟ هذا لا يحذف الأحداث المسجَّلة.`)) return;
    try {
      await deleteExperiment({ data: { id: row.id } });
      await load();
    } catch (e) {
      setErr((e as Error).message);
    }
  }

  if (authed === null) return null;

  if (!authed) {
    return (
      <div className="min-h-screen bg-background">
        <SiteHeader />
        <main className="container mx-auto max-w-2xl px-4 py-16 text-center">
          <h1 className="text-2xl font-bold mb-3">إدارة التجارب</h1>
          <p className="text-muted-foreground mb-6">
            هذه اللوحة تتطلّب تسجيل الدخول.
          </p>
          <Link to="/auth">
            <Button>تسجيل الدخول</Button>
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="container mx-auto max-w-5xl px-4 py-8">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div>
            <h1 className="text-3xl font-bold">إدارة التجارب</h1>
            <p className="text-sm text-muted-foreground mt-1">
              أضف تجارب A/B وفعّلها/أوقفها وحدّد نافذة زمنية — دون تعديل الكود.
            </p>
          </div>
          <div className="flex gap-2">
            <Link to="/admin/ab-stats">
              <Button variant="outline" size="sm">
                <BarChart3 className="h-4 w-4 mr-2" />
                نتائج التجارب
              </Button>
            </Link>
            <Button variant="outline" size="sm" onClick={load} disabled={loading}>
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
              تحديث
            </Button>
          </div>
        </div>

        {err && (
          <div className="mb-4 rounded-md border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">
            {err}
          </div>
        )}

        {/* Form */}
        <section className="rounded-xl border bg-card p-5 mb-8">
          <h2 className="text-lg font-semibold mb-4">
            {form.id ? "تعديل تجربة" : "تجربة جديدة"}
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <Label htmlFor="key">المفتاح (لا يُعرض للزوار)</Label>
              <Input
                id="key"
                dir="ltr"
                placeholder="e.g. hero_cta_v2"
                value={form.key}
                onChange={(e) => setForm({ ...form, key: e.target.value })}
                disabled={!!form.id}
              />
              <p className="text-xs text-muted-foreground mt-1">
                أحرف صغيرة، أرقام، وشرطة سفلية فقط. لا يمكن تغييره بعد الحفظ.
              </p>
            </div>
            <div>
              <Label htmlFor="name">الاسم الظاهر</Label>
              <Input
                id="name"
                placeholder="مثال: عنوان الصفحة الرئيسية"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="description">وصف مختصر</Label>
              <Textarea
                id="description"
                rows={2}
                placeholder="ماذا نختبر؟ ما فرضية النجاح؟"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="variants">المتغيّرات (مفصولة بفاصلة)</Label>
              <Input
                id="variants"
                dir="ltr"
                placeholder="A, B, C"
                value={form.variantsCsv}
                onChange={(e) => setForm({ ...form, variantsCsv: e.target.value })}
              />
              <p className="text-xs text-muted-foreground mt-1">
                على الأقل متغيّرين. إن تُرك حقل النسب فارغًا سيقسّم الزوّار بالتساوي.
              </p>
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="weights">نسب التوزيع (٪ لكل متغيّر — بنفس الترتيب)</Label>
              <Input
                id="weights"
                dir="ltr"
                placeholder="50, 50"
                value={form.weightsCsv}
                onChange={(e) => setForm({ ...form, weightsCsv: e.target.value })}
              />
              {(() => {
                const variants = form.variantsCsv.split(",").map((s) => s.trim()).filter(Boolean);
                const raw = form.weightsCsv.split(",").map((s) => s.trim()).filter(Boolean);
                if (raw.length === 0) {
                  const eq = variants.length ? Math.round(100 / variants.length) : 0;
                  return (
                    <p className="text-xs text-muted-foreground mt-1">
                      فارغ = توزيع متساوٍ ({variants.map((v) => `${v}: ${eq}%`).join(" · ") || "—"}).
                    </p>
                  );
                }
                const nums = raw.map((n) => Number(n));
                const bad = nums.some((n) => !Number.isFinite(n) || n < 0);
                const total = nums.reduce((a, b) => a + (Number.isFinite(b) ? b : 0), 0);
                if (bad || raw.length !== variants.length || total <= 0) {
                  return (
                    <p className="text-xs text-destructive mt-1">
                      يجب أن يكون عدد النسب مطابقًا لعدد المتغيّرات ومجموعها &gt; 0.
                    </p>
                  );
                }
                return (
                  <p className="text-xs text-muted-foreground mt-1">
                    الحصص الفعلية:{" "}
                    {variants
                      .map((v, i) => `${v}: ${((nums[i] / total) * 100).toFixed(1)}%`)
                      .join(" · ")}
                  </p>
                );
              })()}
            </div>
            <div>
              <Label htmlFor="start_at">تاريخ البدء (اختياري)</Label>
              <Input
                id="start_at"
                type="datetime-local"
                value={form.start_at}
                onChange={(e) => setForm({ ...form, start_at: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="end_at">تاريخ الانتهاء (اختياري)</Label>
              <Input
                id="end_at"
                type="datetime-local"
                value={form.end_at}
                onChange={(e) => setForm({ ...form, end_at: e.target.value })}
              />
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="primary_event">الحدث الأساسي للنجاح</Label>
              <input
                type="search"
                placeholder="ابحث في الأحداث المتتبَّعة..."
                value={form.primary_event_search ?? ""}
                onChange={(e) => setForm({ ...form, primary_event_search: e.target.value })}
                className="mt-1 w-full h-9 rounded-md border bg-background px-3 text-sm"
                dir="ltr"
              />
              {(() => {
                const q = (form.primary_event_search ?? "").trim().toLowerCase();
                const filtered = q
                  ? ALLOWED_PRIMARY_EVENTS.filter((ev) => ev.toLowerCase().includes(q))
                  : ALLOWED_PRIMARY_EVENTS;
                const currentAllowed = ALLOWED_PRIMARY_EVENTS.includes(form.primary_event as typeof ALLOWED_PRIMARY_EVENTS[number]);
                return (
                  <>
                    <select
                      id="primary_event"
                      dir="ltr"
                      size={Math.min(6, Math.max(3, filtered.length))}
                      value={form.primary_event}
                      onChange={(e) => setForm({ ...form, primary_event: e.target.value })}
                      className="mt-2 w-full rounded-md border bg-background px-3 py-1 text-sm"
                    >
                      {filtered.length === 0 && (
                        <option disabled value="">لا نتائج مطابقة</option>
                      )}
                      {filtered.map((ev) => (
                        <option key={ev} value={ev}>{ev}</option>
                      ))}
                    </select>
                    {!currentAllowed && (
                      <p className="text-xs text-destructive mt-1">
                        ⚠️ الحدث الحالي «{form.primary_event}» غير مُتتبَّع — اختر حدثًا من القائمة.
                      </p>
                    )}
                  </>
                );
              })()}
              <p className="text-xs text-muted-foreground mt-1">
                يُحتسب معدّل التحويل ومؤشر التحسّن مقارنةً بهذا الحدث في لوحة النتائج.
              </p>
            </div>
            <div className="flex items-center gap-3 md:col-span-2">
              <Switch
                id="active"
                checked={form.active}
                onCheckedChange={(v) => setForm({ ...form, active: v })}
              />
              <Label htmlFor="active" className="cursor-pointer">
                مفعّلة الآن (خارج نافذة البدء/الانتهاء تُعتبر متوقّفة تلقائيًا)
              </Label>
            </div>
          </div>
          <div className="flex gap-2 mt-5">
            <Button onClick={save} disabled={saving || !form.key || !form.name}>
              <Save className="h-4 w-4 mr-2" />
              {form.id ? "حفظ التعديلات" : "إضافة التجربة"}
            </Button>
            {form.id && (
              <Button variant="outline" onClick={reset}>
                إلغاء
              </Button>
            )}
            {!form.id && (
              <Button variant="ghost" onClick={reset} type="button">
                <Plus className="h-4 w-4 mr-2" />
                تفريغ الحقول
              </Button>
            )}
          </div>
        </section>

        {/* List */}
        <section>
          <h2 className="text-lg font-semibold mb-3">التجارب المسجَّلة</h2>
          {rows.length === 0 && !loading && (
            <div className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
              لا توجد تجارب بعد. أضف الأولى من النموذج أعلاه.
            </div>
          )}
          <div className="grid gap-3">
            {rows.map((r) => {
              const now = new Date().toISOString();
              const inWindow =
                (!r.start_at || r.start_at <= now) &&
                (!r.end_at || r.end_at >= now);
              const live = r.active && inWindow;
              return (
                <div
                  key={r.id}
                  className="rounded-lg border bg-card p-4 flex flex-col md:flex-row md:items-center gap-3 md:gap-6"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold">{r.name}</span>
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                          live
                            ? "bg-green-500/15 text-green-600 dark:text-green-400"
                            : r.active
                            ? "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {live ? "يعمل الآن" : r.active ? "خارج النافذة" : "موقوفة"}
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5" dir="ltr">
                      {r.key} · [{(() => {
                        const vs = r.variants ?? [];
                        const ws = r.weights ?? [];
                        const total = ws.reduce((a, b) => a + b, 0);
                        if (ws.length === vs.length && total > 0) {
                          return vs.map((v, i) => `${v}: ${((ws[i] / total) * 100).toFixed(0)}%`).join(", ");
                        }
                        const eq = vs.length ? Math.round(100 / vs.length) : 0;
                        return vs.map((v) => `${v}: ${eq}%`).join(", ");
                      })()}]
                    </div>
                    {r.description && (
                      <p className="text-sm mt-1 text-muted-foreground line-clamp-2">
                        {r.description}
                      </p>
                    )}
                    <div className="text-xs text-muted-foreground mt-1">
                      من: {fmtDate(r.start_at)} · إلى: {fmtDate(r.end_at)} · حدث النجاح:{" "}
                      <code dir="ltr">{r.primary_event ?? "journey_start"}</code>
                    </div>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <Button
                      size="sm"
                      variant={r.active ? "outline" : "default"}
                      onClick={() => toggle(r)}
                    >
                      {r.active ? (
                        <>
                          <Pause className="h-4 w-4 mr-1" />
                          إيقاف
                        </>
                      ) : (
                        <>
                          <Play className="h-4 w-4 mr-1" />
                          تفعيل
                        </>
                      )}
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => edit(r)}>
                      تعديل
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => remove(r)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <AssignmentsDebugPanel rows={rows} />

        <EventsExportPanel rows={rows} />


        <p className="text-xs text-muted-foreground mt-8">
          ملاحظة: يتم تطبيق الإيقاف على المتصفح خلال دقيقة تقريبًا (يُقرأ عند
          أوّل حدث بعد إعادة تحميل الصفحة). الأحداث السابقة تبقى محفوظة لعرضها
          في لوحة النتائج.
        </p>
      </main>
    </div>
  );
}

function fmtDateTime(iso: string): string {
  return new Date(iso).toLocaleString("ar-EG", {
    dateStyle: "short",
    timeStyle: "medium",
  });
}

function AssignmentsDebugPanel({ rows }: { rows: Experiment[] }) {
  const [expKey, setExpKey] = useState<string>("");
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(200);
  const [data, setData] = useState<AssignmentRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    if (!expKey && rows.length > 0) setExpKey(rows[0].key);
  }, [rows, expKey]);

  async function load() {
    if (!expKey) return;
    setLoading(true);
    setErr(null);
    try {
      const r = await listAssignments({
        data: {
          experiment: expKey,
          limit,
          search: search.trim() || undefined,
        },
      });
      setData(r);
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (expKey) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expKey]);

  const selectedExp = rows.find((r) => r.key === expKey);
  const variantColor = (v: string) => {
    const palette = [
      "bg-blue-500/15 text-blue-600 dark:text-blue-400",
      "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
      "bg-amber-500/15 text-amber-600 dark:text-amber-400",
      "bg-purple-500/15 text-purple-600 dark:text-purple-400",
      "bg-rose-500/15 text-rose-600 dark:text-rose-400",
    ];
    const idx = (selectedExp?.variants ?? []).indexOf(v);
    return palette[Math.max(0, idx) % palette.length];
  };

  // distribution counts by variant among currently loaded rows
  const dist: Record<string, number> = {};
  for (const r of data) dist[r.variant] = (dist[r.variant] || 0) + 1;
  const total = data.length;

  function exportCsv() {
    const header = [
      "visitor_id",
      "variant",
      "assigned_at",
      "last_seen",
      "event_count",
      "events_json",
    ];
    const lines = [header.join(",")];
    for (const r of data) {
      lines.push(
        [
          r.visitor_id,
          r.variant,
          r.assigned_at,
          r.last_seen,
          String(r.event_count),
          `"${JSON.stringify(r.events).replace(/"/g, '""')}"`,
        ].join(","),
      );
    }
    const blob = new Blob([lines.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `assignments-${expKey}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="mt-10 rounded-xl border bg-card p-5">
      <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
        <div className="flex items-center gap-2">
          <Bug className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-semibold">
            تعيينات الزوّار (تصحيح)
          </h2>
        </div>
        <div className="flex gap-2 flex-wrap items-center">
          <select
            className="h-9 rounded-md border bg-background px-3 text-sm"
            value={expKey}
            onChange={(e) => setExpKey(e.target.value)}
            dir="ltr"
          >
            {rows.map((r) => (
              <option key={r.id} value={r.key}>
                {r.key}
              </option>
            ))}
          </select>
          <div className="relative">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground pointer-events-none" />
            <Input
              dir="ltr"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && load()}
              placeholder="بحث في visitor_id"
              className="h-9 pl-8 w-52"
            />
          </div>
          <select
            className="h-9 rounded-md border bg-background px-2 text-sm"
            value={limit}
            onChange={(e) => setLimit(Number(e.target.value))}
          >
            <option value={100}>100</option>
            <option value={200}>200</option>
            <option value={500}>500</option>
            <option value={1000}>1000</option>
          </select>
          <Button size="sm" variant="outline" onClick={load} disabled={loading}>
            <RefreshCw
              className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`}
            />
            تحديث
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={exportCsv}
            disabled={data.length === 0}
          >
            CSV
          </Button>
        </div>
      </div>

      <p className="text-xs text-muted-foreground mb-3">
        كل صفّ يمثّل زائرًا فريدًا (يُعرَّف بمعرّف عشوائي في cookie/localStorage
        — لا يحتوي على بيانات شخصية). يتم استنتاج المتغيّر من أوّل حدث
        <span dir="ltr"> assigned </span> مسجَّل لذلك الزائر.
      </p>

      {err && (
        <div className="mb-3 rounded-md border border-destructive/50 bg-destructive/10 p-2 text-sm text-destructive">
          {err}
        </div>
      )}

      {/* Distribution summary */}
      {total > 0 && (
        <div className="mb-4 flex flex-wrap gap-2 text-xs">
          <span className="text-muted-foreground">التوزيع الفعلي:</span>
          {Object.entries(dist)
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([v, c]) => (
              <span
                key={v}
                className={`px-2 py-0.5 rounded-full font-medium ${variantColor(v)}`}
              >
                {v}: {c} ({((c / total) * 100).toFixed(1)}%)
              </span>
            ))}
          <span className="text-muted-foreground">
            · المجموع: {total}
          </span>
        </div>
      )}

      {loading && data.length === 0 && (
        <div className="text-sm text-muted-foreground py-6 text-center">
          جارٍ التحميل…
        </div>
      )}

      {!loading && data.length === 0 && (
        <div className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
          لا توجد تعيينات مسجَّلة لهذه التجربة بعد.
        </div>
      )}

      {data.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-xs text-muted-foreground border-b">
              <tr className="text-right">
                <th className="py-2 px-2 font-medium">Visitor</th>
                <th className="py-2 px-2 font-medium">المتغيّر</th>
                <th className="py-2 px-2 font-medium">أوّل تعيين</th>
                <th className="py-2 px-2 font-medium">آخر نشاط</th>
                <th className="py-2 px-2 font-medium">أحداث</th>
                <th className="py-2 px-2 font-medium">تفاصيل</th>
              </tr>
            </thead>
            <tbody>
              {data.map((r) => (
                <tr key={r.visitor_id} className="border-b last:border-b-0 hover:bg-muted/30">
                  <td className="py-2 px-2 font-mono text-xs" dir="ltr">
                    <button
                      className="inline-flex items-center gap-1 hover:text-primary"
                      onClick={() => {
                        navigator.clipboard?.writeText(r.visitor_id).catch(() => {});
                      }}
                      title="نسخ"
                    >
                      {r.visitor_id.slice(0, 10)}…{r.visitor_id.slice(-4)}
                      <Copy className="h-3 w-3 opacity-60" />
                    </button>
                  </td>
                  <td className="py-2 px-2">
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-medium ${variantColor(r.variant)}`}
                    >
                      {r.variant}
                    </span>
                  </td>
                  <td className="py-2 px-2 text-xs text-muted-foreground whitespace-nowrap">
                    {fmtDateTime(r.assigned_at)}
                  </td>
                  <td className="py-2 px-2 text-xs text-muted-foreground whitespace-nowrap">
                    {fmtDateTime(r.last_seen)}
                  </td>
                  <td className="py-2 px-2 text-xs">{r.event_count}</td>
                  <td className="py-2 px-2 text-xs text-muted-foreground" dir="ltr">
                    {Object.entries(r.events)
                      .sort(([a], [b]) => a.localeCompare(b))
                      .map(([k, v]) => `${k}:${v}`)
                      .join(" · ")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function toCsv(rows: Array<Record<string, unknown>>, headers: string[]): string {
  const esc = (v: unknown) => {
    if (v == null) return "";
    const s = String(v);
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const head = headers.join(",");
  const body = rows.map((r) => headers.map((h) => esc(r[h])).join(",")).join("\n");
  return head + "\n" + body;
}

function download(filename: string, content: string) {
  const blob = new Blob(["\uFEFF" + content], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function toDatetimeLocal(iso: string): string {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function EventsExportPanel({ rows }: { rows: Experiment[] }) {
  const [expKey, setExpKey] = useState<string>("");
  const [variant, setVariant] = useState<string>("");
  const [from, setFrom] = useState<string>(() =>
    toDatetimeLocal(new Date(Date.now() - 7 * 24 * 3600 * 1000).toISOString()),
  );
  const [to, setTo] = useState<string>(() => toDatetimeLocal(new Date().toISOString()));
  const [limit, setLimit] = useState(10000);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [lastCount, setLastCount] = useState<number | null>(null);

  useEffect(() => {
    if (!expKey && rows.length) setExpKey(rows[0].key);
  }, [rows, expKey]);

  const selected = rows.find((r) => r.key === expKey);
  const variants = selected?.variants ?? [];

  async function handleExport() {
    if (!expKey) return;
    setBusy(true);
    setErr(null);
    setLastCount(null);
    try {
      const payload: {
        experiment: string;
        variant?: string;
        from?: string;
        to?: string;
        limit: number;
      } = { experiment: expKey, limit };
      if (variant) payload.variant = variant;
      if (from) payload.from = new Date(from).toISOString();
      if (to) payload.to = new Date(to).toISOString();
      const events = await listEvents({ data: payload });
      setLastCount(events.length);
      const csv = toCsv(
        events as unknown as Array<Record<string, unknown>>,
        ["created_at", "experiment", "variant", "event", "visitor_id", "meta", "id"],
      );
      const stamp = new Date().toISOString().replace(/[:.]/g, "-");
      const suffix = variant ? `-${variant}` : "";
      download(`ab_events-${expKey}${suffix}-${stamp}.csv`, csv);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "فشل التصدير");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="mt-10 border rounded-lg p-4 bg-card/40">
      <div className="flex items-center gap-2 mb-4">
        <Download className="h-5 w-5 text-primary" />
        <h2 className="text-lg font-semibold">تصدير أحداث CSV</h2>
      </div>
      <div className="grid gap-3 md:grid-cols-5">
        <div>
          <Label className="text-xs">التجربة</Label>
          <select
            value={expKey}
            onChange={(e) => {
              setExpKey(e.target.value);
              setVariant("");
            }}
            className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
          >
            {rows.map((r) => (
              <option key={r.id} value={r.key}>
                {r.name} ({r.key})
              </option>
            ))}
          </select>
        </div>
        <div>
          <Label className="text-xs">المتغيّر</Label>
          <select
            value={variant}
            onChange={(e) => setVariant(e.target.value)}
            className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="">الكل</option>
            {variants.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </div>
        <div>
          <Label className="text-xs">من</Label>
          <Input
            type="datetime-local"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          />
        </div>
        <div>
          <Label className="text-xs">إلى</Label>
          <Input
            type="datetime-local"
            value={to}
            onChange={(e) => setTo(e.target.value)}
          />
        </div>
        <div>
          <Label className="text-xs">الحد الأقصى</Label>
          <Input
            type="number"
            min={1}
            max={50000}
            value={limit}
            onChange={(e) => setLimit(Math.min(50000, Math.max(1, Number(e.target.value) || 1)))}
          />
        </div>
      </div>
      <div className="flex items-center gap-3 mt-4">
        <Button onClick={handleExport} disabled={busy || !expKey}>
          <Download className="h-4 w-4 mr-2" />
          {busy ? "جاري التصدير…" : "تنزيل CSV"}
        </Button>
        {lastCount != null && (
          <span className="text-sm text-muted-foreground">
            تم تصدير {lastCount.toLocaleString("ar-EG")} حدث
          </span>
        )}
        {err && <span className="text-sm text-destructive">{err}</span>}
      </div>
      <p className="text-xs text-muted-foreground mt-3">
        الأعمدة: created_at, experiment, variant, event, visitor_id, meta (JSON), id.
        الحد الأقصى 50,000 صف لكل تصدير.
      </p>
    </section>
  );
}
