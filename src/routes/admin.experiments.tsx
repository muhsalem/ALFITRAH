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
  start_at: string; // datetime-local
  end_at: string;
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
                      من: {fmtDate(r.start_at)} · إلى: {fmtDate(r.end_at)}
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


        <p className="text-xs text-muted-foreground mt-8">
          ملاحظة: يتم تطبيق الإيقاف على المتصفح خلال دقيقة تقريبًا (يُقرأ عند
          أوّل حدث بعد إعادة تحميل الصفحة). الأحداث السابقة تبقى محفوظة لعرضها
          في لوحة النتائج.
        </p>
      </main>
    </div>
  );
}
