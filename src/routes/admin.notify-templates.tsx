import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Copy, RotateCcw, MessageCircle, Smartphone, Save, Cloud, Loader2 } from "lucide-react";
import { listNotifyTemplates, saveNotifyTemplate, resetNotifyTemplate } from "@/lib/donation.functions";

export const Route = createFileRoute("/admin/notify-templates")({
  head: () => ({
    meta: [
      { title: "قوالب رسائل التبرع | البيّنة" },
      { name: "description", content: "تخصيص ومعاينة قوالب رسائل SMS/WhatsApp لكل مرحلة من مراحل التبرع." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: NotifyTemplatesPage,
});

type Status = "pending" | "paid" | "confirmed" | "allocated" | "impact_reported" | "cancelled" | "failed";
type Lang = "ar" | "en";
type Channel = "sms" | "whatsapp";

const STATUSES: { key: Status; ar: string; en: string; color: string }[] = [
  { key: "pending",         ar: "بانتظار الدفع",   en: "Pending",         color: "bg-amber-500/20 text-amber-300 border-amber-500/40" },
  { key: "paid",            ar: "تم الدفع",         en: "Paid",            color: "bg-sky-500/20 text-sky-300 border-sky-500/40" },
  { key: "confirmed",       ar: "مؤكَّد",           en: "Confirmed",       color: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40" },
  { key: "allocated",       ar: "مُوجَّه للمشروع",  en: "Allocated",       color: "bg-violet-500/20 text-violet-300 border-violet-500/40" },
  { key: "impact_reported", ar: "تقرير الأثر",      en: "Impact Reported", color: "bg-amber-400/20 text-amber-200 border-amber-400/50" },
  { key: "cancelled",       ar: "ملغى",             en: "Cancelled",       color: "bg-zinc-500/20 text-zinc-300 border-zinc-500/40" },
  { key: "failed",          ar: "تعذّر الدفع",      en: "Failed",          color: "bg-rose-500/20 text-rose-300 border-rose-500/40" },
];

const DEFAULTS: Record<Status, Record<Lang, string>> = {
  pending: {
    ar: "البيّنة — تم تسجيل تبرعك ({amount} {currency})، بانتظار تأكيد الدفع.\nرقم الإيصال: {receipt}\nمتابعة: {track_url}",
    en: "Al-Bayyinah — Your pledge ({amount} {currency}) is recorded, awaiting payment confirmation.\nReceipt: {receipt}\nTrack: {track_url}",
  },
  paid: {
    ar: "البيّنة — تم استلام الدفع ({amount} {currency}) وجاري التأكيد.\nرقم الإيصال: {receipt}\nمتابعة: {track_url}",
    en: "Al-Bayyinah — Payment received ({amount} {currency}), confirmation in progress.\nReceipt: {receipt}\nTrack: {track_url}",
  },
  confirmed: {
    ar: "البيّنة — تم تأكيد تبرعك ({amount} {currency}). جزاك الله خيرًا يا {donor}.\nرقم الإيصال: {receipt}\nمتابعة: {track_url}",
    en: "Al-Bayyinah — Your donation ({amount} {currency}) is confirmed. May Allah reward you, {donor}.\nReceipt: {receipt}\nTrack: {track_url}",
  },
  allocated: {
    ar: "البيّنة — تم توجيه تبرعك ({amount} {currency}) إلى المشروع الوقفي المحدد.\nرقم الإيصال: {receipt}\nمتابعة: {track_url}",
    en: "Al-Bayyinah — Your donation ({amount} {currency}) has been allocated to the waqf project.\nReceipt: {receipt}\nTrack: {track_url}",
  },
  impact_reported: {
    ar: "البيّنة — تم إصدار تقرير الأثر لتبرعك ({amount} {currency}) — اطّلع عليه الآن.\nرقم الإيصال: {receipt}\nتقرير الأثر: {track_url}",
    en: "Al-Bayyinah — Impact report for your donation ({amount} {currency}) is available now.\nReceipt: {receipt}\nReport: {track_url}",
  },
  cancelled: {
    ar: "البيّنة — تم إلغاء طلب التبرع ({amount} {currency}).\nرقم الإيصال: {receipt}",
    en: "Al-Bayyinah — Your donation request ({amount} {currency}) was cancelled.\nReceipt: {receipt}",
  },
  failed: {
    ar: "البيّنة — تعذّر إتمام الدفع ({amount} {currency}). يمكنك المحاولة مجددًا.\nرقم الإيصال: {receipt}\nمتابعة: {track_url}",
    en: "Al-Bayyinah — Payment failed ({amount} {currency}). You can try again.\nReceipt: {receipt}\nTrack: {track_url}",
  },
};

const STORAGE_KEY = "al-bayyinah:notify-templates:v1";

const PLACEHOLDERS = [
  { k: "{receipt}", ar: "رقم الإيصال", en: "Receipt number" },
  { k: "{amount}", ar: "المبلغ", en: "Amount" },
  { k: "{currency}", ar: "العملة", en: "Currency" },
  { k: "{donor}", ar: "اسم المتبرع", en: "Donor name" },
  { k: "{track_url}", ar: "رابط المتابعة", en: "Tracking URL" },
];

function render(tpl: string, v: Record<string, string>): string {
  return tpl.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? `{${k}}`);
}

function NotifyTemplatesPage() {
  const [templates, setTemplates] = useState<Record<Channel, Record<Status, Record<Lang, string>>>>({
    sms: DEFAULTS, whatsapp: DEFAULTS,
  });
  const [status, setStatus] = useState<Status>("confirmed");
  const [lang, setLang] = useState<Lang>("ar");
  const [channel, setChannel] = useState<Channel>("whatsapp");
  const [sample, setSample] = useState({
    receipt: "ALB-2026-000842",
    amount: "150",
    currency: "USD",
    donor: "أحمد محمد",
  });
  const [copied, setCopied] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [loadErr, setLoadErr] = useState<string | null>(null);

  const list = useServerFn(listNotifyTemplates);
  const save = useServerFn(saveNotifyTemplate);
  const reset = useServerFn(resetNotifyTemplate);

  // Load DB templates on mount; DB overrides defaults per (channel,status,lang).
  useEffect(() => {
    (async () => {
      try {
        const res = await list();
        if (!res.ok) { setLoadErr("load_failed"); return; }
        setTemplates((prev) => {
          const merged: Record<Channel, Record<Status, Record<Lang, string>>> = {
            sms: { ...prev.sms }, whatsapp: { ...prev.whatsapp },
          };
          for (const row of res.rows) {
            const c = row.channel as Channel;
            if (!merged[c][row.status as Status]) merged[c][row.status as Status] = { ...DEFAULTS[row.status as Status] };
            merged[c][row.status as Status] = { ...merged[c][row.status as Status], [row.lang]: row.body };
          }
          return merged;
        });
      } catch { setLoadErr("network"); }
    })();
  }, [list]);

  function updateTemplate(next: string) {
    setTemplates((prev) => ({
      ...prev,
      [channel]: { ...prev[channel], [status]: { ...prev[channel][status], [lang]: next } },
    }));
  }

  async function saveCurrent() {
    setSaving(true);
    try {
      const body = templates[channel][status][lang];
      const res = await save({ data: { channel, status, lang, body } });
      if (res.ok) setSavedAt(new Date().toLocaleTimeString());
      else alert(lang === "ar" ? "تعذّر حفظ القالب." : "Could not save template.");
    } catch { alert(lang === "ar" ? "خطأ في الشبكة." : "Network error."); }
    finally { setSaving(false); }
  }

  async function resetOne() {
    setTemplates((prev) => ({
      ...prev,
      [channel]: { ...prev[channel], [status]: { ...prev[channel][status], [lang]: DEFAULTS[status][lang] } },
    }));
    try { await reset({ data: { channel, status, lang } }); setSavedAt(new Date().toLocaleTimeString()); } catch {}
  }

  async function resetAll() {
    if (!confirm(lang === "ar" ? "استعادة كل القوالب الافتراضية لهذه القناة؟" : "Reset all templates for this channel?")) return;
    setTemplates((prev) => ({ ...prev, [channel]: DEFAULTS }));
    try {
      for (const s of STATUSES) {
        for (const l of ["ar", "en"] as Lang[]) {
          await reset({ data: { channel, status: s.key, lang: l } });
        }
      }
      setSavedAt(new Date().toLocaleTimeString());
    } catch {}
  }

  const trackUrl = `https://al-bayyinah.org/donation-status?receipt=${encodeURIComponent(sample.receipt)}`;
  const vars = { ...sample, track_url: trackUrl };
  const currentTpl = templates[channel][status][lang];
  const preview = useMemo(() => render(currentTpl, vars), [currentTpl, vars]);
  const charCount = preview.length;
  const smsSegments = Math.ceil(charCount / (lang === "ar" ? 70 : 160));

  async function copyPreview() {
    try {
      await navigator.clipboard.writeText(preview);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  }

  return (
    <div dir={lang === "ar" ? "rtl" : "ltr"} className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-4 py-10 space-y-8">
        <header className="space-y-2">
          <h1 className="text-3xl font-bold text-primary">
            {lang === "ar" ? "قوالب رسائل التبرع" : "Donation Notification Templates"}
          </h1>
          <p className="text-muted-foreground text-sm max-w-2xl">
            {lang === "ar"
              ? "خصّص نص رسائل SMS و WhatsApp لكل مرحلة من مراحل التبرع، وشاهد المعاينة الحيّة مع بيانات تجريبية قابلة للتعديل."
              : "Customize SMS and WhatsApp message text for every donation stage. Preview live with editable sample data."}
          </p>
        </header>

        {/* Status tabs */}
        <div className="flex flex-wrap gap-2">
          {STATUSES.map((s) => (
            <button
              key={s.key}
              onClick={() => setStatus(s.key)}
              className={`px-3 py-1.5 rounded-full border text-sm transition ${
                status === s.key ? s.color + " ring-2 ring-primary/50" : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {lang === "ar" ? s.ar : s.en}
            </button>
          ))}
        </div>

        {/* Lang + channel toggles */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex rounded-lg border border-border p-1">
            {(["ar", "en"] as Lang[]).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-3 py-1 rounded-md text-sm ${lang === l ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
              >
                {l === "ar" ? "العربية" : "English"}
              </button>
            ))}
          </div>
          <div className="inline-flex rounded-lg border border-border p-1">
            {(["whatsapp", "sms"] as Channel[]).map((c) => (
              <button
                key={c}
                onClick={() => setChannel(c)}
                className={`px-3 py-1 rounded-md text-sm inline-flex items-center gap-1.5 ${
                  channel === c ? "bg-primary text-primary-foreground" : "text-muted-foreground"
                }`}
              >
                {c === "whatsapp" ? <MessageCircle className="w-3.5 h-3.5" /> : <Smartphone className="w-3.5 h-3.5" />}
                {c === "whatsapp" ? "WhatsApp" : "SMS"}
              </button>
            ))}
          </div>
          <button
            onClick={resetAll}
            className="ms-auto text-xs text-muted-foreground hover:text-destructive inline-flex items-center gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {lang === "ar" ? "استعادة كل الافتراضيات" : "Reset all"}
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Editor */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h2 className="text-sm font-semibold">
                {lang === "ar" ? "القالب" : "Template"}
              </h2>
              <div className="flex items-center gap-2">
                {savedAt && (
                  <span className="text-[11px] text-muted-foreground inline-flex items-center gap-1">
                    <Cloud className="w-3 h-3" />
                    {lang === "ar" ? `محفوظ ${savedAt}` : `Saved ${savedAt}`}
                  </span>
                )}
                <button
                  onClick={saveCurrent}
                  disabled={saving}
                  className="text-xs px-2 py-1 rounded bg-primary text-primary-foreground disabled:opacity-50 inline-flex items-center gap-1"
                >
                  {saving ? <Loader2 className="w-3 h-3 animate-spin" /> : <Save className="w-3 h-3" />}
                  {lang === "ar" ? "حفظ" : "Save"}
                </button>
                <button
                  onClick={resetOne}
                  className="text-xs text-muted-foreground hover:text-primary inline-flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" />
                  {lang === "ar" ? "استعادة" : "Reset"}
                </button>
              </div>
            </div>
            {loadErr && (
              <p className="text-[11px] text-destructive">
                {lang === "ar" ? "تعذّر تحميل القوالب من السحابة — تُعرض الافتراضيات." : "Could not load templates from cloud — defaults shown."}
              </p>
            )}
            <textarea
              value={currentTpl}
              onChange={(e) => updateTemplate(e.target.value)}
              rows={10}
              className="w-full rounded-lg border border-border bg-card p-3 text-sm font-mono leading-relaxed focus:outline-none focus:ring-2 focus:ring-primary/50"
              dir={lang === "ar" ? "rtl" : "ltr"}
            />
            <div className="rounded-lg border border-border bg-card/50 p-3 space-y-2">
              <div className="text-xs font-semibold text-muted-foreground">
                {lang === "ar" ? "المتغيّرات المتاحة (اضغط للإدراج)" : "Available placeholders (click to insert)"}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {PLACEHOLDERS.map((p) => (
                  <button
                    key={p.k}
                    onClick={() => updateTemplate(currentTpl + " " + p.k)}
                    className="px-2 py-1 rounded bg-primary/10 text-primary text-xs font-mono hover:bg-primary/20"
                    title={lang === "ar" ? p.ar : p.en}
                  >
                    {p.k}
                  </button>
                ))}
              </div>
            </div>

            {/* Sample data */}
            <div className="rounded-lg border border-border bg-card/50 p-3 space-y-2">
              <div className="text-xs font-semibold text-muted-foreground">
                {lang === "ar" ? "بيانات المعاينة" : "Preview data"}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {(["receipt", "amount", "currency", "donor"] as const).map((f) => (
                  <label key={f} className="text-xs space-y-1">
                    <span className="text-muted-foreground">{f}</span>
                    <input
                      value={sample[f]}
                      onChange={(e) => setSample((s) => ({ ...s, [f]: e.target.value }))}
                      className="w-full rounded border border-border bg-background px-2 py-1 text-sm"
                    />
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Preview */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">
                {lang === "ar" ? "المعاينة الحيّة" : "Live preview"}
              </h2>
              <button
                onClick={copyPreview}
                className="text-xs inline-flex items-center gap-1 px-2 py-1 rounded bg-primary/10 text-primary hover:bg-primary/20"
              >
                <Copy className="w-3 h-3" />
                {copied ? (lang === "ar" ? "تم النسخ ✓" : "Copied ✓") : (lang === "ar" ? "نسخ" : "Copy")}
              </button>
            </div>

            {/* Phone mockup */}
            <div className="rounded-3xl border-4 border-zinc-700 bg-zinc-900 p-3 shadow-2xl max-w-sm mx-auto">
              <div className="rounded-2xl bg-zinc-950 p-4 min-h-[360px] flex flex-col">
                <div className="flex items-center gap-2 pb-3 border-b border-zinc-800">
                  {channel === "whatsapp" ? (
                    <MessageCircle className="w-5 h-5 text-emerald-400" />
                  ) : (
                    <Smartphone className="w-5 h-5 text-sky-400" />
                  )}
                  <div className="text-xs text-zinc-400">
                    {channel === "whatsapp" ? "WhatsApp" : "SMS"} · Al-Bayyinah
                  </div>
                </div>
                <div className="mt-4 flex-1">
                  <div
                    className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm whitespace-pre-wrap ${
                      channel === "whatsapp"
                        ? "bg-emerald-900/50 text-emerald-50 rounded-tl-sm"
                        : "bg-sky-900/50 text-sky-50 rounded-tl-sm"
                    }`}
                    dir={lang === "ar" ? "rtl" : "ltr"}
                  >
                    {preview}
                  </div>
                  <div className="mt-1 text-[10px] text-zinc-500">
                    {new Date().toLocaleTimeString(lang === "ar" ? "ar" : "en", { hour: "2-digit", minute: "2-digit" })}
                  </div>
                </div>
              </div>
            </div>

            <div className="text-xs text-muted-foreground flex flex-wrap gap-4 justify-center">
              <span>{lang === "ar" ? "الأحرف" : "Chars"}: <span className="text-foreground font-mono">{charCount}</span></span>
              {channel === "sms" && (
                <span>
                  {lang === "ar" ? "قطاعات SMS" : "SMS segments"}:{" "}
                  <span className={`font-mono ${smsSegments > 1 ? "text-amber-400" : "text-foreground"}`}>{smsSegments}</span>
                </span>
              )}
              <span>{lang === "ar" ? "الرابط" : "Link"}: <span className="text-primary font-mono truncate max-w-[200px] inline-block align-bottom">{trackUrl}</span></span>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-4 text-xs text-amber-200/90">
          {lang === "ar"
            ? "ملاحظة: هذه المعاينة تحفظ التخصيصات محليًا في متصفحك. القوالب المستخدمة فعليًا للإرسال معرّفة في src/lib/donation-notify.server.ts — انسخ النص المعتمد وحدّث الملف لتطبيقه على الإرسال الفعلي."
            : "Note: this preview stores customizations locally in your browser. The templates actually used for sending live in src/lib/donation-notify.server.ts — copy the approved text and update that file to apply it to real sends."}
        </div>
      </div>
    </div>
  );
}
