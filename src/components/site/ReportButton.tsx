import { useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { submitContentReport } from "@/lib/reports.functions";
import { Flag, X, Check } from "lucide-react";

const KINDS: { value: string; ar: string }[] = [
  { value: "typo", ar: "خطأ لغويّ أو إملائيّ" },
  { value: "translation", ar: "خطأ في الترجمة" },
  { value: "shariah", ar: "ملاحظة شرعيّة" },
  { value: "link", ar: "رابط لا يعمل" },
  { value: "inappropriate", ar: "محتوى غير مناسب" },
  { value: "other", ar: "أخرى" },
];

export function ReportButton({ lang = "ar" }: { lang?: "ar" | "en" }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const send = useServerFn(submitContentReport);
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [reference, setReference] = useState("");

  // Hidden on admin screens.
  if (path.startsWith("/admin")) return null;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setStatus("loading");
    try {
      const r = await send({
        data: {
          path,
          page_title: typeof document !== "undefined" ? document.title.slice(0, 200) : "",
          kind: String(fd.get("kind") ?? "other") as "other",
          message: String(fd.get("message") ?? ""),
          email: String(fd.get("email") ?? ""),
          lang: typeof document !== "undefined" ? document.documentElement.lang || "ar" : "ar",
          website: String(fd.get("website") ?? ""),
        },
      });
      setReference(r.reference ?? "");
      setStatus("ok");
    } catch (err) {
      console.error(err);
      setStatus("err");
    }
  }

  return (
    <>
      <button
        onClick={() => {
          setStatus("idle");
          setOpen(true);
        }}
        aria-label="أبلغ عن خطأ في هذه الصفحة"
        className={`fixed bottom-6 ${lang === "ar" ? "right-[4.25rem]" : "left-[4.25rem]"} z-40 inline-flex items-center gap-1.5 rounded-full border border-border bg-card/90 px-3 py-1.5 text-[11px] text-muted-foreground shadow-sm backdrop-blur transition hover:text-foreground print:hidden`}
      >
        <Flag className="h-3.5 w-3.5" />
        أبلغ عن خطأ
      </button>

      {open && (
        <div
          dir="rtl"
          className="fixed inset-0 z-[90] flex items-end justify-center bg-black/50 p-4 backdrop-blur-sm sm:items-center"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-border bg-card p-5 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <h2 className="font-arabic text-lg font-bold text-foreground">الإبلاغ عن خطأ</h2>
                <p className="mt-1 text-xs text-muted-foreground">
                  الصفحة: <span dir="ltr">{path}</span>
                </p>
              </div>
              <button onClick={() => setOpen(false)} aria-label="إغلاق" className="text-muted-foreground hover:text-foreground">
                <X className="h-4 w-4" />
              </button>
            </div>

            {status === "ok" ? (
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2 font-semibold text-foreground">
                  <Check className="h-4 w-4 text-gold" /> وصلنا بلاغك، جزاك الله خيرًا.
                </div>
                {reference && (
                  <p className="text-xs text-muted-foreground">
                    الرقم المرجعيّ: <span dir="ltr" className="font-mono">{reference}</span>
                  </p>
                )}
                <p className="text-xs text-muted-foreground">
                  مسار التصحيح: استلام ← مراجعة من فريق التحرير ← تصحيح ونشر، ويُسجَّل كلّ إجراء في سجلّ التدقيق.
                </p>
                <button
                  onClick={() => setOpen(false)}
                  className="w-full rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
                >
                  إغلاق
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-3">
                <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />
                <select
                  name="kind"
                  className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground"
                >
                  {KINDS.map((k) => (
                    <option key={k.value} value={k.value}>
                      {k.ar}
                    </option>
                  ))}
                </select>
                <textarea
                  name="message"
                  required
                  minLength={5}
                  maxLength={2000}
                  rows={4}
                  placeholder="صف الخطأ بدقّة (اذكر الفقرة أو الجملة إن أمكن)"
                  className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground"
                />
                <input
                  name="email"
                  type="email"
                  dir="ltr"
                  maxLength={255}
                  placeholder="بريدك (اختياري — للردّ عليك)"
                  className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground"
                />
                <button
                  disabled={status === "loading"}
                  className="w-full rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-60"
                >
                  {status === "loading" ? "جارٍ الإرسال…" : "إرسال البلاغ"}
                </button>
                {status === "err" && <p className="text-xs text-destructive">تعذّر الإرسال، حاول لاحقًا.</p>}
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
