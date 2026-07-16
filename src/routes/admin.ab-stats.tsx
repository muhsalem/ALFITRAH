import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Button } from "@/components/ui/button";
import { RefreshCw, TrendingUp, Download, Eye, X, FileSpreadsheet, Loader2, Cloud, CloudOff } from "lucide-react";
import * as XLSX from "xlsx";
import { toast } from "sonner";
import { getAbStats, getConversionSeries, getMetaFacets, type AbStats, type AbTimelinePoint, type ConversionSeries, type MetaFacets } from "@/lib/ab.functions";
import { listExperiments, type Experiment } from "@/lib/experiments.functions";
import {
  listFilenameTemplates,
  upsertFilenameTemplate,
  deleteFilenameTemplate,
  clearFilenameTemplates,
  importFilenameTemplates,
  listFilenameTemplateHistory,
  revertFilenameTemplate,
  type FilenameTemplateHistoryEntry,
} from "@/lib/filename-templates.functions";

import { supabase } from "@/integrations/supabase/client";



export const Route = createFileRoute("/admin/ab-stats")({
  component: AbStatsPage,
  head: () => ({
    meta: [
      { title: "A/B Stats — البيّنة" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
});

const EVENT_LABELS: Record<string, string> = {
  assigned: "تعيين المتغيّر",
  impression: "مشاهدة القسم",
  quote_click: "تفاعل مع الشهادات",
  fatiha_play: "تشغيل الفاتحة",
  fatiha_complete: "إكمال الفاتحة",
  cta_journey_click: "نقر على «ابدأ مسار القراءة»",
  cta_reflect_click: "نقر على «بوّابة التأمل»",
  journey_start: "دخول صفحة المسار",
};

const eventLabel = (e: string) => EVENT_LABELS[e] ?? e;

function csvEscape(v: string | number): string {
  const s = String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function slugify(v: string): string {
  return (v || "unknown")
    .toString()
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40) || "unknown";
}

function sanitizeFilename(name: string, ext: string, fallback: string): string {
  const cleaned = (name || "")
    .replace(/[\\/:*?"<>|\r\n\t]+/g, "-")
    .replace(/\s+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 180);
  if (!cleaned) return fallback;
  const lower = cleaned.toLowerCase();
  const suffix = "." + ext.toLowerCase();
  return lower.endsWith(suffix) ? cleaned : `${cleaned}.${ext}`;
}

function validateFilenameInput(
  raw: string,
): { level: "idle" | "ok" | "warn" | "error"; message: string; preview: string } {
  const value = (raw || "").trim();
  if (!value) {
    return { level: "idle", message: "سيُستخدم الاسم الافتراضي.", preview: "" };
  }
  if (value.length > 180) {
    return {
      level: "error",
      message: `الاسم طويل جدًا (${value.length}/180 حرفًا). قصّره قبل التنزيل.`,
      preview: "",
    };
  }
  const forbidden = /[\\/:*?"<>|\r\n\t]/;
  if (forbidden.test(value)) {
    return {
      level: "error",
      message: "الاسم يحتوي على رموز غير مسموح بها: \\ / : * ? \" < > | أو أسطر جديدة.",
      preview: "",
    };
  }
  const reserved = /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\.|$)/i;
  if (reserved.test(value)) {
    return {
      level: "error",
      message: "هذا الاسم محجوز في نظام التشغيل. اختر اسمًا مختلفًا.",
      preview: "",
    };
  }
  const cleaned = value
    .replace(/\s+/g, "-")
    .replace(/^-+|-+$/g, "");
  if (!cleaned) {
    return {
      level: "error",
      message: "الاسم يحتوي على مسافات/شرطات فقط. أدخل حروفًا أو أرقامًا.",
      preview: "",
    };
  }
  const changed = cleaned !== value;
  return {
    level: changed ? "warn" : "ok",
    message: changed
      ? "المسافات ستتحول إلى شرطات (-) عند التنزيل."
      : "الاسم صالح — سيُضاف الامتداد تلقائيًا.",
    preview: cleaned,
  };
}

type FilenameTemplate = { name: string; template: string; createdAt: string };
const FILENAME_TEMPLATES_KEY = "bayyinah_ab_filename_templates_v1";
const FILENAME_TEMPLATE_LIMIT = 20;

function loadFilenameTemplates(): FilenameTemplate[] {
  try {
    const raw = localStorage.getItem(FILENAME_TEMPLATES_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    return arr.filter((t) => t && typeof t.name === "string" && typeof t.template === "string");
  } catch {
    return [];
  }
}

function saveFilenameTemplatesToStorage(list: FilenameTemplate[]) {
  try {
    localStorage.setItem(
      FILENAME_TEMPLATES_KEY,
      JSON.stringify(list.slice(0, FILENAME_TEMPLATE_LIMIT)),
    );
  } catch {
    /* quota — ignore */
  }
}

function expandFilenameTemplate(
  tpl: string,
  ctx: { experiment: string; from: string; to: string; variants: string[]; events: string[] },
): string {
  const stamp = fmtStampCompact();
  return (tpl || "")
    .replace(/\{experiment\}/g, slugify(ctx.experiment || "experiment"))
    .replace(/\{from\}/g, ctx.from ? ctx.from.slice(0, 10).replace(/-/g, "") : "start")
    .replace(/\{to\}/g, ctx.to ? ctx.to.slice(0, 10).replace(/-/g, "") : "now")
    .replace(/\{range\}/g, fmtRangePart(ctx.from, ctx.to))
    .replace(/\{stamp\}/g, stamp)
    .replace(/\{date\}/g, stamp.slice(0, 8))
    .replace(/\{variants\}/g, ctx.variants.map(slugify).join("-") || "all")
    .replace(/\{events\}/g, ctx.events.map(slugify).join("-") || "all");
}

function truncateCsvForPreview(
  csv: string,
  limit: number,
): { text: string; totalLines: number; shownLines: number; truncated: boolean } {
  const clean = csv.replace(/^\uFEFF/, "");
  const lines = clean.split("\n");
  const totalLines = lines.length;
  if (totalLines <= limit) {
    return { text: clean, totalLines, shownLines: totalLines, truncated: false };
  }
  return {
    text: lines.slice(0, limit).join("\n"),
    totalLines,
    shownLines: limit,
    truncated: true,
  };
}





function fmtStampCompact(d = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    d.getFullYear() +
    pad(d.getMonth() + 1) +
    pad(d.getDate()) +
    "-" +
    pad(d.getHours()) +
    pad(d.getMinutes()) +
    pad(d.getSeconds())
  );
}

function fmtRangePart(from: string, to: string): string {
  const iso = (s: string) => {
    if (!s) return "";
    const d = new Date(s);
    if (isNaN(d.getTime())) return "";
    const pad = (n: number) => String(n).padStart(2, "0");
    return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate());
  };
  const f = iso(from);
  const t = iso(to);
  if (!f && !t) return "all-time";
  return `${f || "start"}_to_${t || "now"}`;
}

function buildExportFilename(
  report: string,
  experimentKey: string,
  from: string,
  to: string,
  ext: string,
  extra?: string,
): string {
  const extraPart = extra ? `_${slugify(extra)}` : "";
  return `bayyinah-ab-${report}_${slugify(experimentKey)}_${fmtRangePart(from, to)}${extraPart}_gen-${fmtStampCompact()}.${ext}`;
}


function buildSummaryCsv(
  stats: AbStats | null,
  experimentKey: string,
  primaryEvent: string,
  from: string,
  to: string,
  opts?: { events?: string[]; variants?: string[]; hiddenColumns?: string[]; segments?: Record<string, string[]> },
): { filename: string; csv: string; rowCount: number; columns: string[]; allColumns: string[] } | null {
  if (!stats) return null;
  const allVariants = Object.keys(stats.conversion).sort();
  const variantFilter = opts?.variants && opts.variants.length > 0
    ? new Set(opts.variants)
    : null;
  const variants = variantFilter
    ? allVariants.filter((v) => variantFilter.has(v))
    : allVariants;

  const discovered = new Set<string>();
  for (const v of Object.keys(stats.totals)) {
    for (const e of Object.keys(stats.totals[v])) discovered.add(e);
  }
  const eventFilter = opts?.events && opts.events.length > 0
    ? opts.events.filter((e) => discovered.has(e))
    : Array.from(discovered).sort();
  const eventList = eventFilter;

  const rows: string[] = [];
  rows.push(`# experiment,${csvEscape(experimentKey)}`);
  rows.push(`# primary_event,${csvEscape(primaryEvent)}`);
  rows.push(`# from,${csvEscape(from || "")}`);
  rows.push(`# to,${csvEscape(to || "")}`);
  rows.push(`# variants,${csvEscape(variants.join("|") || "all")}`);
  rows.push(`# events,${csvEscape(eventList.join("|") || "none")}`);
  const segEntries = Object.entries(opts?.segments ?? {}).filter(([, v]) => v && v.length > 0);
  if (segEntries.length > 0) {
    rows.push(`# segments,${csvEscape(segEntries.map(([k, v]) => `${k}=${v.join("|")}`).join(";"))}`);
  }
  rows.push(`# generated_at,${new Date().toISOString()}`);
  rows.push("");

  const allColumns = [
    "variant",
    "visitors",
    "impressions",
    "conversions",
    "conversion_rate",
    ...eventList.map((e) => `event_${e}`),
  ];
  const hidden = new Set(opts?.hiddenColumns ?? []);
  const keepIdx = allColumns.map((c, i) => (hidden.has(c) ? -1 : i)).filter((i) => i >= 0);
  const header = keepIdx.map((i) => allColumns[i]);
  rows.push(header.map(csvEscape).join(","));
  for (const v of variants) {
    const c = stats.conversion[v];
    const t = stats.totals[v] ?? {};
    const full: (string | number)[] = [
      v,
      stats.visitors[v] ?? 0,
      c?.impressions ?? 0,
      c?.conversions ?? 0,
      ((c?.rate ?? 0) * 100).toFixed(2) + "%",
      ...eventList.map((e) => t[e] ?? 0),
    ];
    rows.push(keepIdx.map((i) => csvEscape(full[i])).join(","));
  }

  const csv = "\uFEFF" + rows.join("\n");
  const segEntriesF = Object.entries(opts?.segments ?? {}).filter(([, v]) => v && v.length > 0);
  const hasFilters = Boolean(
    (opts?.events && opts.events.length > 0) ||
      (opts?.variants && opts.variants.length > 0) ||
      (opts?.hiddenColumns && opts.hiddenColumns.length > 0) ||
      segEntriesF.length > 0,
  );
  const report = hasFilters ? "summary-filtered" : "summary";
  const parts: string[] = [];
  if (opts?.variants && opts.variants.length > 0) parts.push(`v-${opts.variants.map(slugify).join("-")}`);
  if (opts?.events && opts.events.length > 0) parts.push(`e-${opts.events.map(slugify).join("-")}`);
  if (segEntriesF.length > 0) parts.push(segEntriesF.map(([k, v]) => `${k}-${v.join("-")}`).join("_"));
  const extraSlug = parts.join("_");
  return {
    filename: buildExportFilename(report, experimentKey, from, to, "csv", extraSlug || undefined),
    csv,
    rowCount: variants.length,
    columns: header,
    allColumns,
  };

}


function buildSummaryXlsx(
  stats: AbStats | null,
  experimentKey: string,
  primaryEvent: string,
  from: string,
  to: string,
  opts?: { events?: string[]; variants?: string[]; hiddenColumns?: string[]; segments?: Record<string, string[]> },
): { filename: string; blob: Blob } | null {
  if (!stats) return null;
  const allVariants = Object.keys(stats.conversion).sort();
  const variantFilter = opts?.variants && opts.variants.length > 0 ? new Set(opts.variants) : null;
  const variants = variantFilter ? allVariants.filter((v) => variantFilter.has(v)) : allVariants;
  const discovered = new Set<string>();
  for (const v of Object.keys(stats.totals)) for (const e of Object.keys(stats.totals[v])) discovered.add(e);
  const eventList = opts?.events && opts.events.length > 0
    ? opts.events.filter((e) => discovered.has(e))
    : Array.from(discovered).sort();

  const metaAoa: (string | number)[][] = [
    ["experiment", experimentKey],
    ["primary_event", primaryEvent],
    ["from", from || ""],
    ["to", to || ""],
    ["variants", variants.join("|") || "all"],
    ["events", eventList.join("|") || "none"],
    ["hidden_columns", (opts?.hiddenColumns ?? []).join("|") || "none"],
    ["segments", Object.entries(opts?.segments ?? {}).filter(([, v]) => v && v.length > 0).map(([k, v]) => `${k}=${v.join("|")}`).join(";") || "none"],
    ["generated_at", new Date().toISOString()],
  ];
  const allColumns = [
    "variant",
    "visitors",
    "impressions",
    "conversions",
    "conversion_rate",
    ...eventList.map((e) => `event_${e}`),
  ];
  const hidden = new Set(opts?.hiddenColumns ?? []);
  const keepIdx = allColumns.map((c, i) => (hidden.has(c) ? -1 : i)).filter((i) => i >= 0);
  const header = keepIdx.map((i) => allColumns[i]);
  const dataAoa: (string | number)[][] = [header];
  for (const v of variants) {
    const c = stats.conversion[v];
    const t = stats.totals[v] ?? {};
    const full: (string | number)[] = [
      v,
      stats.visitors[v] ?? 0,
      c?.impressions ?? 0,
      c?.conversions ?? 0,
      Number(((c?.rate ?? 0) * 100).toFixed(2)) / 100,
      ...eventList.map((e) => (t[e] ?? 0) as number),
    ];
    dataAoa.push(keepIdx.map((i) => full[i]));
  }

  const wb = XLSX.utils.book_new();
  const summarySheet = XLSX.utils.aoa_to_sheet(dataAoa);
  // Format conversion_rate column as percentage (if it's still visible)
  const rateVisibleIdx = header.indexOf("conversion_rate");
  if (rateVisibleIdx >= 0) {
    const rateColLetter = XLSX.utils.encode_col(rateVisibleIdx);
    for (let r = 1; r < dataAoa.length; r++) {
      const cell = summarySheet[`${rateColLetter}${r + 1}`];
      if (cell) cell.z = "0.00%";
    }
  }
  // Column widths
  summarySheet["!cols"] = header.map((h) => ({ wch: Math.max(12, h.length + 2) }));
  XLSX.utils.book_append_sheet(wb, summarySheet, "Summary");

  const metaSheet = XLSX.utils.aoa_to_sheet(metaAoa);
  metaSheet["!cols"] = [{ wch: 18 }, { wch: 60 }];
  XLSX.utils.book_append_sheet(wb, metaSheet, "Meta");

  const out = XLSX.write(wb, { bookType: "xlsx", type: "array" });
  const blob = new Blob([out], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });
  const segEntriesX = Object.entries(opts?.segments ?? {}).filter(([, v]) => v && v.length > 0);
  const hasFilters = Boolean(
    (opts?.events && opts.events.length > 0) ||
      (opts?.variants && opts.variants.length > 0) ||
      (opts?.hiddenColumns && opts.hiddenColumns.length > 0) ||
      segEntriesX.length > 0,
  );

  const report = hasFilters ? "summary-filtered" : "summary";
  const parts: string[] = [];
  if (opts?.variants && opts.variants.length > 0) parts.push(`v-${opts.variants.map(slugify).join("-")}`);
  if (opts?.events && opts.events.length > 0) parts.push(`e-${opts.events.map(slugify).join("-")}`);
  if (segEntriesX.length > 0) parts.push(segEntriesX.map(([k, v]) => `${k}-${v.join("-")}`).join("_"));
  const extraSlug = parts.join("_");
  return {
    filename: buildExportFilename(report, experimentKey, from, to, "xlsx", extraSlug || undefined),
    blob,
  };

}

function downloadBlob(filename: string, blob: Blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// ---------- Export history (localStorage) ----------
type ExportHistoryEntry = {
  at: string; // ISO
  format: "csv" | "xlsx";
  filename: string;
  experiment: string;
  from?: string;
  to?: string;
  variants?: string[];
  events?: string[];
  hiddenColumns?: string[];
  segments?: Record<string, string[]>;
  source: "quick-xlsx" | "export-dialog";
};
const EXPORT_HISTORY_KEY = "ab_export_history_v1";
const EXPORT_HISTORY_MAX = 20;
function loadExportHistory(): ExportHistoryEntry[] {
  try {
    const raw = localStorage.getItem(EXPORT_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ExportHistoryEntry[]).slice(0, EXPORT_HISTORY_MAX) : [];
  } catch { return []; }
}
function saveExportHistory(entries: ExportHistoryEntry[]) {
  try { localStorage.setItem(EXPORT_HISTORY_KEY, JSON.stringify(entries.slice(0, EXPORT_HISTORY_MAX))); } catch {}
}

function downloadCsv(filename: string, csv: string) {
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function AbStatsPage() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [experiments, setExperiments] = useState<Experiment[]>([]);
  const [selectedKey, setSelectedKey] = useState<string>("first_impression_v1");
  const [stats, setStats] = useState<AbStats | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [fromDate, setFromDate] = useState<string>("");
  const [toDate, setToDate] = useState<string>("");
  const [previewCsv, setPreviewCsv] = useState<
    | { filename: string; csv: string; rowCount: number; columns: string[] }
    | null
  >(null);
  const [previewFilenameOverride, setPreviewFilenameOverride] = useState<string>("");
  const [exportFilenameOverride, setExportFilenameOverride] = useState<string>("");
  const [filenameTemplates, setFilenameTemplates] = useState<FilenameTemplate[]>([]);
  // "local" = only localStorage (not signed-in or sync failed).
  // "syncing" = talking to server. "synced" = mirrored to account.
  const [templatesSyncStatus, setTemplatesSyncStatus] = useState<"local" | "syncing" | "synced">("local");
  const [triedTemplate, setTriedTemplate] = useState<{
    name: string;
    template: string;
    preview: string;
    level: "ok" | "warn" | "error";
    message?: string;
  } | null>(null);
  type TriedHistoryEntry = {
    at: string;
    name: string;
    template: string;
    preview: string;
    level: "ok" | "warn" | "error";
    message?: string;
  };
  const TRIED_HISTORY_KEY = "ab-stats.tried-history.v1";
  const TRIED_HISTORY_MAX = 10;
  const [triedHistory, setTriedHistory] = useState<TriedHistoryEntry[]>([]);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(TRIED_HISTORY_KEY);
      if (raw) setTriedHistory(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);
  const recordTried = (
    entry: Omit<TriedHistoryEntry, "at">,
  ) => {
    setTriedTemplate({
      name: entry.name,
      template: entry.template,
      preview: entry.preview,
      level: entry.level,
      message: entry.message,
    });
    setTriedHistory((prev) => {
      const next = [{ ...entry, at: new Date().toISOString() }, ...prev].slice(
        0,
        TRIED_HISTORY_MAX,
      );
      try {
        localStorage.setItem(TRIED_HISTORY_KEY, JSON.stringify(next));
      } catch {
        // ignore quota errors
      }
      return next;
    });
  };
  const clearTriedHistory = () => {
    try { localStorage.removeItem(TRIED_HISTORY_KEY); } catch { /* ignore */ }
    setTriedHistory([]);
  };

  const [batchTemplate, setBatchTemplate] = useState<{
    name: string;
    template: string;
    mode: "variants" | "events";
    rows: { key: string; filename: string; level: "ok" | "warn" | "error"; message?: string }[];
    summary: { ok: number; warn: number; error: number };
  } | null>(null);
  const [multiBatchSelected, setMultiBatchSelected] = useState<Set<string>>(new Set());
  const [batchLevelFilter, setBatchLevelFilter] = useState<Set<"ok" | "warn" | "error">>(
    new Set(["ok", "warn", "error"]),
  );
  const toggleBatchLevel = (lvl: "ok" | "warn" | "error") => {
    setBatchLevelFilter((prev) => {
      const next = new Set(prev);
      if (next.has(lvl)) next.delete(lvl); else next.add(lvl);
      // Never allow an empty filter (would hide everything); re-enable all instead.
      if (next.size === 0) return new Set(["ok", "warn", "error"]);
      return next;
    });
  };

  const [historyTemplate, setHistoryTemplate] = useState<{
    name: string;
    loading: boolean;
    entries: FilenameTemplateHistoryEntry[];
    error?: string;
  } | null>(null);

  useEffect(() => {
    // Instant cache load from localStorage; server sync happens after auth.
    setFilenameTemplates(loadFilenameTemplates());
  }, []);

  const [previewShowAll, setPreviewShowAll] = useState(false);
  const [exportShowAll, setExportShowAll] = useState(false);
  const PREVIEW_ROW_LIMIT = 200;


  const [exportOpen, setExportOpen] = useState(false);
  const [exportExperiment, setExportExperiment] = useState<string>("");
  const [exportFrom, setExportFrom] = useState<string>("");
  const [exportTo, setExportTo] = useState<string>("");
  const [exportVariants, setExportVariants] = useState<Set<string>>(new Set());
  const [exportEvents, setExportEvents] = useState<Set<string>>(new Set());
  const [exportHiddenColumns, setExportHiddenColumns] = useState<Set<string>>(new Set());
  const [exportStats, setExportStats] = useState<AbStats | null>(null);
  const [exportLoading, setExportLoading] = useState(false);


  const [downloadingCsv, setDownloadingCsv] = useState(false);
  const [downloadingXlsx, setDownloadingXlsx] = useState(false);
  const [outerXlsxLoading, setOuterXlsxLoading] = useState(false);
  const [openingExport, setOpeningExport] = useState(false);

  // Segment filters (device / channel / tz / lang from meta)
  const SEGMENT_KEYS = ["device", "channel", "tz", "lang"] as const;
  const SEGMENT_LABELS: Record<string, string> = {
    device: "الجهاز",
    channel: "القناة",
    tz: "المنطقة الزمنية",
    lang: "اللغة",
  };
  const [facets, setFacets] = useState<MetaFacets>({});
  const [segments, setSegments] = useState<Record<string, string[]>>({});
  const [exportHistory, setExportHistory] = useState<ExportHistoryEntry[]>([]);
  useEffect(() => { setExportHistory(loadExportHistory()); }, []);
  const recordExport = (entry: Omit<ExportHistoryEntry, "at">) => {
    setExportHistory((prev) => {
      const next = [{ ...entry, at: new Date().toISOString() }, ...prev].slice(0, EXPORT_HISTORY_MAX);
      saveExportHistory(next);
      return next;
    });
  };
  const clearExportHistory = () => { saveExportHistory([]); setExportHistory([]); };
  const cleanSegments = (s: Record<string, string[]>) => {
    const out: Record<string, string[]> = {};
    for (const [k, v] of Object.entries(s)) if (v && v.length > 0) out[k] = v;
    return out;
  };
  const activeSegments = cleanSegments(segments);
  const hasSegments = Object.keys(activeSegments).length > 0;
  const segmentsSlug = hasSegments
    ? Object.entries(activeSegments)
        .map(([k, vs]) => `${k}-${vs.join("+")}`)
        .join("_")
        .slice(0, 60)
    : "";

  // Export filter presets (persisted in localStorage)
  type ExportPreset = {
    name: string;
    experiment: string;
    from: string;
    to: string;
    variants: string[];
    events: string[];
    filenameOverride: string;
    hiddenColumns?: string[];
    segments?: Record<string, string[]>;
    savedAt: string;
  };

  const PRESETS_KEY = "bayyinah:ab:export-presets:v1";
  const [presets, setPresets] = useState<ExportPreset[]>([]);
  const [selectedPreset, setSelectedPreset] = useState<string>("");
  const [presetNameInput, setPresetNameInput] = useState<string>("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(PRESETS_KEY);
      if (raw) setPresets(JSON.parse(raw));
    } catch {}
  }, []);

  const persistPresets = (list: ExportPreset[]) => {
    setPresets(list);
    try { localStorage.setItem(PRESETS_KEY, JSON.stringify(list)); } catch {}
  };

  const saveCurrentPreset = () => {
    const name = presetNameInput.trim();
    if (!name) { toast.error("أدخل اسمًا للـ Preset أولًا"); return; }
    const preset: ExportPreset = {
      name,
      experiment: exportExperiment,
      from: exportFrom,
      to: exportTo,
      variants: Array.from(exportVariants),
      events: Array.from(exportEvents),
      filenameOverride: exportFilenameOverride,
      hiddenColumns: Array.from(exportHiddenColumns),
      segments: activeSegments,
      savedAt: new Date().toISOString(),
    };

    const next = [...presets.filter((p) => p.name !== name), preset].sort((a, b) => a.name.localeCompare(b.name));
    persistPresets(next);
    setSelectedPreset(name);
    setPresetNameInput("");
    toast.success(`تم حفظ الـ Preset «${name}»`);
  };

  const applyPreset = (name: string) => {
    setSelectedPreset(name);
    if (!name) return;
    const p = presets.find((x) => x.name === name);
    if (!p) return;
    setExportExperiment(p.experiment);
    setExportFrom(p.from);
    setExportTo(p.to);
    setExportVariants(new Set(p.variants));
    setExportEvents(new Set(p.events));
    setExportFilenameOverride(p.filenameOverride || "");
    setExportHiddenColumns(new Set(p.hiddenColumns ?? []));
    setSegments(p.segments ?? {});


    toast.success(`تم تحميل الـ Preset «${name}»`);
  };

  const deletePreset = (name: string) => {
    if (!name) return;
    const next = presets.filter((p) => p.name !== name);
    persistPresets(next);
    if (selectedPreset === name) setSelectedPreset("");
    toast.success(`تم حذف الـ Preset «${name}»`);
  };




  const toIso = (v: string) => {
    if (!v) return undefined;
    const d = new Date(v);
    return isNaN(d.getTime()) ? undefined : d.toISOString();
  };
  const fromIso = toIso(fromDate);
  const toIsoStr = toIso(toDate);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setAuthed(!!data.session);
    });
  }, []);

  useEffect(() => {
    if (!authed) return;
    listExperiments()
      .then((r) => {
        setExperiments(r);
        if (r.length > 0 && !r.some((x) => x.key === selectedKey)) {
          setSelectedKey(r[0].key);
        }
      })
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authed]);

  async function load() {
    setLoading(true);
    setErr(null);
    try {
      const s = await getAbStats({
        data: {
          experiment: selectedKey,
          from: fromIso,
          to: toIsoStr,
          metaFilters: hasSegments ? activeSegments : undefined,
        },
      });
      setStats(s);
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  const segmentsKey = JSON.stringify(activeSegments);
  useEffect(() => {
    if (authed) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authed, selectedKey, fromIso, toIsoStr, segmentsKey]);

  // Load facets (available segment values) whenever experiment/date changes
  useEffect(() => {
    if (!authed) return;
    let cancelled = false;
    getMetaFacets({
      data: {
        experiment: selectedKey,
        from: fromIso,
        to: toIsoStr,
        keys: [...SEGMENT_KEYS],
      },
    })
      .then((f) => { if (!cancelled) setFacets(f); })
      .catch(() => { if (!cancelled) setFacets({}); });
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authed, selectedKey, fromIso, toIsoStr]);

  // Sync filename templates with the account once signed-in.
  // First run: pull server list; if local has entries not on server, migrate them up.
  useEffect(() => {
    if (!authed) return;
    let cancelled = false;
    (async () => {
      setTemplatesSyncStatus("syncing");
      try {
        const remote = await listFilenameTemplates();
        if (cancelled) return;
        const local = loadFilenameTemplates();
        const remoteNames = new Set(remote.map((t) => t.name));
        const onlyLocal = local.filter((t) => !remoteNames.has(t.name));
        let merged: FilenameTemplate[] = remote.map((t) => ({
          name: t.name,
          template: t.template,
          createdAt: t.createdAt,
        }));
        if (onlyLocal.length > 0) {
          const imported = await importFilenameTemplates({
            data: { items: onlyLocal.map((t) => ({ name: t.name, template: t.template })) },
          });
          const byName = new Map(merged.map((t) => [t.name, t]));
          for (const t of imported) {
            byName.set(t.name, { name: t.name, template: t.template, createdAt: t.createdAt });
          }
          merged = Array.from(byName.values()).sort(
            (a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""),
          );
        }
        if (cancelled) return;
        setFilenameTemplates(merged);
        saveFilenameTemplatesToStorage(merged);
        setTemplatesSyncStatus("synced");
      } catch (e) {
        if (cancelled) return;
        setTemplatesSyncStatus("local");
        console.warn("filename templates sync failed", e);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [authed]);



  const exportFromIso = toIso(exportFrom);
  const exportToIso = toIso(exportTo);

  useEffect(() => {
    if (!exportOpen || !exportExperiment) return;
    let cancelled = false;
    setExportLoading(true);
    getAbStats({
      data: {
        experiment: exportExperiment,
        from: exportFromIso,
        to: exportToIso,
        metaFilters: hasSegments ? activeSegments : undefined,
      },
    })
      .then((s) => {
        if (cancelled) return;
        setExportStats(s);
        setExportVariants((prev) =>
          prev.size === 0 ? new Set(Object.keys(s.conversion)) : prev,
        );
        const ev = new Set<string>();
        for (const v of Object.keys(s.totals)) for (const e of Object.keys(s.totals[v])) ev.add(e);
        setExportEvents((prev) => (prev.size === 0 ? ev : prev));
      })
      .catch(() => {})
      .finally(() => { if (!cancelled) setExportLoading(false); });
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exportOpen, exportExperiment, exportFromIso, exportToIso, segmentsKey]);




  if (authed === null) return null;

  if (!authed) {
    return (
      <div dir="rtl" className="min-h-screen bg-background text-foreground">
        <SiteHeader />
        <main className="mx-auto max-w-lg px-4 py-16 text-center">
          <h1 className="text-2xl font-bold mb-3">مطلوب تسجيل الدخول</h1>
          <p className="text-muted-foreground mb-6">
            هذه اللوحة للإدارة فقط. سجّل الدخول للاطلاع على نتائج التجربة.
          </p>
          <a
            href="/auth"
            className="inline-flex items-center px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold"
          >
            تسجيل الدخول
          </a>
        </main>
      </div>
    );
  }

  const variants = stats ? Object.keys(stats.conversion).sort() : [];
  const allEvents = new Set<string>();
  if (stats) {
    for (const v of Object.keys(stats.totals)) {
      for (const e of Object.keys(stats.totals[v])) allEvents.add(e);
    }
  }
  const eventList = Array.from(allEvents).sort((a, b) => {
    const order = Object.keys(EVENT_LABELS);
    const ai = order.indexOf(a);
    const bi = order.indexOf(b);
    return (ai < 0 ? 99 : ai) - (bi < 0 ? 99 : bi);
  });

  const selectedExp = experiments.find((e) => e.key === selectedKey);
  const primaryEvent = stats?.primaryEvent ?? "journey_start";

  return (
    <div dir="rtl" className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-4xl px-4 py-10">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2">
              <TrendingUp className="h-6 w-6 text-primary" />
              نتائج التجارب A/B
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              حدث النجاح لهذه التجربة:{" "}
              <code dir="ltr">{primaryEvent}</code>{" "}
              <span className="text-muted-foreground/70">
                ({eventLabel(primaryEvent)})
              </span>
            </p>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={selectedKey}
              onChange={(e) => setSelectedKey(e.target.value)}
              dir="ltr"
              className="h-9 rounded-md border bg-background px-2 text-sm"
            >
              {(experiments.length > 0
                ? experiments
                : [{ key: "first_impression_v1", name: "first_impression_v1", primary_event: null } as Experiment]
              ).map((exp) => (
                <option key={exp.key} value={exp.key}>
                  {exp.name || exp.key}
                </option>
              ))}
            </select>
            <Button variant="outline" onClick={load} disabled={loading}>
              <RefreshCw className={`h-4 w-4 me-1 ${loading ? "animate-spin" : ""}`} />
              تحديث
            </Button>
            <Button
              variant="outline"
              onClick={async () => {
                setOpeningExport(true);
                try {
                  await new Promise((r) => setTimeout(r, 0));
                  setExportExperiment(selectedKey);
                  setExportFrom(fromDate);
                  setExportTo(toDate);
                  setExportVariants(new Set(variants));
                  setExportEvents(new Set(eventList));
                  setExportStats(stats);
                  setExportOpen(true);
                } catch (err) {
                  console.error(err);
                  toast.error("تعذّر فتح نافذة التصدير", {
                    description: err instanceof Error ? err.message : "خطأ غير متوقع",
                  });
                } finally {
                  setOpeningExport(false);
                }
              }}
              disabled={!stats || variants.length === 0 || openingExport}
            >
              {openingExport ? (
                <Loader2 className="h-4 w-4 me-1 animate-spin" />
              ) : (
                <Eye className="h-4 w-4 me-1" />
              )}
              {openingExport ? "جارٍ التحضير…" : "تصدير CSV مع فلاتر"}
            </Button>
            <Button
              variant="outline"
              onClick={async () => {
                setDownloadingCsv(true);
                try {
                  await new Promise((r) => setTimeout(r, 0));
                  const vSet = exportVariants.size > 0 ? exportVariants : new Set(variants);
                  const eSet = exportEvents.size > 0 ? exportEvents : new Set(eventList);
                  const built = buildSummaryCsv(
                    stats,
                    selectedKey,
                    primaryEvent,
                    fromIso ?? "",
                    toIsoStr ?? "",
                    {
                      variants: variants.filter((v) => vSet.has(v)),
                      events: eventList.filter((e) => eSet.has(e)),
                      hiddenColumns: Array.from(exportHiddenColumns),
                      segments: activeSegments,
                    },
                  );
                  if (!built) {
                    toast.error("لا توجد بيانات كافية لتوليد CSV");
                    return;
                  }
                  const finalName = sanitizeFilename(exportFilenameOverride || built.filename, "csv", built.filename);
                  downloadCsv(finalName, built.csv);
                  recordExport({ format: "csv", filename: finalName, experiment: selectedKey, from: fromIso ?? "", to: toIsoStr ?? "", variants: Array.from(vSet), events: Array.from(eSet), hiddenColumns: Array.from(exportHiddenColumns), segments: activeSegments, source: "export-dialog" });
                  toast.success("تم تنزيل ملف CSV", { description: finalName });
                } catch (err) {
                  console.error(err);
                  toast.error("فشل تنزيل ملف CSV", {
                    description: err instanceof Error ? err.message : "خطأ غير متوقع أثناء التنزيل",
                  });
                } finally {
                  setDownloadingCsv(false);
                }
              }}
              disabled={!stats || variants.length === 0 || downloadingCsv}
              title="تنزيل CSV مباشرة بنفس إعدادات نافذة التصدير الحالية"
            >
              {downloadingCsv ? (
                <Loader2 className="h-4 w-4 me-1 animate-spin" />
              ) : (
                <Download className="h-4 w-4 me-1" />
              )}
              {downloadingCsv ? "جارٍ التنزيل…" : "تنزيل CSV سريع"}
            </Button>
            <Button
              variant="outline"
              onClick={async () => {
                setOuterXlsxLoading(true);
                try {
                  await new Promise((r) => setTimeout(r, 0));
                  const built = buildSummaryXlsx(stats, selectedKey, primaryEvent, fromIso ?? "", toIsoStr ?? "", { segments: activeSegments });
                  if (!built) {
                    toast.error("لا توجد بيانات كافية لتوليد ملف XLSX");
                    return;
                  }
                  downloadBlob(built.filename, built.blob);
                  recordExport({ format: "xlsx", filename: built.filename, experiment: selectedKey, from: fromIso ?? "", to: toIsoStr ?? "", segments: activeSegments, source: "quick-xlsx" });
                  toast.success("تم تنزيل ملف XLSX", { description: built.filename });
                } catch (err) {
                  console.error(err);
                  toast.error("فشل توليد ملف XLSX", {
                    description: err instanceof Error ? err.message : "خطأ غير متوقع أثناء التوليد",
                  });
                } finally {
                  setOuterXlsxLoading(false);
                }
              }}
              disabled={!stats || variants.length === 0 || outerXlsxLoading}
            >
              {outerXlsxLoading ? (
                <Loader2 className="h-4 w-4 me-1 animate-spin" />
              ) : (
                <FileSpreadsheet className="h-4 w-4 me-1" />
              )}
              {outerXlsxLoading ? "جارٍ التوليد…" : "تصدير XLSX"}
            </Button>

          </div>
        </div>

        {/* Date range filter */}
        <div className="flex flex-wrap items-end gap-3 mb-6 rounded-xl border border-border/60 bg-card/40 p-3">
          <div className="flex flex-col gap-1">
            <label className="text-xs text-muted-foreground">من تاريخ</label>
            <input
              type="datetime-local"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="h-9 rounded-md border bg-background px-2 text-sm"
              dir="ltr"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs text-muted-foreground">إلى تاريخ</label>
            <input
              type="datetime-local"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="h-9 rounded-md border bg-background px-2 text-sm"
              dir="ltr"
            />
          </div>
          <div className="flex items-center gap-2">
            {[
              { label: "٢٤ ساعة", h: 24 },
              { label: "٧ أيام", h: 24 * 7 },
              { label: "٣٠ يوم", h: 24 * 30 },
            ].map((p) => (
              <Button
                key={p.h}
                variant="ghost"
                size="sm"
                onClick={() => {
                  const now = new Date();
                  const from = new Date(now.getTime() - p.h * 3600 * 1000);
                  const fmt = (d: Date) =>
                    new Date(d.getTime() - d.getTimezoneOffset() * 60000)
                      .toISOString()
                      .slice(0, 16);
                  setFromDate(fmt(from));
                  setToDate(fmt(now));
                }}
              >
                {p.label}
              </Button>
            ))}
            {(fromDate || toDate) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setFromDate("");
                  setToDate("");
                }}
              >
                مسح
              </Button>
            )}
          </div>
        </div>


        {/* Segment filters — device / channel / tz / lang */}
        <div className="mb-6 rounded-xl border border-border/60 bg-card/40 p-3">
          <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
            <div>
              <div className="text-sm font-semibold">تقسيم البيانات — Segments</div>
              <div className="text-[11px] text-muted-foreground">
                فلاتر تعتمد على خصائص الحدث (جهاز/قناة/منطقة/لغة). تُطبَّق على المخططات والتصدير.
              </div>
            </div>
            {hasSegments && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSegments({})}
                className="text-xs"
              >
                مسح كل الفلاتر
              </Button>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {SEGMENT_KEYS.map((k) => {
              const vals = facets[k] ?? [];
              const selected = new Set(segments[k] ?? []);
              return (
                <div key={k} className="rounded-lg border border-border/50 bg-muted/20 p-2">
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="text-xs font-medium">
                      {SEGMENT_LABELS[k]} <span className="text-muted-foreground">({selected.size}/{vals.length})</span>
                    </div>
                    {selected.size > 0 && (
                      <button
                        type="button"
                        onClick={() => setSegments((prev) => { const n = { ...prev }; delete n[k]; return n; })}
                        className="text-[10px] underline text-muted-foreground"
                      >
                        مسح
                      </button>
                    )}
                  </div>
                  {vals.length === 0 ? (
                    <p className="text-[11px] text-muted-foreground">لا توجد بيانات لهذا البُعد في النطاق المحدد.</p>
                  ) : (
                    <div className="flex flex-wrap gap-1.5 max-h-24 overflow-auto">
                      {vals.map((f) => {
                        const on = selected.has(f.value);
                        return (
                          <button
                            key={f.value}
                            type="button"
                            onClick={() => setSegments((prev) => {
                              const cur = new Set(prev[k] ?? []);
                              if (cur.has(f.value)) cur.delete(f.value);
                              else cur.add(f.value);
                              const next = { ...prev };
                              if (cur.size === 0) delete next[k];
                              else next[k] = Array.from(cur);
                              return next;
                            })}
                            className={`px-2 py-0.5 rounded-full text-[11px] border transition ${
                              on
                                ? "bg-primary text-primary-foreground border-primary"
                                : "bg-background border-border/60 hover:border-primary/60"
                            }`}
                            dir="ltr"
                            title={`${f.value} — ${f.count}`}
                          >
                            {f.value} <span className="opacity-60">({f.count})</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          {hasSegments && (
            <div className="mt-2 text-[11px] text-muted-foreground">
              فلاتر نشطة:{" "}
              {Object.entries(activeSegments).map(([k, vs]) => (
                <code key={k} dir="ltr" className="me-2">
                  {k}={vs.join("|")}
                </code>
              ))}
            </div>
          )}
        </div>

        {/* Export history */}
        <details className="mb-6 rounded-xl border border-border/60 bg-card/40 p-3" open={exportHistory.length > 0 && exportHistory.length <= 3}>
          <summary className="flex items-center justify-between cursor-pointer list-none">
            <div>
              <div className="text-sm font-semibold">سجل التصدير — آخر {EXPORT_HISTORY_MAX} عملية</div>
              <div className="text-[11px] text-muted-foreground">
                يُحفَظ محليًا في هذا المتصفح فقط. اضغط لعرض/إخفاء التفاصيل.
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">{exportHistory.length} عملية</span>
              {exportHistory.length > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-xs h-7"
                  onClick={(e) => { e.preventDefault(); clearExportHistory(); toast.success("تم مسح السجل"); }}
                >
                  مسح
                </Button>
              )}
            </div>
          </summary>
          {exportHistory.length === 0 ? (
            <p className="mt-3 text-xs text-muted-foreground">لا توجد عمليات تصدير بعد.</p>
          ) : (
            <div className="mt-3 max-h-72 overflow-auto rounded-md border border-border/40">
              <table className="w-full text-[11px]">
                <thead className="bg-muted/40 text-muted-foreground">
                  <tr>
                    <th className="text-start p-2 font-medium">الوقت</th>
                    <th className="text-start p-2 font-medium">النوع</th>
                    <th className="text-start p-2 font-medium">التجربة</th>
                    <th className="text-start p-2 font-medium">النطاق</th>
                    <th className="text-start p-2 font-medium">الفلاتر</th>
                    <th className="text-start p-2 font-medium">الملف</th>
                  </tr>
                </thead>
                <tbody>
                  {exportHistory.map((h, i) => {
                    const d = new Date(h.at);
                    const fmtDate = d.toLocaleString("ar", { dateStyle: "short", timeStyle: "short" });
                    const range = h.from || h.to ? `${h.from || "…"} → ${h.to || "…"}` : "الكل";
                    const chips: string[] = [];
                    if (h.variants && h.variants.length > 0) chips.push(`v:${h.variants.length}`);
                    if (h.events && h.events.length > 0) chips.push(`e:${h.events.length}`);
                    if (h.hiddenColumns && h.hiddenColumns.length > 0) chips.push(`hide:${h.hiddenColumns.length}`);
                    const segs = h.segments ? Object.entries(h.segments).filter(([, v]) => v && v.length > 0) : [];
                    if (segs.length > 0) chips.push(...segs.map(([k, v]) => `${k}=${v.join("|")}`));
                    return (
                      <tr key={i} className="border-t border-border/40 align-top hover:bg-muted/20">
                        <td className="p-2 whitespace-nowrap">{fmtDate}</td>
                        <td className="p-2">
                          <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${h.format === "xlsx" ? "bg-emerald-500/15 text-emerald-600" : "bg-sky-500/15 text-sky-600"}`}>
                            {h.format.toUpperCase()}
                          </span>
                        </td>
                        <td className="p-2 font-mono" dir="ltr">{h.experiment}</td>
                        <td className="p-2 font-mono text-[10px]" dir="ltr">{range}</td>
                        <td className="p-2">
                          {chips.length === 0 ? (
                            <span className="text-muted-foreground">—</span>
                          ) : (
                            <div className="flex flex-wrap gap-1">
                              {chips.map((c, ci) => (
                                <code key={ci} className="px-1 py-0.5 rounded bg-muted/60 text-[10px]" dir="ltr">{c}</code>
                              ))}
                            </div>
                          )}
                        </td>
                        <td className="p-2 font-mono text-[10px] break-all" dir="ltr" title={h.filename}>{h.filename}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </details>

        {selectedExp?.description && (
          <p className="text-xs text-muted-foreground mb-4">{selectedExp.description}</p>
        )}

        {err && (
          <div className="rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm mb-6">
            {err}
          </div>
        )}


        {stats && variants.length === 0 && (
          <p className="text-muted-foreground">لا توجد بيانات بعد.</p>
        )}

        {stats && variants.length > 0 && (
          <>
            {/* Significance banner */}
            {(() => {
              if (variants.length < 2) return null;
              const [a, b] = variants;
              const ca = stats.conversion[a];
              const cb = stats.conversion[b];
              if (!ca?.impressions || !cb?.impressions) return null;
              const p1 = ca.rate, p2 = cb.rate;
              const n1 = ca.impressions, n2 = cb.impressions;
              const p = (ca.conversions + cb.conversions) / (n1 + n2);
              const se = Math.sqrt(p * (1 - p) * (1 / n1 + 1 / n2));
              const z = se > 0 ? (p2 - p1) / se : 0;
              const absZ = Math.abs(z);
              // two-tailed p-value approx via erfc
              const erfc = (x: number) => {
                const t = 1 / (1 + 0.3275911 * Math.abs(x));
                const y =
                  1 -
                  (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t -
                    0.284496736) *
                    t +
                    0.254829592) *
                    t *
                    Math.exp(-x * x);
                return x >= 0 ? 1 - y : 1 + y;
              };
              const pValue = erfc(absZ / Math.SQRT2);
              const winner = p2 > p1 ? b : a;
              const loser = winner === a ? b : a;
              const lift =
                p1 > 0 && p2 > 0
                  ? (((winner === b ? p2 : p1) / (loser === b ? p2 : p1)) - 1) * 100
                  : 0;
              const significant = pValue < 0.05 && n1 >= 100 && n2 >= 100;
              return (
                <div
                  className={`rounded-2xl border p-4 mb-6 text-sm ${
                    significant
                      ? "border-emerald/40 bg-emerald/5"
                      : "border-border/60 bg-muted/20"
                  }`}
                >
                  {significant ? (
                    <>
                      ✅ <b>المتغيّر {winner}</b> يتفوّق بفارق{" "}
                      <b>{lift.toFixed(1)}%</b> — دلالة إحصائية{" "}
                      (p={pValue.toFixed(3)}, z={z.toFixed(2)}).
                    </>
                  ) : (
                    <>
                      ⏳ لا توجد دلالة إحصائية بعد (p={pValue.toFixed(3)}, z=
                      {z.toFixed(2)}). تحتاج مزيدًا من الزوّار (الحد الأدنى ~100
                      لكل متغيّر).
                    </>
                  )}
                </div>
              );
            })()}

            {/* Conversion cards */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {variants.map((v) => {
                const c = stats.conversion[v];
                const pct = (c.rate * 100).toFixed(1);
                const other = variants.find((x) => x !== v);
                const isWinner =
                  other &&
                  stats.conversion[v].rate > stats.conversion[other].rate &&
                  stats.conversion[v].impressions >= 50;
                return (
                  <div
                    key={v}
                    className={`rounded-2xl border p-5 ${
                      isWinner
                        ? "border-gold/60 bg-gold/5 shadow-glow"
                        : "border-border/60 bg-card/50"
                    }`}
                  >
                    <div className="text-xs text-muted-foreground mb-1 flex items-center justify-between">
                      <span>المتغيّر {v}</span>
                      {isWinner && (
                        <span className="text-gold font-bold">★ الأعلى</span>
                      )}
                    </div>
                    <div className="text-3xl font-bold text-primary">{pct}%</div>
                    <div className="text-sm text-muted-foreground mt-1">
                      {eventLabel(primaryEvent)}: {c.conversions} من{" "}
                      {c.impressions} مشاهدة
                    </div>
                    {(() => {
                      const other = variants.find((x) => x !== v);
                      if (!other) return null;
                      const otherRate = stats.conversion[other].rate;
                      if (otherRate <= 0 || c.rate <= 0) return null;
                      const lift = ((c.rate - otherRate) / otherRate) * 100;
                      const positive = lift > 0;
                      return (
                        <div
                          className={`text-xs mt-2 font-semibold ${
                            positive
                              ? "text-emerald-600 dark:text-emerald-400"
                              : "text-destructive"
                          }`}
                        >
                          {positive ? "▲" : "▼"} {Math.abs(lift).toFixed(1)}%{" "}
                          مقارنةً بـ {other}
                        </div>
                      );
                    })()}
                    <div className="text-xs text-muted-foreground mt-2">
                      زوّار فريدون: {stats.visitors[v] ?? 0}
                    </div>
                  </div>
                );
              })}
            </div>


            {/* Funnel chart — first_impression only */}
            {selectedKey === "first_impression_v1" && (
            <div className="rounded-2xl border border-border/60 bg-card/50 p-5 mb-8">
              <h2 className="text-lg font-bold mb-1">مسار التحويل (Funnel)</h2>
              <p className="text-xs text-muted-foreground mb-5">
                مشاهدة → تفاعل (فاتحة/شهادات) → نقر «ابدأ الرحلة» → دخول
                صفحة المسار. النِّسب محسوبة من قمّة القمع لكل متغيّر.
              </p>
              <div className={`grid gap-6 ${variants.length > 1 ? "md:grid-cols-2" : ""}`}>
                {variants.map((v) => {
                  const t = stats.totals[v] ?? {};
                  const steps = [
                    { key: "impression", label: "مشاهدة القسم", count: t.impression ?? 0 },
                    {
                      key: "engage",
                      label: "تفاعل (فاتحة/شهادات)",
                      count: (t.fatiha_play ?? 0) + (t.quote_click ?? 0),
                    },
                    {
                      key: "cta",
                      label: "نقر «ابدأ الرحلة»",
                      count: t.cta_journey_click ?? 0,
                    },
                    {
                      key: "journey_start",
                      label: "دخول صفحة المسار",
                      count: t.journey_start ?? 0,
                    },
                  ];
                  const top = Math.max(steps[0].count, 1);
                  return (
                    <div key={v} className="space-y-2">
                      <div className="text-sm font-semibold mb-2">
                        المتغيّر {v} —{" "}
                        <span className="text-muted-foreground font-normal">
                          {v === "A" ? "الشهادات أوّلًا" : "الفاتحة أوّلًا"}
                        </span>
                      </div>
                      {steps.map((s, i) => {
                        const pctOfTop = (s.count / top) * 100;
                        const prev = i > 0 ? steps[i - 1].count : s.count;
                        const dropRate = prev > 0 ? ((prev - s.count) / prev) * 100 : 0;
                        const conv = top > 0 ? (s.count / top) * 100 : 0;
                        const worstDrop = i > 0 && dropRate >= 60 && prev >= 20;
                        return (
                          <div key={s.key}>
                            <div className="flex items-baseline justify-between text-xs mb-1">
                              <span className="font-medium">{s.label}</span>
                              <span className="tabular-nums text-muted-foreground">
                                {s.count} · {conv.toFixed(1)}%
                                {i > 0 && (
                                  <span className={`ms-2 ${worstDrop ? "text-destructive font-bold" : ""}`}>
                                    ▼ {dropRate.toFixed(0)}%
                                  </span>
                                )}
                              </span>
                            </div>
                            <div className="h-6 rounded-md bg-muted overflow-hidden">
                              <div
                                className={`h-full transition-all ${
                                  i === steps.length - 1
                                    ? "bg-gradient-to-l from-gold to-primary"
                                    : "bg-gradient-to-l from-primary to-primary/50"
                                }`}
                                style={{ width: `${Math.max(pctOfTop, 2)}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                      {(() => {
                        const drops = steps.slice(1).map((s, i) => ({
                          label: `${steps[i].label} → ${s.label}`,
                          rate: steps[i].count > 0 ? ((steps[i].count - s.count) / steps[i].count) * 100 : 0,
                          prev: steps[i].count,
                        }));
                        const worst = drops
                          .filter((d) => d.prev >= 20)
                          .sort((a, b) => b.rate - a.rate)[0];
                        if (!worst) return null;
                        return (
                          <div className="mt-3 text-xs rounded-lg border border-destructive/30 bg-destructive/5 p-2">
                            أكبر هبوط: <b>{worst.label}</b> ({worst.rate.toFixed(0)}%)
                          </div>
                        );
                      })()}
                    </div>
                  );
                })}
              </div>
            </div>
            )}

            {/* Timeline chart */}
            <TimelineChart timeline={stats.timeline} />

            {/* Conversion rate over time */}
            <ConversionRateChart
              experimentKey={selectedKey}
              primaryEvent={primaryEvent}
              from={fromIso}
              to={toIsoStr}
            />



            {/* Detailed table */}



            <div className="rounded-2xl border border-border/60 overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-muted/40">
                  <tr>
                    <th className="text-start p-3">الحدث</th>
                    {variants.map((v) => (
                      <th key={v} className="text-center p-3 w-24">
                        {v}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {eventList.map((e) => (
                    <tr key={e} className="border-t border-border/40">
                      <td className="p-3">
                        <div className="font-medium">
                          {EVENT_LABELS[e] ?? e}
                        </div>
                        <div className="text-xs text-muted-foreground font-mono">
                          {e}
                        </div>
                      </td>
                      {variants.map((v) => (
                        <td key={v} className="p-3 text-center tabular-nums">
                          {stats.totals[v]?.[e] ?? 0}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-xs text-muted-foreground mt-4 leading-relaxed">
              «التحويل» = زوّار وصلوا لصفحة <code>/journey</code> بعد رؤية
              الانطباع الأول (مرّة واحدة لكل زائر). البيانات مجهولة الهوية
              (معرّف عشوائي في المتصفح فقط).
            </p>
          </>
        )}
      </main>

      {previewCsv && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setPreviewCsv(null)}
        >
          <div
            dir="rtl"
            className="w-full max-w-3xl max-h-[85vh] flex flex-col rounded-2xl border border-border/60 bg-card shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-border/60">
              <div>
                <h3 className="font-bold text-lg">معاينة ملف CSV</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  <code dir="ltr">{previewCsv.filename}</code> · {previewCsv.rowCount} صف بيانات · {previewCsv.columns.length} عمود
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  النطاق:{" "}
                  <code dir="ltr">{fromIso ?? "—"}</code> →{" "}
                  <code dir="ltr">{toIsoStr ?? "—"}</code>
                </p>
              </div>
              <button
                onClick={() => setPreviewCsv(null)}
                className="p-2 rounded-md hover:bg-muted"
                aria-label="إغلاق"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-4 overflow-auto flex-1">
              <label className="block mb-4">
                <span className="block text-xs text-muted-foreground mb-1">
                  اسم الملف عند التنزيل:
                </span>
                <div className="flex gap-2">
                  <input
                    type="text"
                    dir="ltr"
                    value={previewFilenameOverride || previewCsv.filename}
                    onChange={(e) => setPreviewFilenameOverride(e.target.value)}
                    className="flex-1 text-xs font-mono px-3 py-2 rounded-md bg-background border border-border/60 focus:outline-none focus:ring-2 focus:ring-primary/40"
                    placeholder={previewCsv.filename}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setPreviewFilenameOverride("")}
                    disabled={!previewFilenameOverride}
                    title="استعادة الاسم الافتراضي"
                  >
                    الافتراضي
                  </Button>
                </div>
                <span className="block text-[11px] text-muted-foreground mt-1">
                  الافتراضي يعتمد على التجربة والمدة الزمنية. يُضاف الامتداد <code>.csv</code> تلقائيًا.
                </span>
              </label>

              <div className="mb-2 text-xs text-muted-foreground">الأعمدة:</div>
              <div className="flex flex-wrap gap-1 mb-4">
                {previewCsv.columns.map((c) => (
                  <span
                    key={c}
                    dir="ltr"
                    className="text-[11px] px-2 py-0.5 rounded bg-muted border border-border/40 font-mono"
                  >
                    {c}
                  </span>
                ))}
              </div>
              {(() => {
                const prev = truncateCsvForPreview(
                  previewCsv.csv,
                  previewShowAll ? Number.MAX_SAFE_INTEGER : PREVIEW_ROW_LIMIT,
                );
                return (
                  <>
                    <div className="flex items-center justify-between text-[11px] text-muted-foreground mb-1">
                      <span>
                        عرض {prev.shownLines.toLocaleString("ar-EG")} من{" "}
                        {prev.totalLines.toLocaleString("ar-EG")} سطر
                        {prev.truncated ? " (مقطوع للأداء)" : ""}
                      </span>
                      {prev.totalLines > PREVIEW_ROW_LIMIT && (
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-6 text-[11px]"
                          onClick={() => setPreviewShowAll((v) => !v)}
                        >
                          {previewShowAll
                            ? `اقتصر على أول ${PREVIEW_ROW_LIMIT}`
                            : "عرض كل البيانات"}
                        </Button>
                      )}
                    </div>
                    <pre
                      dir="ltr"
                      className="text-xs bg-muted/40 border border-border/40 rounded-md p-3 overflow-auto max-h-[45vh] whitespace-pre font-mono leading-relaxed"
                    >
                      {prev.text}
                    </pre>
                  </>
                );
              })()}

            </div>

            <div className="flex items-center justify-end gap-2 p-4 border-t border-border/60">
              <Button variant="ghost" onClick={() => setPreviewCsv(null)}>
                إلغاء
              </Button>
              <Button
                disabled={downloadingCsv}
                onClick={async () => {
                  setDownloadingCsv(true);
                  try {
                    await new Promise((r) => setTimeout(r, 0));
                    const finalName = sanitizeFilename(
                      previewFilenameOverride || previewCsv.filename,
                      "csv",
                      previewCsv.filename,
                    );
                    downloadCsv(finalName, previewCsv.csv);
                    recordExport({ format: "csv", filename: finalName, experiment: exportExperiment, from: exportFrom, to: exportTo, variants: Array.from(exportVariants), events: Array.from(exportEvents), hiddenColumns: Array.from(exportHiddenColumns), segments: activeSegments, source: "export-dialog" });
                    toast.success("تم تنزيل ملف CSV", { description: finalName });
                    setPreviewFilenameOverride("");
                    setPreviewCsv(null);
                  } catch (err) {
                    console.error(err);
                    toast.error("فشل تنزيل ملف CSV", {
                      description: err instanceof Error ? err.message : "خطأ غير متوقع أثناء التنزيل",
                    });
                  } finally {
                    setDownloadingCsv(false);
                  }
                }}
              >
                {downloadingCsv ? (
                  <Loader2 className="h-4 w-4 me-1 animate-spin" />
                ) : (
                  <Download className="h-4 w-4 me-1" />
                )}
                {downloadingCsv ? "جارٍ التنزيل…" : "تنزيل الملف"}
              </Button>

            </div>

          </div>
        </div>
      )}

      {exportOpen && (() => {
        const expVariants = exportStats ? Object.keys(exportStats.conversion).sort() : [];
        const expAllEvents = new Set<string>();
        if (exportStats) {
          for (const v of Object.keys(exportStats.totals)) {
            for (const e of Object.keys(exportStats.totals[v])) expAllEvents.add(e);
          }
        }
        const expEventList = Array.from(expAllEvents).sort();
        const expPrimary = exportStats?.primaryEvent ?? "journey_start";
        const built = buildSummaryCsv(
          exportStats,
          exportExperiment,
          expPrimary,
          exportFromIso ?? "",
          exportToIso ?? "",
          {
            variants: expVariants.filter((v) => exportVariants.has(v)),
            events: expEventList.filter((e) => exportEvents.has(e)),
            hiddenColumns: Array.from(exportHiddenColumns),
            segments: activeSegments,
          },

        );
        const toggle = (set: Set<string>, key: string, updater: (s: Set<string>) => void) => {
          const next = new Set(set);
          if (next.has(key)) next.delete(key); else next.add(key);
          updater(next);
        };
        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
            onClick={() => setExportOpen(false)}
          >
            <div
              dir="rtl"
              className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl border border-border/60 bg-card shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-4 border-b border-border/60">
                <div>
                  <h3 className="font-bold text-lg">تصدير CSV مع فلاتر متقدّمة</h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    اختر التجربة، النطاق الزمني، والمتغيّرات/الأحداث المطلوبة قبل التنزيل.
                  </p>
                </div>
                <button onClick={() => setExportOpen(false)} className="p-2 rounded-md hover:bg-muted" aria-label="إغلاق">
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-4 overflow-auto flex-1 space-y-4">
                {/* Presets bar */}
                <div className="rounded-lg border border-border/60 bg-muted/30 p-3 space-y-2">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="text-xs font-semibold text-muted-foreground">Presets — إعدادات محفوظة</div>
                    <div className="text-[10px] text-muted-foreground">تُحفظ محليًا في هذا المتصفح</div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <div className="flex items-center gap-2">
                      <select
                        value={selectedPreset}
                        onChange={(e) => applyPreset(e.target.value)}
                        dir="ltr"
                        className="h-9 flex-1 rounded-md border bg-background px-2 text-sm"
                      >
                        <option value="">— اختر Preset محفوظ —</option>
                        {presets.map((p) => (
                          <option key={p.name} value={p.name}>{p.name}</option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => deletePreset(selectedPreset)}
                        disabled={!selectedPreset}
                        className="h-9 px-3 rounded-md border border-destructive/40 text-destructive text-xs hover:bg-destructive/10 disabled:opacity-40"
                      >
                        حذف
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={presetNameInput}
                        onChange={(e) => setPresetNameInput(e.target.value)}
                        placeholder="اسم Preset جديد (أو موجود للاستبدال)"
                        className="h-9 flex-1 rounded-md border bg-background px-2 text-sm"
                      />
                      <button
                        type="button"
                        onClick={saveCurrentPreset}
                        disabled={!presetNameInput.trim()}
                        className="h-9 px-3 rounded-md bg-primary text-primary-foreground text-xs hover:opacity-90 disabled:opacity-40"
                      >
                        حفظ الإعدادات الحالية
                      </button>
                    </div>
                  </div>
                </div>


                {/* Row 1: experiment + dates */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-muted-foreground">التجربة</label>
                    <select
                      value={exportExperiment}
                      onChange={(e) => { setExportExperiment(e.target.value); setExportVariants(new Set()); setExportEvents(new Set()); }}
                      dir="ltr"
                      className="h-9 rounded-md border bg-background px-2 text-sm"
                    >
                      {(experiments.length > 0 ? experiments : [{ key: exportExperiment || "first_impression_v1", name: exportExperiment, primary_event: null } as Experiment]).map((exp) => (
                        <option key={exp.key} value={exp.key}>{exp.name || exp.key}</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-muted-foreground">من (دقة بالثانية)</label>
                    <input
                      type="datetime-local"
                      step={1}
                      value={exportFrom}
                      onChange={(e) => setExportFrom(e.target.value)}
                      className="h-9 rounded-md border bg-background px-2 text-sm"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-muted-foreground">إلى (دقة بالثانية)</label>
                    <input
                      type="datetime-local"
                      step={1}
                      value={exportTo}
                      onChange={(e) => setExportTo(e.target.value)}
                      className="h-9 rounded-md border bg-background px-2 text-sm"
                    />
                  </div>
                </div>

                {/* Quick range presets */}
                <div className="flex flex-wrap gap-2 text-xs">
                  {[
                    { label: "آخر ساعة", ms: 60 * 60 * 1000 },
                    { label: "٢٤ ساعة", ms: 24 * 60 * 60 * 1000 },
                    { label: "٧ أيام", ms: 7 * 24 * 60 * 60 * 1000 },
                    { label: "٣٠ يوم", ms: 30 * 24 * 60 * 60 * 1000 },
                  ].map((p) => (
                    <button
                      key={p.label}
                      onClick={() => {
                        const now = new Date();
                        const from = new Date(now.getTime() - p.ms);
                        const fmt = (d: Date) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 19);
                        setExportFrom(fmt(from));
                        setExportTo(fmt(now));
                      }}
                      className="px-2 py-1 rounded-md border border-border/60 hover:bg-muted"
                    >
                      {p.label}
                    </button>
                  ))}
                  <button
                    onClick={() => { setExportFrom(""); setExportTo(""); }}
                    className="px-2 py-1 rounded-md border border-border/60 hover:bg-muted text-muted-foreground"
                  >
                    مسح
                  </button>
                </div>

                {/* Row 2: variants + events */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs text-muted-foreground">المتغيّرات ({exportVariants.size}/{expVariants.length})</label>
                      <div className="flex gap-2 text-[11px]">
                        <button className="underline" onClick={() => setExportVariants(new Set(expVariants))}>الكل</button>
                        <button className="underline" onClick={() => setExportVariants(new Set())}>لا شيء</button>
                      </div>
                    </div>
                    <div className="max-h-40 overflow-auto rounded-md border border-border/60 bg-muted/20 p-2 space-y-1">
                      {expVariants.length === 0 && (
                        <p className="text-xs text-muted-foreground">لا توجد بيانات لهذه التجربة.</p>
                      )}
                      {expVariants.map((v) => (
                        <label key={v} className="flex items-center gap-2 text-sm cursor-pointer">
                          <input
                            type="checkbox"
                            checked={exportVariants.has(v)}
                            onChange={() => toggle(exportVariants, v, setExportVariants)}
                          />
                          <span dir="ltr" className="font-mono">{v}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs text-muted-foreground">الأحداث ({exportEvents.size}/{expEventList.length})</label>
                      <div className="flex gap-2 text-[11px]">
                        <button className="underline" onClick={() => setExportEvents(new Set(expEventList))}>الكل</button>
                        <button className="underline" onClick={() => setExportEvents(new Set())}>لا شيء</button>
                        <button className="underline" onClick={() => setExportEvents(new Set([expPrimary]))}>الأساسي فقط</button>
                      </div>
                    </div>
                    <div className="max-h-40 overflow-auto rounded-md border border-border/60 bg-muted/20 p-2 space-y-1">
                      {expEventList.length === 0 && (
                        <p className="text-xs text-muted-foreground">لا توجد أحداث مسجّلة.</p>
                      )}
                      {expEventList.map((e) => (
                        <label key={e} className="flex items-center gap-2 text-sm cursor-pointer">
                          <input
                            type="checkbox"
                            checked={exportEvents.has(e)}
                            onChange={() => toggle(exportEvents, e, setExportEvents)}
                          />
                          <span dir="ltr" className="font-mono">{e}</span>
                          {e === expPrimary && <span className="text-[10px] px-1 rounded bg-primary/20 text-primary">أساسي</span>}
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Filename override */}
                <div>
                  <label className="block text-xs text-muted-foreground mb-1">
                    اسم الملف عند التنزيل (يُطبَّق على CSV وXLSX):
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      dir="ltr"
                      value={exportFilenameOverride || (built?.filename ?? "")}
                      onChange={(e) => setExportFilenameOverride(e.target.value)}
                      className="flex-1 text-xs font-mono px-3 py-2 rounded-md bg-background border border-border/60 focus:outline-none focus:ring-2 focus:ring-primary/40"
                      placeholder={built?.filename ?? "bayyinah-ab-summary_..."}
                      disabled={!built}
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setExportFilenameOverride("")}
                      disabled={!exportFilenameOverride}
                      title="استعادة الاسم الافتراضي"
                    >
                      الافتراضي
                    </Button>
                  </div>
                  {(() => {
                    const v = validateFilenameInput(exportFilenameOverride);
                    const cls =
                      v.level === "error"
                        ? "text-destructive"
                        : v.level === "warn"
                        ? "text-amber-500"
                        : v.level === "ok"
                        ? "text-emerald-500"
                        : "text-muted-foreground";
                    return (
                      <div className="mt-1 space-y-0.5">
                        <span className={`block text-[11px] ${cls}`} role={v.level === "error" ? "alert" : undefined}>
                          {v.message}
                        </span>
                        {v.preview && v.level === "warn" && (
                          <span className="block text-[11px] text-muted-foreground font-mono" dir="ltr">
                            المعاينة: {v.preview}
                          </span>
                        )}
                        <span className="block text-[11px] text-muted-foreground">
                          الافتراضي يعتمد على التجربة والمدة الزمنية. يُضاف الامتداد المناسب تلقائيًا (<code>.csv</code> أو <code>.xlsx</code>).
                        </span>
                      </div>
                    );
                  })()}
                </div>

                {/* Filename templates */}
                <div className="rounded-lg border border-border/60 bg-muted/10 p-3 space-y-2">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="text-xs font-semibold text-muted-foreground">
                      قوالب اسم الملف — إعدادات مسبقة
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        className="h-7 text-[11px]"
                        disabled={
                          !exportFilenameOverride.trim() ||
                          validateFilenameInput(exportFilenameOverride).level === "error"
                        }
                        onClick={async () => {
                          const tpl = exportFilenameOverride.trim();
                          if (!tpl) return;
                          const defaultName = tpl
                            .replace(/\{[^}]+\}/g, "")
                            .slice(0, 32) || `قالب ${filenameTemplates.length + 1}`;
                          const name = window.prompt("اسم القالب:", defaultName);
                          if (!name) return;
                          const trimmed = name.trim().slice(0, 60);
                          if (!trimmed) return;
                          // Optimistic local update
                          const optimistic: FilenameTemplate = {
                            name: trimmed,
                            template: tpl,
                            createdAt: new Date().toISOString(),
                          };
                          setFilenameTemplates((prev) => {
                            const next = [
                              optimistic,
                              ...prev.filter((t) => t.name !== trimmed),
                            ].slice(0, FILENAME_TEMPLATE_LIMIT);
                            saveFilenameTemplatesToStorage(next);
                            return next;
                          });
                          if (authed) {
                            try {
                              setTemplatesSyncStatus("syncing");
                              await upsertFilenameTemplate({ data: { name: trimmed, template: tpl } });
                              setTemplatesSyncStatus("synced");
                              toast.success("تم حفظ القالب في حسابك", { description: trimmed });
                            } catch (e) {
                              setTemplatesSyncStatus("local");
                              toast.error("تعذّر المزامنة — حُفظ محليًا فقط", {
                                description: e instanceof Error ? e.message : trimmed,
                              });
                            }
                          } else {
                            toast.success("تم حفظ القالب محليًا", { description: trimmed });
                          }
                        }}
                        title="حفظ الاسم الحالي كقالب قابل لإعادة الاستخدام"
                      >
                        حفظ الحالي كقالب
                      </Button>
                      {filenameTemplates.length > 0 && (
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          className="h-7 text-[11px] text-muted-foreground"
                          onClick={async () => {
                            if (!window.confirm("حذف جميع القوالب المحفوظة؟")) return;
                            setFilenameTemplates([]);
                            saveFilenameTemplatesToStorage([]);
                            if (authed) {
                              try {
                                setTemplatesSyncStatus("syncing");
                                await clearFilenameTemplates();
                                setTemplatesSyncStatus("synced");
                                toast.success("تم مسح كل القوالب من حسابك");
                              } catch (e) {
                                setTemplatesSyncStatus("local");
                                toast.error("تعذّر المسح من الحساب", {
                                  description: e instanceof Error ? e.message : undefined,
                                });
                              }
                            } else {
                              toast.success("تم مسح كل القوالب محليًا");
                            }
                          }}
                        >
                          مسح الكل
                        </Button>
                      )}
                      <Button

                        type="button"
                        size="sm"
                        variant="outline"
                        className="h-7 text-[11px]"
                        disabled={filenameTemplates.length === 0}
                        onClick={() => {
                          try {
                            const payload = {
                              app: "bayyinah",
                              kind: "filename-templates",
                              version: 1,
                              exportedAt: new Date().toISOString(),
                              items: filenameTemplates.map((t) => ({
                                name: t.name,
                                template: t.template,
                                createdAt: t.createdAt,
                              })),
                            };
                            const blob = new Blob([JSON.stringify(payload, null, 2)], {
                              type: "application/json",
                            });
                            const url = URL.createObjectURL(blob);
                            const a = document.createElement("a");
                            a.href = url;
                            a.download = `bayyinah-filename-templates-${fmtStampCompact()}.json`;
                            document.body.appendChild(a);
                            a.click();
                            a.remove();
                            URL.revokeObjectURL(url);
                            toast.success("تم تصدير القوالب", {
                              description: `${filenameTemplates.length} قالب`,
                            });
                          } catch (e) {
                            toast.error("تعذّر التصدير", {
                              description: e instanceof Error ? e.message : undefined,
                            });
                          }
                        }}
                        title="تصدير كل القوالب كملف JSON"
                      >
                        تصدير القوالب
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        className="h-7 text-[11px]"
                        onClick={() => {
                          const input = document.createElement("input");
                          input.type = "file";
                          input.accept = "application/json,.json";
                          input.onchange = async () => {
                            const file = input.files?.[0];
                            if (!file) return;
                            try {
                              const text = await file.text();
                              const parsed = JSON.parse(text);
                              const rawItems: unknown = Array.isArray(parsed)
                                ? parsed
                                : parsed?.items;
                              if (!Array.isArray(rawItems)) {
                                throw new Error("صيغة الملف غير صحيحة");
                              }
                              const cleaned: FilenameTemplate[] = [];
                              const seen = new Set<string>();
                              for (const it of rawItems) {
                                if (!it || typeof it !== "object") continue;
                                const name = String((it as { name?: unknown }).name ?? "")
                                  .trim()
                                  .slice(0, 60);
                                const template = String(
                                  (it as { template?: unknown }).template ?? "",
                                )
                                  .trim()
                                  .slice(0, 200);
                                if (!name || !template || seen.has(name)) continue;
                                seen.add(name);
                                const createdAtRaw = (it as { createdAt?: unknown }).createdAt;
                                cleaned.push({
                                  name,
                                  template,
                                  createdAt:
                                    typeof createdAtRaw === "string"
                                      ? createdAtRaw
                                      : new Date().toISOString(),
                                });
                              }
                              if (cleaned.length === 0) {
                                toast.error("لا توجد قوالب صالحة في الملف");
                                return;
                              }
                              const mode = window.confirm(
                                `تم العثور على ${cleaned.length} قالب. اضغط «موافق» لدمجها مع القوالب الحالية، أو «إلغاء» للاستبدال الكامل.`,
                              )
                                ? "merge"
                                : "replace";
                              let merged: FilenameTemplate[];
                              if (mode === "merge") {
                                const map = new Map<string, FilenameTemplate>();
                                for (const t of filenameTemplates) map.set(t.name, t);
                                for (const t of cleaned) map.set(t.name, t);
                                merged = Array.from(map.values()).slice(
                                  0,
                                  FILENAME_TEMPLATE_LIMIT,
                                );
                              } else {
                                merged = cleaned.slice(0, FILENAME_TEMPLATE_LIMIT);
                              }
                              setFilenameTemplates(merged);
                              saveFilenameTemplatesToStorage(merged);
                              if (authed) {
                                try {
                                  setTemplatesSyncStatus("syncing");
                                  if (mode === "replace") {
                                    await clearFilenameTemplates();
                                  }
                                  await importFilenameTemplates({
                                    data: {
                                      items: merged.map((t) => ({
                                        name: t.name,
                                        template: t.template,
                                      })),
                                    },
                                  });
                                  setTemplatesSyncStatus("synced");
                                  toast.success("تم استيراد القوالب ومزامنتها", {
                                    description: `${merged.length} قالب`,
                                  });
                                } catch (e) {
                                  setTemplatesSyncStatus("local");
                                  toast.error("تعذّر المزامنة — حُفظت محليًا فقط", {
                                    description: e instanceof Error ? e.message : undefined,
                                  });
                                }
                              } else {
                                toast.success("تم استيراد القوالب محليًا", {
                                  description: `${merged.length} قالب`,
                                });
                              }
                            } catch (e) {
                              toast.error("فشل قراءة الملف", {
                                description: e instanceof Error ? e.message : undefined,
                              });
                            }
                          };
                          input.click();
                        }}
                        title="استيراد قوالب من ملف JSON سبق تصديره"
                      >
                        استيراد القوالب
                      </Button>


                    </div>
                  </div>

                  <details className="rounded-md border border-border/50 bg-background/40 open:bg-background/60">
                    <summary className="cursor-pointer select-none px-2.5 py-1.5 text-[11px] font-medium text-foreground/90 hover:text-primary transition-colors">
                      دليل الرموز المدعومة داخل القالب (اضغط للعرض)
                    </summary>
                    <div className="px-2.5 pb-2.5 pt-1">
                      <p className="text-[10.5px] text-muted-foreground mb-2 leading-relaxed">
                        كل رمز يُستبدل تلقائيًا عند التصدير بحسب التجربة والفلاتر الحالية. الأمثلة أدناه مبنية على إعداداتك الحالية:
                      </p>
                      <div className="overflow-x-auto">
                        <table className="w-full text-[11px] border-collapse">
                          <thead>
                            <tr className="text-muted-foreground text-right">
                              <th className="py-1 pr-2 font-medium">الرمز</th>
                              <th className="py-1 pr-2 font-medium">الوصف</th>
                              <th className="py-1 pr-2 font-medium">مثال ناتج</th>
                            </tr>
                          </thead>
                          <tbody className="align-top">
                            {(() => {
                              const ctx = {
                                experiment: exportExperiment,
                                from: exportFrom,
                                to: exportTo,
                                variants: expVariants.filter((v) => exportVariants.has(v)),
                                events: expEventList.filter((e) => exportEvents.has(e)),
                              };
                              const rows: Array<{ token: string; desc: string }> = [
                                { token: "{experiment}", desc: "اسم التجربة الحالية (مبسّط للأحرف الإنجليزية)" },
                                { token: "{from}", desc: "تاريخ البداية بصيغة YYYYMMDD أو start عند عدم التحديد" },
                                { token: "{to}", desc: "تاريخ النهاية بصيغة YYYYMMDD أو now عند عدم التحديد" },
                                { token: "{range}", desc: "نطاق التاريخ المضغوط (البداية-النهاية)" },
                                { token: "{date}", desc: "تاريخ اليوم فقط (YYYYMMDD)" },
                                { token: "{stamp}", desc: "طابع زمني كامل بالتاريخ والوقت" },
                                { token: "{variants}", desc: "المتغيّرات المختارة بالفلاتر، أو all عند اختيار الكل" },
                                { token: "{events}", desc: "الأحداث المختارة بالفلاتر، أو all عند اختيار الكل" },
                              ];
                              return rows.map((r) => {
                                const example = expandFilenameTemplate(r.token, ctx);
                                return (
                                  <tr key={r.token} className="border-t border-border/40">
                                    <td className="py-1 pr-2">
                                      <code className="text-primary/90 whitespace-nowrap">{r.token}</code>
                                    </td>
                                    <td className="py-1 pr-2 text-muted-foreground leading-snug">{r.desc}</td>
                                    <td className="py-1 pr-2">
                                      <code className="text-foreground/90 break-all">{example}</code>
                                    </td>
                                  </tr>
                                );
                              });
                            })()}
                          </tbody>
                        </table>
                      </div>
                      <p className="text-[10.5px] text-muted-foreground mt-2 leading-relaxed">
                        مثال قالب: <code>{"bayyinah_{experiment}_{range}_{stamp}"}</code> — يمكنك دمج أي عدد من الرموز مع نص ثابت.
                      </p>
                    </div>
                  </details>


                  {filenameTemplates.length === 0 ? (
                    <p className="text-[11px] text-muted-foreground italic">
                      لا توجد قوالب محفوظة بعد. اكتب اسمًا في الحقل أعلاه ثم اضغط «حفظ الحالي كقالب».
                    </p>
                  ) : (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 flex-wrap rounded-md border border-dashed border-border/60 bg-background/40 px-2 py-1.5">
                        <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                          <label className="inline-flex items-center gap-1 cursor-pointer">
                            <input
                              type="checkbox"
                              className="h-3 w-3 accent-primary"
                              checked={
                                filenameTemplates.length > 0 &&
                                multiBatchSelected.size === filenameTemplates.length
                              }
                              ref={(el) => {
                                if (el)
                                  el.indeterminate =
                                    multiBatchSelected.size > 0 &&
                                    multiBatchSelected.size < filenameTemplates.length;
                              }}
                              onChange={(e) => {
                                if (e.target.checked)
                                  setMultiBatchSelected(new Set(filenameTemplates.map((t) => t.name)));
                                else setMultiBatchSelected(new Set());
                              }}
                            />
                            <span>تحديد الكل</span>
                          </label>
                          <span className="text-foreground/70">
                            المحدد: <b>{multiBatchSelected.size}</b> / {filenameTemplates.length}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={multiBatchSelected.size === 0}
                            className="text-[10.5px] px-2 py-0.5 rounded border border-primary/40 text-primary hover:bg-primary/10 disabled:opacity-40 disabled:cursor-not-allowed"
                            onClick={() => {
                              const selectedTpls = filenameTemplates.filter((t) =>
                                multiBatchSelected.has(t.name),
                              );
                              if (selectedTpls.length === 0) return;
                              const selectedVariants = expVariants.filter((v) =>
                                exportVariants.has(v),
                              );
                              const selectedEvents = expEventList.filter((e) =>
                                exportEvents.has(e),
                              );
                              const mode: "variants" | "events" =
                                selectedVariants.length >= 2
                                  ? "variants"
                                  : selectedEvents.length >= 2
                                    ? "events"
                                    : selectedVariants.length >= 1
                                      ? "variants"
                                      : "events";
                              const keys = mode === "variants" ? selectedVariants : selectedEvents;
                              const effectiveKeys = keys.length > 0 ? keys : ["(all)"];
                              const esc = (s: string) => {
                                const v = String(s ?? "");
                                return /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
                              };
                              const header = [
                                "template_name",
                                "template",
                                "dimension",
                                "key",
                                "filename",
                                "status",
                                "message",
                              ];
                              const lines: string[] = [header.join(",")];
                              const summary = { ok: 0, warn: 0, error: 0 };
                              for (const tpl of selectedTpls) {
                                for (const key of effectiveKeys) {
                                  const fname = expandFilenameTemplate(tpl.template, {
                                    experiment: exportExperiment,
                                    from: exportFrom,
                                    to: exportTo,
                                    variants:
                                      mode === "variants" && key !== "(all)"
                                        ? [key]
                                        : selectedVariants,
                                    events:
                                      mode === "events" && key !== "(all)"
                                        ? [key]
                                        : selectedEvents,
                                  });
                                  const v = validateFilenameInput(fname);
                                  const level: "ok" | "warn" | "error" =
                                    v.level === "error"
                                      ? "error"
                                      : v.level === "warn"
                                        ? "warn"
                                        : "ok";
                                  summary[level] += 1;
                                  lines.push(
                                    [
                                      esc(tpl.name),
                                      esc(tpl.template),
                                      mode,
                                      esc(key),
                                      esc(`${fname}.csv`),
                                      level,
                                      esc(v.message ?? ""),
                                    ].join(","),
                                  );
                                }
                              }
                              const csv = "\uFEFF" + lines.join("\n");
                              const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
                              const url = URL.createObjectURL(blob);
                              const a = document.createElement("a");
                              const stamp = fmtStampCompact();
                              a.href = url;
                              a.download = `bayyinah_templates-batch_${selectedTpls.length}tpls_${stamp}.csv`;
                              document.body.appendChild(a);
                              a.click();
                              document.body.removeChild(a);
                              URL.revokeObjectURL(url);
                              toast.success(
                                `تم تصدير ${selectedTpls.length} قالب × ${effectiveKeys.length}`,
                                {
                                  description: `✓ ${summary.ok} · ⚠ ${summary.warn} · ✕ ${summary.error}`,
                                },
                              );
                            }}
                            title="تصدير أسماء الملفات لكل القوالب المحددة كملف CSV واحد"
                          >
                            تصدير CSV دفعة
                          </button>
                          <button
                            type="button"
                            disabled={multiBatchSelected.size === 0}
                            className="text-[10.5px] px-2 py-0.5 rounded border border-border/70 text-foreground/80 hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed"
                            onClick={() => setMultiBatchSelected(new Set())}
                          >
                            مسح التحديد
                          </button>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1.5">

                      {filenameTemplates.map((tpl) => {
                        const preview = expandFilenameTemplate(tpl.template, {
                          experiment: exportExperiment,
                          from: exportFrom,
                          to: exportTo,
                          variants: expVariants.filter((v) => exportVariants.has(v)),
                          events: expEventList.filter((e) => exportEvents.has(e)),
                        });
                        return (
                          <span
                            key={tpl.name}
                            className="inline-flex items-center gap-1 rounded-md border border-border/60 bg-background/60 pl-1 pr-2 py-0.5"
                          >
                            <input
                              type="checkbox"
                              className="h-3 w-3 accent-primary cursor-pointer"
                              checked={multiBatchSelected.has(tpl.name)}
                              onChange={(e) => {
                                setMultiBatchSelected((prev) => {
                                  const next = new Set(prev);
                                  if (e.target.checked) next.add(tpl.name);
                                  else next.delete(tpl.name);
                                  return next;
                                });
                              }}
                              title={`اختر «${tpl.name}» للتصدير الدفعي`}
                              aria-label={`تحديد ${tpl.name} للتصدير الدفعي`}
                            />
                            <button
                              type="button"
                              className="text-[11px] font-medium text-foreground hover:text-primary transition-colors px-1.5 py-0.5 rounded"
                              onClick={() => {
                                setExportFilenameOverride(preview);
                                toast.success("تم تطبيق القالب", { description: tpl.name });
                              }}
                              title={`القالب: ${tpl.template}\nالمعاينة: ${preview}`}
                            >
                              {tpl.name}
                            </button>
                            <button
                              type="button"
                              className="text-[10.5px] px-1.5 py-0.5 rounded border border-primary/30 text-primary hover:bg-primary/10 transition-colors"
                              onClick={() => {
                                setExportFilenameOverride(preview);
                                const v = validateFilenameInput(preview);
                                const level = v.level === "error" ? "error" : v.level === "warn" ? "warn" : "ok";
                                recordTried({
                                  name: tpl.name,
                                  template: tpl.template,
                                  preview,
                                  level,
                                  message: v.message,
                                });

                                if (level === "error") {
                                  toast.error("القالب مطبَّق — لكن الاسم غير صالح", {
                                    description: v.message,
                                  });
                                } else if (level === "warn") {
                                  toast.warning("القالب مطبَّق مع تنبيه", {
                                    description: v.message ?? preview,
                                  });
                                } else {
                                  toast.success("القالب مطبَّق وجاهز للتصدير", {
                                    description: preview,
                                  });
                                }
                              }}
                              title={`تطبيق «${tpl.name}» على اسم الملف الآن وإعادة التحقق`}
                            >
                              جرّب
                            </button>

                            <button
                              type="button"
                              className="text-[10.5px] px-1.5 py-0.5 rounded border border-border/70 text-foreground/80 hover:bg-muted transition-colors"
                              onClick={() => {
                                const selectedVariants = expVariants.filter((v) => exportVariants.has(v));
                                const selectedEvents = expEventList.filter((e) => exportEvents.has(e));
                                const mode: "variants" | "events" =
                                  selectedVariants.length >= 2
                                    ? "variants"
                                    : selectedEvents.length >= 2
                                      ? "events"
                                      : selectedVariants.length >= 1
                                        ? "variants"
                                        : "events";
                                const keys = mode === "variants" ? selectedVariants : selectedEvents;
                                if (keys.length === 0) {
                                  toast.error("لا توجد عناصر للتطبيق الدفعي", {
                                    description: "حدّد متغيرات أو أحداث لتوليد أسماء متعددة.",
                                  });
                                  return;
                                }
                                const rows = keys.map((key) => {
                                  const filename = expandFilenameTemplate(tpl.template, {
                                    experiment: exportExperiment,
                                    from: exportFrom,
                                    to: exportTo,
                                    variants: mode === "variants" ? [key] : selectedVariants,
                                    events: mode === "events" ? [key] : selectedEvents,
                                  });
                                  const v = validateFilenameInput(filename);
                                  const level: "ok" | "warn" | "error" =
                                    v.level === "error" ? "error" : v.level === "warn" ? "warn" : "ok";
                                  return { key, filename, level, message: v.message };
                                });
                                const summary = rows.reduce(
                                  (acc, r) => {
                                    acc[r.level] += 1;
                                    return acc;
                                  },
                                  { ok: 0, warn: 0, error: 0 },
                                );
                                setBatchTemplate({ name: tpl.name, template: tpl.template, mode, rows, summary });
                                if (summary.error > 0) {
                                  toast.error(`دفعة «${tpl.name}» — ${summary.error} اسم غير صالح`, {
                                    description: `نجاح ${summary.ok} · تنبيه ${summary.warn} · خطأ ${summary.error}`,
                                  });
                                } else if (summary.warn > 0) {
                                  toast.warning(`دفعة «${tpl.name}» — ${summary.warn} تنبيه`, {
                                    description: `نجاح ${summary.ok} · تنبيه ${summary.warn}`,
                                  });
                                } else {
                                  toast.success(`دفعة «${tpl.name}» جاهزة`, {
                                    description: `${summary.ok} اسم صالح`,
                                  });
                                }
                              }}
                              title={`توليد اسم لكل ${expVariants.filter((v) => exportVariants.has(v)).length >= 2 || expEventList.filter((e) => exportEvents.has(e)).length < 2 ? "متغير محدد" : "حدث محدد"} باستخدام «${tpl.name}»`}
                            >
                              دفعة
                            </button>

                            <button
                              type="button"
                              className="text-[10.5px] px-1.5 py-0.5 rounded border border-border/70 text-foreground/80 hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                              disabled={!authed}
                              title={authed ? `عرض سجل تغييرات القالب «${tpl.name}»` : "سجّل الدخول لعرض السجل"}
                              onClick={async () => {
                                setHistoryTemplate({ name: tpl.name, loading: true, entries: [] });
                                try {
                                  const entries = await listFilenameTemplateHistory({ data: { name: tpl.name } });
                                  setHistoryTemplate({ name: tpl.name, loading: false, entries });
                                  if (entries.length === 0) {
                                    toast.info(`لا يوجد سجل بعد لـ «${tpl.name}»`, {
                                      description: "يُسجَّل تلقائيًا عند كل تعديل للقالب.",
                                    });
                                  }
                                } catch (e) {
                                  setHistoryTemplate({
                                    name: tpl.name,
                                    loading: false,
                                    entries: [],
                                    error: e instanceof Error ? e.message : "فشل التحميل",
                                  });
                                  toast.error("تعذّر تحميل السجل", {
                                    description: e instanceof Error ? e.message : tpl.name,
                                  });
                                }
                              }}
                            >
                              سجل
                            </button>


                            <button
                              type="button"
                              aria-label={`حذف القالب ${tpl.name}`}
                              className="text-muted-foreground hover:text-destructive transition-colors"
                              onClick={async () => {
                                setFilenameTemplates((prev) => {
                                  const next = prev.filter((t) => t.name !== tpl.name);
                                  saveFilenameTemplatesToStorage(next);
                                  return next;
                                });
                                if (authed) {
                                  try {
                                    setTemplatesSyncStatus("syncing");
                                    await deleteFilenameTemplate({ data: { name: tpl.name } });
                                    setTemplatesSyncStatus("synced");
                                  } catch (e) {
                                    setTemplatesSyncStatus("local");
                                    toast.error("تعذّر الحذف من الحساب", {
                                      description: e instanceof Error ? e.message : tpl.name,
                                    });
                                  }
                                }
                              }}

                            >
                              <X className="h-3 w-3" />
                            </button>
                          </span>
                        );
                      })}
                    </div>
                    </div>
                  )}

                  {triedTemplate && (
                    <div
                      className={`mt-2 rounded-lg border p-3 text-[11.5px] space-y-1.5 ${
                        triedTemplate.level === "error"
                          ? "border-destructive/50 bg-destructive/10"
                          : triedTemplate.level === "warn"
                            ? "border-amber-500/50 bg-amber-500/10"
                            : "border-emerald-500/50 bg-emerald-500/10"
                      }`}
                      role="status"
                      aria-live="polite"
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="font-semibold text-foreground">
                          معاينة القالب: <span className="text-primary">«{triedTemplate.name}»</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold ${
                              triedTemplate.level === "error"
                                ? "bg-destructive text-destructive-foreground"
                                : triedTemplate.level === "warn"
                                  ? "bg-amber-500 text-white"
                                  : "bg-emerald-500 text-white"
                            }`}
                          >
                            {triedTemplate.level === "error"
                              ? "خطأ — التصدير معطَّل"
                              : triedTemplate.level === "warn"
                                ? "تنبيه — التصدير مسموح"
                                : "صالح — جاهز للتصدير"}
                          </span>
                          <button
                            type="button"
                            aria-label="إغلاق المعاينة"
                            className="text-muted-foreground hover:text-foreground transition-colors"
                            onClick={() => setTriedTemplate(null)}
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                      <div className="text-[10.5px] text-muted-foreground">
                        القالب: <code className="font-mono">{triedTemplate.template}</code>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 rounded border border-border/60 bg-background/70 px-2 py-1.5 font-mono text-[12px] break-all">
                          {triedTemplate.preview}.csv
                        </div>
                        <button
                          type="button"
                          className="text-[10.5px] px-2 py-1 rounded border border-border/70 text-foreground/80 hover:bg-muted transition-colors whitespace-nowrap"
                          title="نسخ اسم الملف الناتج"
                          onClick={async () => {
                            const filename = `${triedTemplate.preview}.csv`;
                            try {
                              await navigator.clipboard.writeText(filename);
                              toast.success("تم نسخ اسم الملف", { description: filename });
                            } catch (e) {
                              toast.error("تعذّر النسخ", {
                                description: e instanceof Error ? e.message : filename,
                              });
                            }
                          }}
                        >
                          نسخ الاسم
                        </button>
                      </div>

                      {triedTemplate.message && (
                        <div className="text-[10.5px] leading-relaxed">
                          {triedTemplate.message}
                        </div>
                      )}
                    </div>
                  )}

                  {triedHistory.length > 0 && (
                    <div className="mt-2 rounded-lg border border-border/60 bg-muted/10 p-3 space-y-2">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="text-[11.5px] font-semibold text-foreground">
                          آخر عمليات «جرّب»
                          <span className="text-muted-foreground font-normal">
                            {" "}({triedHistory.length}/{TRIED_HISTORY_MAX})
                          </span>
                        </div>
                        <button
                          type="button"
                          className="text-[10.5px] px-1.5 py-0.5 rounded border border-border/70 text-muted-foreground hover:text-destructive hover:border-destructive/50 transition-colors"
                          onClick={clearTriedHistory}
                          title="مسح السجل"
                        >
                          مسح
                        </button>
                      </div>
                      <div className="space-y-1 max-h-56 overflow-y-auto">
                        {triedHistory.map((h, idx) => (
                          <div
                            key={`${h.at}-${idx}`}
                            className="flex items-center gap-2 rounded border border-border/50 bg-background/60 px-2 py-1"
                          >
                            <span
                              className={`inline-flex items-center justify-center w-4 h-4 rounded-full text-[9px] font-bold text-white flex-shrink-0 ${
                                h.level === "error"
                                  ? "bg-destructive"
                                  : h.level === "warn"
                                    ? "bg-amber-500"
                                    : "bg-emerald-500"
                              }`}
                              title={h.level === "error" ? "خطأ" : h.level === "warn" ? "تنبيه" : "صالح"}
                            >
                              {h.level === "error" ? "✕" : h.level === "warn" ? "⚠" : "✓"}
                            </span>
                            <span className="text-[10px] text-muted-foreground font-medium truncate max-w-[110px]" title={h.name}>
                              {h.name}
                            </span>
                            <code className="font-mono text-[11px] truncate flex-1" title={`${h.preview}.csv`}>
                              {h.preview}.csv
                            </code>
                            <span className="text-[9.5px] text-muted-foreground/80 flex-shrink-0 tabular-nums">
                              {new Date(h.at).toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" })}
                            </span>
                            <button
                              type="button"
                              className="text-[10px] px-1.5 py-0.5 rounded border border-primary/40 text-primary hover:bg-primary/10 flex-shrink-0"
                              onClick={() => {
                                setExportFilenameOverride(h.preview);
                                setTriedTemplate({
                                  name: h.name,
                                  template: h.template,
                                  preview: h.preview,
                                  level: h.level,
                                  message: h.message,
                                });
                                toast.success("تم استرجاع النتيجة", { description: `${h.preview}.csv` });
                              }}
                              title={`استرجاع «${h.preview}.csv» إلى المعاينة`}
                            >
                              استرجع
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}


                  {batchTemplate && (
                    <div className="mt-2 rounded-lg border border-primary/40 bg-primary/5 p-3 space-y-2">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="text-[11.5px] font-semibold text-foreground">
                          دفعة القالب: <span className="text-primary">«{batchTemplate.name}»</span>
                          <span className="text-muted-foreground font-normal">
                            {" "}— حسب {batchTemplate.mode === "variants" ? "المتغيرات" : "الأحداث"} ({batchTemplate.rows.length})
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => toggleBatchLevel("ok")}
                            title={batchLevelFilter.has("ok") ? "إخفاء الصفوف الصالحة" : "إظهار الصفوف الصالحة"}
                            className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold border transition-opacity ${
                              batchLevelFilter.has("ok")
                                ? "bg-emerald-500 text-white border-emerald-500"
                                : "bg-transparent text-emerald-600 border-emerald-500/50 opacity-60"
                            }`}
                          >
                            ✓ {batchTemplate.summary.ok}
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleBatchLevel("warn")}
                            title={batchLevelFilter.has("warn") ? "إخفاء التنبيهات" : "إظهار التنبيهات"}
                            className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold border transition-opacity ${
                              batchLevelFilter.has("warn")
                                ? "bg-amber-500 text-white border-amber-500"
                                : "bg-transparent text-amber-600 border-amber-500/50 opacity-60"
                            }`}
                          >
                            ⚠ {batchTemplate.summary.warn}
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleBatchLevel("error")}
                            title={batchLevelFilter.has("error") ? "إخفاء الأخطاء" : "إظهار الأخطاء"}
                            className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold border transition-opacity ${
                              batchLevelFilter.has("error")
                                ? "bg-destructive text-destructive-foreground border-destructive"
                                : "bg-transparent text-destructive border-destructive/50 opacity-60"
                            }`}
                          >
                            ✕ {batchTemplate.summary.error}
                          </button>
                          {batchLevelFilter.size < 3 && (
                            <button
                              type="button"
                              onClick={() => setBatchLevelFilter(new Set(["ok", "warn", "error"]))}
                              className="text-[10px] px-1.5 py-0.5 rounded border border-border/70 text-muted-foreground hover:text-foreground hover:bg-muted"
                              title="عرض كل الحالات"
                            >
                              الكل
                            </button>
                          )}

                          <button
                            type="button"
                            className="text-[10.5px] px-1.5 py-0.5 rounded border border-primary/40 text-primary hover:bg-primary/10 disabled:opacity-50 disabled:cursor-not-allowed"
                            disabled={batchTemplate.rows.every((r) => r.level === "error")}
                            onClick={() => {
                              const valid = batchTemplate.rows.filter((r) => r.level !== "error");
                              if (valid.length === 0) {
                                toast.warning("لا توجد أسماء صالحة في هذه الدفعة");
                                return;
                              }
                              // Record all valid rows into tried history (oldest first so newest ends up on top).
                              for (const r of [...valid].reverse()) {
                                recordTried({
                                  name: `${batchTemplate.name} · ${r.key}`,
                                  template: batchTemplate.template,
                                  preview: r.filename,
                                  level: r.level,
                                  message: r.message,
                                });
                              }
                              // Apply the first valid row as the active export filename.
                              const first = valid[0];
                              setExportFilenameOverride(first.filename);
                              toast.success(
                                `تم تحديد ${valid.length} اسمًا صالحًا`,
                                { description: `الاسم النشط: ${first.filename}.csv` },
                              );
                            }}
                            title="تسجيل كل الأسماء الصالحة (ok/warn) في السجل واعتماد أول اسم صالح للتصدير"
                          >
                            تحديد الكل (الصالحة)
                          </button>
                          <button
                            type="button"
                            className="text-[10.5px] px-1.5 py-0.5 rounded border border-border/70 text-foreground/80 hover:bg-muted disabled:opacity-50"
                            disabled={batchTemplate.rows.filter((r) => batchLevelFilter.has(r.level)).length === 0}
                            onClick={() => {
                              const selected = batchTemplate.rows.filter((r) => batchLevelFilter.has(r.level));
                              if (selected.length === 0) {
                                toast.error("لا توجد صفوف محددة للنسخ");
                                return;
                              }
                              const lines = selected
                                .map((r) => `${r.filename}.csv\t${r.level}${r.message ? "\t" + r.message : ""}`)
                                .join("\n");
                              navigator.clipboard.writeText(lines).then(
                                () => toast.success(`تم نسخ ${selected.length} من النتائج المحددة`),
                                () => toast.error("تعذّر النسخ"),
                              );
                            }}
                            title="نسخ النتائج المحددة حسب فلتر الحالة فقط"
                          >
                            نسخ المحدد
                          </button>

                          <button
                            type="button"
                            className="text-[10.5px] px-1.5 py-0.5 rounded border border-border/70 text-foreground/80 hover:bg-muted"
                            title="تنزيل تقرير الدفعة CSV"
                            onClick={() => {
                              const esc = (s: string) => {
                                const v = s ?? "";
                                return /[",\n\r]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
                              };
                              const header = ["key", "filename", "level", "message"].join(",");
                              const body = batchTemplate.rows
                                .map((r) => [r.key, `${r.filename}.csv`, r.level, r.message ?? ""].map(esc).join(","))
                                .join("\n");
                              const csv = "\uFEFF" + header + "\n" + body + "\n";
                              const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
                              const url = URL.createObjectURL(blob);
                              const a = document.createElement("a");
                              const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
                              const slug = batchTemplate.name.replace(/[^a-zA-Z0-9\u0600-\u06FF_-]+/g, "_").slice(0, 40);
                              a.href = url;
                              a.download = `batch-report_${slug}_${stamp}.csv`;
                              document.body.appendChild(a); a.click(); a.remove();
                              URL.revokeObjectURL(url);
                              toast.success("تم تنزيل تقرير الدفعة (CSV)");
                            }}
                          >
                            تقرير CSV
                          </button>
                          <button
                            type="button"
                            className="text-[10.5px] px-1.5 py-0.5 rounded border border-border/70 text-foreground/80 hover:bg-muted"
                            title="تنزيل تقرير الدفعة JSON"
                            onClick={() => {
                              const payload = {
                                name: batchTemplate.name,
                                template: batchTemplate.template,
                                mode: batchTemplate.mode,
                                summary: batchTemplate.summary,
                                generatedAt: new Date().toISOString(),
                                rows: batchTemplate.rows.map((r) => ({
                                  key: r.key,
                                  filename: `${r.filename}.csv`,
                                  level: r.level,
                                  message: r.message ?? null,
                                })),
                              };
                              const blob = new Blob([JSON.stringify(payload, null, 2)], {
                                type: "application/json;charset=utf-8",
                              });
                              const url = URL.createObjectURL(blob);
                              const a = document.createElement("a");
                              const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
                              const slug = batchTemplate.name.replace(/[^a-zA-Z0-9\u0600-\u06FF_-]+/g, "_").slice(0, 40);
                              a.href = url;
                              a.download = `batch-report_${slug}_${stamp}.json`;
                              document.body.appendChild(a); a.click(); a.remove();
                              URL.revokeObjectURL(url);
                              toast.success("تم تنزيل تقرير الدفعة (JSON)");
                            }}
                          >
                            تقرير JSON
                          </button>



                          <button
                            type="button"
                            aria-label="إغلاق الدفعة"
                            className="text-muted-foreground hover:text-foreground transition-colors"
                            onClick={() => setBatchTemplate(null)}
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                      <div className="text-[10.5px] text-muted-foreground flex items-center justify-between gap-2 flex-wrap">
                        <span>القالب: <code className="font-mono">{batchTemplate.template}</code></span>
                        {batchLevelFilter.size < 3 && (
                          <span className="text-primary">
                            معروض {batchTemplate.rows.filter((r) => batchLevelFilter.has(r.level)).length} / {batchTemplate.rows.length}
                          </span>
                        )}
                      </div>
                      <div className="max-h-56 overflow-y-auto rounded border border-border/60 bg-background/70 divide-y divide-border/40">
                        {batchTemplate.rows.filter((r) => batchLevelFilter.has(r.level)).length === 0 ? (
                          <div className="px-2 py-4 text-center text-[11px] text-muted-foreground">
                            لا توجد صفوف مطابقة للفلتر الحالي.
                          </div>
                        ) : batchTemplate.rows.filter((r) => batchLevelFilter.has(r.level)).map((r) => (

                          <div
                            key={r.key}
                            className="flex items-center justify-between gap-2 px-2 py-1.5 text-[11px] hover:bg-muted/40"
                          >
                            <div className="flex items-center gap-1.5 min-w-0 flex-1">
                              <span
                                className={`inline-flex items-center justify-center w-4 h-4 rounded text-[9px] font-bold flex-shrink-0 ${
                                  r.level === "error"
                                    ? "bg-destructive text-destructive-foreground"
                                    : r.level === "warn"
                                      ? "bg-amber-500 text-white"
                                      : "bg-emerald-500 text-white"
                                }`}
                                title={r.message ?? (r.level === "ok" ? "صالح" : r.level)}
                              >
                                {r.level === "error" ? "✕" : r.level === "warn" ? "⚠" : "✓"}
                              </span>
                              <span className="text-[10px] text-muted-foreground font-medium truncate max-w-[80px]">
                                {r.key}
                              </span>
                              <code className="font-mono text-[11px] truncate flex-1">
                                {r.filename}.csv
                              </code>
                            </div>
                            <button
                              type="button"
                              className="text-[10px] px-1.5 py-0.5 rounded border border-primary/40 text-primary hover:bg-primary/10 flex-shrink-0"
                              disabled={r.level === "error"}
                              onClick={() => {
                                setExportFilenameOverride(r.filename);
                                recordTried({
                                  name: `${batchTemplate.name} · ${r.key}`,
                                  template: batchTemplate.template,
                                  preview: r.filename,
                                  level: r.level,
                                  message: r.message,
                                });

                                toast.success("تم اختيار الاسم للتصدير", { description: r.filename });
                              }}
                              title={r.level === "error" ? "غير صالح — لا يمكن اختياره" : `استخدم «${r.filename}»`}
                            >
                              استخدم
                            </button>
                          </div>
                        ))}
                      </div>
                      {batchTemplate.summary.error > 0 && (
                        <p className="text-[10.5px] text-destructive leading-relaxed">
                          يوجد {batchTemplate.summary.error} اسم غير صالح — راجعها قبل الاختيار للتصدير.
                        </p>
                      )}
                    </div>
                  )}

                  {historyTemplate && (
                    <div className="mt-2 rounded-lg border border-border/70 bg-muted/20 p-3 space-y-2">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="text-[11.5px] font-semibold text-foreground">
                          سجل تغييرات القالب: <span className="text-primary">«{historyTemplate.name}»</span>
                          {historyTemplate.entries.length > 0 && (
                            <span className="text-muted-foreground font-normal">
                              {" "}({historyTemplate.entries.length} نسخة سابقة)
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          aria-label="إغلاق السجل"
                          className="text-muted-foreground hover:text-foreground transition-colors"
                          onClick={() => setHistoryTemplate(null)}
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      {historyTemplate.loading && (
                        <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                          <Loader2 className="h-3.5 w-3.5 animate-spin" /> جاري التحميل...
                        </div>
                      )}
                      {historyTemplate.error && (
                        <div className="text-[11px] text-destructive">{historyTemplate.error}</div>
                      )}
                      {!historyTemplate.loading && !historyTemplate.error && historyTemplate.entries.length === 0 && (
                        <div className="text-[11px] text-muted-foreground">
                          لا توجد نسخ سابقة بعد — يُسجَّل تلقائيًا عند كل تعديل للقالب.
                        </div>
                      )}
                      {historyTemplate.entries.length > 0 && (
                        <div className="max-h-64 overflow-auto rounded border border-border/60 bg-background/60 divide-y divide-border/60">
                          {historyTemplate.entries.map((h) => (
                            <div key={h.id} className="flex items-start justify-between gap-2 px-2 py-1.5 text-[11px]">
                              <div className="min-w-0 flex-1 space-y-0.5">
                                <div className="text-muted-foreground text-[10px]">
                                  {new Date(h.createdAt).toLocaleString("ar", { hour12: false })}
                                </div>
                                <code className="font-mono text-[11px] break-all block">{h.template}</code>
                              </div>
                              <button
                                type="button"
                                className="text-[10.5px] px-1.5 py-0.5 rounded border border-primary/60 text-primary hover:bg-primary/10 transition-colors whitespace-nowrap"
                                title="إعادة القالب إلى هذه النسخة"
                                onClick={async () => {
                                  if (!window.confirm(`استرجاع القالب «${historyTemplate.name}» إلى:\n\n${h.template}`)) return;
                                  try {
                                    setTemplatesSyncStatus("syncing");
                                    const reverted = await revertFilenameTemplate({
                                      data: { name: historyTemplate.name, historyId: h.id },
                                    });
                                    setTemplatesSyncStatus("synced");
                                    setFilenameTemplates((prev) => {
                                      const next = prev.map((t) =>
                                        t.name === reverted.name ? { ...t, template: reverted.template } : t,
                                      );
                                      saveFilenameTemplatesToStorage(next);
                                      return next;
                                    });
                                    // Refresh history list.
                                    try {
                                      const entries = await listFilenameTemplateHistory({
                                        data: { name: historyTemplate.name },
                                      });
                                      setHistoryTemplate({ name: historyTemplate.name, loading: false, entries });
                                    } catch {
                                      /* ignore refresh error */
                                    }
                                    toast.success("تم استرجاع القالب", {
                                      description: `«${reverted.name}» ← ${reverted.template}`,
                                    });
                                  } catch (e) {
                                    setTemplatesSyncStatus("local");
                                    toast.error("تعذّر الاسترجاع", {
                                      description: e instanceof Error ? e.message : historyTemplate.name,
                                    });
                                  }
                                }}
                              >
                                استرجع
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>




                {/* Column visibility control */}
                {built && (
                  <div className="rounded-lg border border-border/60 bg-muted/20 p-3 space-y-2">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="text-xs font-semibold text-muted-foreground">
                        الأعمدة — تحكّم دقيق
                      </div>
                      <div className="text-[11px] text-muted-foreground">
                        متوقع: <b>{built.rowCount}</b> صف × <b>{built.columns.length}</b> عمود
                        {" "}(من أصل <b>{built.allColumns.length}</b> عمود متاح)
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setExportHiddenColumns(new Set())}
                        className="h-7 px-2 rounded-md border text-[11px] hover:bg-muted"
                      >
                        إظهار الكل
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const evs = built.allColumns.filter((c) => c.startsWith("event_"));
                          setExportHiddenColumns(new Set(evs));
                        }}
                        className="h-7 px-2 rounded-md border text-[11px] hover:bg-muted"
                      >
                        إخفاء أعمدة الأحداث
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const keep = new Set(["variant", "visitors", "conversion_rate"]);
                          setExportHiddenColumns(new Set(built.allColumns.filter((c) => !keep.has(c))));
                        }}
                        className="h-7 px-2 rounded-md border text-[11px] hover:bg-muted"
                      >
                        الأساسية فقط
                      </button>
                      <button
                        type="button"
                        onClick={() => setExportHiddenColumns(new Set(built.allColumns))}
                        className="h-7 px-2 rounded-md border text-[11px] hover:bg-muted disabled:opacity-40"
                        disabled={built.allColumns.length === 0}
                      >
                        إخفاء الكل
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {built.allColumns.map((c) => {
                        const isHidden = exportHiddenColumns.has(c);
                        const isLocked = c === "variant" && !isHidden && built.columns.length === 1;
                        return (
                          <button
                            key={c}
                            type="button"
                            onClick={() => {
                              const next = new Set(exportHiddenColumns);
                              if (next.has(c)) next.delete(c); else next.add(c);
                              setExportHiddenColumns(next);
                            }}
                            disabled={isLocked}
                            dir="ltr"
                            className={
                              "text-[11px] px-2 py-0.5 rounded font-mono border transition " +
                              (isHidden
                                ? "bg-background border-dashed border-border/60 text-muted-foreground line-through hover:bg-muted"
                                : "bg-primary/10 border-primary/40 text-foreground hover:bg-primary/20")
                            }
                            title={isHidden ? "أضف العمود" : "احذف العمود"}
                          >
                            {isHidden ? "+ " : "× "}{c}
                          </button>
                        );
                      })}
                    </div>
                    {built.columns.length === 0 && (
                      <div className="text-[11px] text-destructive">
                        لا يوجد أي عمود مرئي — أضف عمودًا واحدًا على الأقل قبل التصدير.
                      </div>
                    )}
                  </div>
                )}

                {/* Preview */}

                <div>
                  <div className="text-xs text-muted-foreground mb-2">
                    {exportLoading ? "جاري تحميل البيانات..." : built ? (
                      <>
                        <code dir="ltr">
                          {sanitizeFilename(exportFilenameOverride || built.filename, "csv", built.filename)}
                        </code>{" "}
                        · {built.rowCount} صف · {built.columns.length} عمود
                      </>
                    ) : "لا توجد بيانات للمعاينة."}
                  </div>
                  {built && (
                    <>
                      <div className="flex flex-wrap gap-1 mb-2">
                        {built.columns.map((c) => (
                          <span key={c} dir="ltr" className="text-[11px] px-2 py-0.5 rounded bg-muted border border-border/40 font-mono">{c}</span>
                        ))}
                      </div>
                      {(() => {
                        const prev = truncateCsvForPreview(
                          built.csv,
                          exportShowAll ? Number.MAX_SAFE_INTEGER : PREVIEW_ROW_LIMIT,
                        );
                        return (
                          <>
                            <div className="flex items-center justify-between text-[11px] text-muted-foreground mb-1">
                              <span>
                                عرض {prev.shownLines.toLocaleString("ar-EG")} من{" "}
                                {prev.totalLines.toLocaleString("ar-EG")} سطر
                                {prev.truncated ? " (مقطوع للأداء)" : ""}
                              </span>
                              {prev.totalLines > PREVIEW_ROW_LIMIT && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="h-6 text-[11px]"
                                  onClick={() => setExportShowAll((v) => !v)}
                                >
                                  {exportShowAll
                                    ? `اقتصر على أول ${PREVIEW_ROW_LIMIT}`
                                    : "عرض كل البيانات"}
                                </Button>
                              )}
                            </div>
                            <pre dir="ltr" className="text-xs bg-muted/40 border border-border/40 rounded-md p-3 overflow-auto max-h-[30vh] whitespace-pre font-mono leading-relaxed">
                              {prev.text}
                            </pre>
                          </>
                        );
                      })()}

                    </>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 p-4 border-t border-border/60">
                <Button
                  variant="ghost"
                  onClick={() => setExportOpen(false)}
                  disabled={downloadingCsv || downloadingXlsx}
                >
                  إلغاء
                </Button>
                <Button
                  variant="outline"
                  disabled={!exportStats || exportVariants.size === 0 || downloadingXlsx || downloadingCsv || validateFilenameInput(exportFilenameOverride).level === "error"}
                  onClick={async () => {
                    setDownloadingXlsx(true);
                    try {
                      await new Promise((r) => setTimeout(r, 0));
                      const xlsx = buildSummaryXlsx(
                        exportStats,
                        exportExperiment,
                        expPrimary,
                        exportFromIso ?? "",
                        exportToIso ?? "",
                        {
                          variants: expVariants.filter((v) => exportVariants.has(v)),
                          events: expEventList.filter((e) => exportEvents.has(e)),
                          hiddenColumns: Array.from(exportHiddenColumns),
                          segments: activeSegments,
                        },

                      );
                      if (!xlsx) {
                        toast.error("لا توجد بيانات مطابقة للفلاتر لتوليد XLSX");
                        return;
                      }
                      const finalName = sanitizeFilename(
                        exportFilenameOverride || xlsx.filename,
                        "xlsx",
                        xlsx.filename,
                      );
                      downloadBlob(finalName, xlsx.blob);
                      recordExport({ format: "xlsx", filename: finalName, experiment: exportExperiment, from: exportFrom, to: exportTo, variants: Array.from(exportVariants), events: Array.from(exportEvents), hiddenColumns: Array.from(exportHiddenColumns), segments: activeSegments, source: "export-dialog" });
                      toast.success("تم تنزيل ملف XLSX", { description: finalName });
                      setExportFilenameOverride("");
                      setExportOpen(false);
                    } catch (err) {
                      console.error(err);
                      toast.error("فشل توليد ملف XLSX", {
                        description: err instanceof Error ? err.message : "خطأ غير متوقع أثناء التوليد",
                      });
                    } finally {
                      setDownloadingXlsx(false);
                    }
                  }}
                >
                  {downloadingXlsx ? (
                    <Loader2 className="h-4 w-4 me-1 animate-spin" />
                  ) : (
                    <FileSpreadsheet className="h-4 w-4 me-1" />
                  )}
                  {downloadingXlsx ? "جارٍ التوليد…" : "تنزيل XLSX"}
                </Button>
                <Button
                  disabled={!built || exportVariants.size === 0 || downloadingCsv || downloadingXlsx || validateFilenameInput(exportFilenameOverride).level === "error"}
                  onClick={async () => {
                    if (!built) return;
                    setDownloadingCsv(true);
                    try {
                      await new Promise((r) => setTimeout(r, 0));
                      const finalName = sanitizeFilename(
                        exportFilenameOverride || built.filename,
                        "csv",
                        built.filename,
                      );
                      downloadCsv(finalName, built.csv);
                      recordExport({ format: "csv", filename: finalName, experiment: exportExperiment, from: exportFrom, to: exportTo, variants: Array.from(exportVariants), events: Array.from(exportEvents), hiddenColumns: Array.from(exportHiddenColumns), segments: activeSegments, source: "export-dialog" });
                      toast.success("تم تنزيل ملف CSV", { description: finalName });
                      setExportFilenameOverride("");
                      setExportOpen(false);
                    } catch (err) {
                      console.error(err);
                      toast.error("فشل تنزيل ملف CSV", {
                        description: err instanceof Error ? err.message : "خطأ غير متوقع أثناء التنزيل",
                      });
                    } finally {
                      setDownloadingCsv(false);
                    }
                  }}
                >
                  {downloadingCsv ? (
                    <Loader2 className="h-4 w-4 me-1 animate-spin" />
                  ) : (
                    <Download className="h-4 w-4 me-1" />
                  )}
                  {downloadingCsv ? "جارٍ التنزيل…" : "تنزيل CSV"}
                </Button>

              </div>

            </div>
          </div>
        );
      })()}
    </div>
  );
}

const TIMELINE_EVENTS = [
  { key: "assigned", label: "تعيين", color: "hsl(var(--muted-foreground))" },
  { key: "impression", label: "مشاهدة", color: "hsl(var(--primary))" },
  { key: "journey_start", label: "بدء المسار", color: "hsl(var(--gold, 45 90% 55%))" },
] as const;

function TimelineChart({ timeline }: { timeline: AbTimelinePoint[] }) {
  const [granularity, setGranularity] = useState<"hour" | "day">("hour");

  if (!timeline || timeline.length === 0) {
    return (
      <div className="rounded-2xl border border-border/60 bg-card/50 p-5 mb-8">
        <h2 className="text-lg font-bold mb-1">المخطط الزمني</h2>
        <p className="text-xs text-muted-foreground">لا توجد بيانات بعد.</p>
      </div>
    );
  }

  // Aggregate to selected granularity
  const bucketMap = new Map<string, Record<string, number>>();
  for (const p of timeline) {
    const d = new Date(p.bucket);
    if (granularity === "day") d.setUTCHours(0, 0, 0, 0);
    const key = d.toISOString();
    let b = bucketMap.get(key);
    if (!b) {
      b = {};
      bucketMap.set(key, b);
    }
    for (const [ev, n] of Object.entries(p.counts)) {
      b[ev] = (b[ev] || 0) + n;
    }
  }
  // Fill gaps
  const keys = Array.from(bucketMap.keys()).sort();
  const first = new Date(keys[0]);
  const last = new Date(keys[keys.length - 1]);
  const stepMs = granularity === "hour" ? 3_600_000 : 86_400_000;
  const filled: { bucket: string; counts: Record<string, number> }[] = [];
  for (let t = first.getTime(); t <= last.getTime(); t += stepMs) {
    const key = new Date(t).toISOString();
    filled.push({ bucket: key, counts: bucketMap.get(key) ?? {} });
  }
  // Cap to last 48 hours / 30 days for readability
  const cap = granularity === "hour" ? 48 : 30;
  const points = filled.slice(-cap);

  const maxVal = Math.max(
    1,
    ...points.map((p) =>
      TIMELINE_EVENTS.reduce((s, e) => s + (p.counts[e.key] ?? 0), 0),
    ),
  );

  const totals = TIMELINE_EVENTS.map((e) => ({
    ...e,
    total: points.reduce((s, p) => s + (p.counts[e.key] ?? 0), 0),
  }));

  const fmtLabel = (iso: string) => {
    const d = new Date(iso);
    if (granularity === "hour") {
      return `${String(d.getUTCHours()).padStart(2, "0")}:00`;
    }
    return `${d.getUTCMonth() + 1}/${d.getUTCDate()}`;
  };

  const W = 800;
  const H = 220;
  const padL = 40;
  const padR = 12;
  const padT = 12;
  const padB = 28;
  const chartW = W - padL - padR;
  const chartH = H - padT - padB;
  const barW = chartW / points.length;

  return (
    <div className="rounded-2xl border border-border/60 bg-card/50 p-5 mb-8">
      <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
        <div>
          <h2 className="text-lg font-bold">المخطط الزمني للأحداث</h2>
          <p className="text-xs text-muted-foreground mt-1">
            تعيين المتغيّر · مشاهدة القسم · دخول صفحة المسار — بتوقيت UTC.
            {granularity === "hour"
              ? " آخر ٤٨ ساعة."
              : " آخر ٣٠ يومًا."}
          </p>
        </div>
        <div className="inline-flex rounded-lg border border-border/60 overflow-hidden text-xs">
          <button
            className={`px-3 py-1.5 ${granularity === "hour" ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}
            onClick={() => setGranularity("hour")}
          >
            بالساعة
          </button>
          <button
            className={`px-3 py-1.5 ${granularity === "day" ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}
            onClick={() => setGranularity("day")}
          >
            باليوم
          </button>
        </div>
      </div>

      <div className="flex items-center gap-4 flex-wrap text-xs mb-3">
        {totals.map((t) => (
          <div key={t.key} className="inline-flex items-center gap-1.5">
            <span
              className="inline-block w-3 h-3 rounded-sm"
              style={{ background: t.color }}
            />
            <span>{t.label}</span>
            <span className="text-muted-foreground tabular-nums">
              ({t.total})
            </span>
          </div>
        ))}
      </div>

      <div className="overflow-x-auto" dir="ltr">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full min-w-[560px] h-56"
          role="img"
          aria-label="Timeline chart"
        >
          {/* Y-axis grid */}
          {[0, 0.25, 0.5, 0.75, 1].map((f) => {
            const y = padT + chartH - chartH * f;
            const val = Math.round(maxVal * f);
            return (
              <g key={f}>
                <line
                  x1={padL}
                  x2={W - padR}
                  y1={y}
                  y2={y}
                  stroke="hsl(var(--border))"
                  strokeDasharray="2 3"
                  opacity={0.5}
                />
                <text
                  x={padL - 6}
                  y={y + 3}
                  textAnchor="end"
                  fontSize="10"
                  fill="hsl(var(--muted-foreground))"
                >
                  {val}
                </text>
              </g>
            );
          })}
          {/* Bars (stacked) */}
          {points.map((p, i) => {
            let acc = 0;
            return (
              <g key={p.bucket}>
                {TIMELINE_EVENTS.map((e) => {
                  const v = p.counts[e.key] ?? 0;
                  if (!v) return null;
                  const h = (v / maxVal) * chartH;
                  const y = padT + chartH - acc - h;
                  acc += h;
                  return (
                    <rect
                      key={e.key}
                      x={padL + i * barW + 1}
                      y={y}
                      width={Math.max(barW - 2, 1)}
                      height={h}
                      fill={e.color}
                      opacity={0.9}
                    >
                      <title>{`${fmtLabel(p.bucket)} — ${e.label}: ${v}`}</title>
                    </rect>
                  );
                })}
              </g>
            );
          })}
          {/* X-axis labels (every ~8th) */}
          {points.map((p, i) => {
            const step = Math.max(1, Math.floor(points.length / 8));
            if (i % step !== 0) return null;
            return (
              <text
                key={p.bucket}
                x={padL + i * barW + barW / 2}
                y={H - padB + 14}
                textAnchor="middle"
                fontSize="10"
                fill="hsl(var(--muted-foreground))"
              >
                {fmtLabel(p.bucket)}
              </text>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

function ConversionRateChart({
  experimentKey,
  primaryEvent,
  from,
  to,
}: {
  experimentKey: string;
  primaryEvent: string;
  from?: string;
  to?: string;
}) {
  const [granularity, setGranularity] = useState<"day" | "week">("day");
  const [days, setDays] = useState(30);
  const [series, setSeries] = useState<ConversionSeries | null>(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      setErr(null);
      try {
        const s = await getConversionSeries({
          data: { experiment: experimentKey, granularity, days, primaryEvent, from, to },
        });
        if (!cancelled) setSeries(s);
      } catch (e) {
        if (!cancelled) setErr(e instanceof Error ? e.message : "فشل التحميل");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [experimentKey, granularity, days, primaryEvent, from, to]);

  const points = series?.points ?? [];
  const variants = series?.variants ?? [];
  const colors = ["#eab308", "#3b82f6", "#22c55e", "#ef4444", "#a855f7", "#06b6d4"];
  const maxRate = Math.max(
    0.01,
    ...points.flatMap((p) => variants.map((v) => p.perVariant[v]?.rate ?? 0)),
  );
  const W = 720;
  const H = 240;
  const padL = 44;
  const padR = 16;
  const padT = 16;
  const padB = 32;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const xOf = (i: number) =>
    padL + (points.length <= 1 ? innerW / 2 : (i * innerW) / (points.length - 1));
  const yOf = (rate: number) => padT + innerH - (rate / maxRate) * innerH;

  return (
    <div className="rounded-2xl border border-border/60 p-4 bg-card/40 mt-4">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <div>
          <h3 className="text-lg font-semibold">معدل التحويل عبر الزمن</h3>
          <p className="text-xs text-muted-foreground">
            الحدث: <code dir="ltr">{primaryEvent}</code> · النسبة =
            conversions ÷ impressions
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <select
            value={granularity}
            onChange={(e) => setGranularity(e.target.value as "day" | "week")}
            className="h-9 rounded-md border border-input bg-background px-2"
          >
            <option value="day">يومي</option>
            <option value="week">أسبوعي</option>
          </select>
          <select
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            className="h-9 rounded-md border border-input bg-background px-2"
          >
            <option value={7}>آخر 7 أيام</option>
            <option value={14}>آخر 14 يومًا</option>
            <option value={30}>آخر 30 يومًا</option>
            <option value={60}>آخر 60 يومًا</option>
            <option value={90}>آخر 90 يومًا</option>
            <option value={180}>آخر 180 يومًا</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="text-sm text-muted-foreground py-8 text-center">جاري التحميل…</div>
      ) : err ? (
        <div className="text-sm text-destructive py-8 text-center">{err}</div>
      ) : points.length === 0 ? (
        <div className="text-sm text-muted-foreground py-8 text-center">
          لا توجد بيانات كافية في النطاق المحدّد.
        </div>
      ) : (
        <>
          <div className="overflow-x-auto">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
              {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
                const y = padT + innerH - frac * innerH;
                const val = frac * maxRate;
                return (
                  <g key={frac}>
                    <line x1={padL} x2={W - padR} y1={y} y2={y} stroke="currentColor" strokeOpacity={0.1} />
                    <text x={padL - 6} y={y + 3} textAnchor="end" fontSize={10} fill="currentColor" fillOpacity={0.6}>
                      {(val * 100).toFixed(1)}%
                    </text>
                  </g>
                );
              })}
              {points.map((p, i) => {
                const step = Math.max(1, Math.ceil(points.length / 8));
                if (i % step !== 0 && i !== points.length - 1) return null;
                return (
                  <text key={p.bucket} x={xOf(i)} y={H - 10} textAnchor="middle" fontSize={10} fill="currentColor" fillOpacity={0.6}>
                    {p.bucket}
                  </text>
                );
              })}
              {variants.map((v, vi) => {
                const color = colors[vi % colors.length];
                const d = points
                  .map((p, i) => {
                    const rate = p.perVariant[v]?.rate ?? 0;
                    return `${i === 0 ? "M" : "L"}${xOf(i)},${yOf(rate)}`;
                  })
                  .join(" ");
                return (
                  <g key={v}>
                    <path d={d} fill="none" stroke={color} strokeWidth={2} />
                    {points.map((p, i) => {
                      const cell = p.perVariant[v];
                      if (!cell || cell.impressions === 0) return null;
                      return (
                        <circle key={i} cx={xOf(i)} cy={yOf(cell.rate)} r={3} fill={color}>
                          <title>
                            {p.bucket} · {v}: {(cell.rate * 100).toFixed(2)}% ({cell.conversions}/{cell.impressions})
                          </title>
                        </circle>
                      );
                    })}
                  </g>
                );
              })}
            </svg>
          </div>
          <div className="flex items-center gap-4 mt-3 flex-wrap text-sm">
            {variants.map((v, vi) => (
              <div key={v} className="flex items-center gap-2">
                <span className="inline-block w-3 h-3 rounded-full" style={{ background: colors[vi % colors.length] }} />
                <span className="font-medium">{v}</span>
              </div>
            ))}
            <span className="text-xs text-muted-foreground ms-auto">
              {points.length} نقطة · حد أعلى: {(maxRate * 100).toFixed(1)}%
            </span>
          </div>
        </>
      )}
    </div>
  );
}


