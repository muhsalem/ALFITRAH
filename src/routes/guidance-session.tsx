import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Button } from "@/components/ui/button";
import { AdultAgeField } from "@/components/site/AdultAgeField";
import { submitBuddyRequest } from "@/lib/buddy.functions";
import { CalendarClock, Check, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/guidance-session")({
  component: GuidanceSessionPage,
  head: () => ({
    meta: [
      { title: "احجز جلسة إرشاد أوّليّة للمهتدين الجدد | الفطرة" },
      {
        name: "description",
        content:
          "احجز جلسة إرشاد أوّليّة مجّانيّة وسرّيّة: اختر اليوم والوقت المناسبين وأرسل رسالة تعريفيّة قصيرة تمنح الفريق سياقًا قبل الموعد.",
      },
      { property: "og:title", content: "جلسة إرشاد أوّليّة — الفطرة" },
      {
        property: "og:description",
        content: "٣٠ دقيقة مع مرشد: اختر وقتك واكتب سياقك، ونتواصل معك للتأكيد.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/guidance-session" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "جلسة إرشاد أوّليّة — الفطرة" },
      { name: "twitter:description", content: "اختر وقتًا مناسبًا وتحدّث مع مرشد." },
    ],
    links: [{ rel: "canonical", href: "/guidance-session" }],
  }),
});

const SLOTS = [
  { value: "morning", label: "صباحًا (٩ – ١٢)" },
  { value: "afternoon", label: "ظهرًا (١٢ – ٤)" },
  { value: "evening", label: "مساءً (٤ – ٨)" },
  { value: "night", label: "ليلًا (٨ – ١١)" },
];

const CHANNELS = [
  { value: "video", label: "مكالمة فيديو" },
  { value: "voice", label: "مكالمة صوتيّة" },
  { value: "chat", label: "محادثة كتابيّة" },
];

const TOPICS = [
  "نطقتُ الشهادة حديثًا",
  "الصلاة والطهارة",
  "أسئلة عقديّة",
  "أهلي ومحيطي",
  "أخرى",
];

function GuidanceSessionPage() {
  const submit = useServerFn(submitBuddyRequest);
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [ref, setRef] = useState<string | null>(null);
  const [slot, setSlot] = useState("evening");
  const [channel, setChannel] = useState("video");
  const [topic, setTopic] = useState(TOPICS[0]);

  const minDate = useMemo(() => new Date(Date.now() + 86400000).toISOString().slice(0, 10), []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setStatus("loading");
    const slotLabel = SLOTS.find((s) => s.value === slot)?.label ?? slot;
    const channelLabel = CHANNELS.find((c) => c.value === channel)?.label ?? channel;
    const notes = [
      "طلب جلسة إرشاد أوّليّة",
      `التاريخ المفضّل: ${String(fd.get("date") ?? "")}`,
      `الوقت المفضّل: ${slotLabel}`,
      `وسيلة اللقاء: ${channelLabel}`,
      `الموضوع: ${topic}`,
      `رسالة تعريفيّة: ${String(fd.get("message") ?? "")}`,
    ].join("\n");

    try {
      const res = await submit({
        data: {
          name: String(fd.get("name") ?? ""),
          email: String(fd.get("email") ?? ""),
          lang: String(fd.get("lang") ?? "ar"),
          country: String(fd.get("country") ?? ""),
          age_range: String(fd.get("age_range") ?? ""),
          timezone: String(fd.get("timezone") ?? ""),
          notes: notes.slice(0, 1000),
          website: String(fd.get("website") ?? ""),
        },
      });
      setRef(res.reference_number);
      setStatus("ok");
      form.reset();
    } catch (err) {
      console.error(err);
      setStatus("err");
    }
  }

  const fieldClass =
    "w-full rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/60";

  return (
    <div dir="rtl" className="min-h-screen bg-background font-arabic">
      <SiteHeader lang="ar" />

      <main className="pt-28 pb-24 px-6">
        <section className="max-w-2xl mx-auto text-center mb-10">
          <div className="text-[10px] tracking-[0.4em] text-gold font-display uppercase mb-4">
            GUIDANCE SESSION
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-primary mb-4 leading-tight">
            جلسة إرشاد أوّليّة
          </h1>
          <p className="text-lg text-foreground/75 leading-loose">
            ٣٠ دقيقة هادئة مع مرشدٍ مسلم: تسأل ما تشاء، ونساعدك على أوّل خطوةٍ عمليّة.
            اختر وقتك المناسب واكتب رسالةً تعريفيّة قصيرة حتى يفهم الفريق سياقك قبل الموعد.
          </p>
          <div className="mx-auto mt-8 h-px w-24 bg-gold-gradient" />
        </section>

        {status === "ok" && ref ? (
          <section className="max-w-xl mx-auto rounded-3xl border border-emerald/40 bg-emerald/5 p-8 text-center">
            <div className="mx-auto w-14 h-14 rounded-full bg-emerald/15 text-emerald flex items-center justify-center mb-4">
              <Check className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-primary mb-2">وصلنا طلب الحجز 🌿</h2>
            <p className="text-foreground/75 mb-4">
              سنؤكّد الموعد معك خلال ٤٨ ساعة بإذن الله. رقم الحجز:
            </p>
            <div className="inline-block font-mono text-lg font-bold text-gold bg-background/80 px-4 py-2 rounded-xl border border-gold/30">
              {ref}
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link to="/learning-path">
                <Button variant="outline" className="rounded-full">ابدأ مسار تعلّمك الآن</Button>
              </Link>
              <Link to="/prayer">
                <Button variant="outline" className="rounded-full">دليل الصلاة</Button>
              </Link>
            </div>
          </section>
        ) : (
          <form
            onSubmit={onSubmit}
            className="max-w-xl mx-auto space-y-4 bg-card border border-border/60 rounded-2xl p-6 md:p-8 shadow-elegant"
          >
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

            <div>
              <label className="block text-sm font-semibold text-foreground/80 mb-2">الاسم أو الكنية</label>
              <input required name="name" maxLength={120} className={fieldClass} />
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground/80 mb-2">
                البريد الإلكتروني (لإرسال تأكيد الموعد)
              </label>
              <input type="email" name="email" maxLength={255} dir="ltr" className={fieldClass} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-foreground/80 mb-2">التاريخ المفضّل</label>
                <input type="date" name="date" min={minDate} required dir="ltr" className={fieldClass} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground/80 mb-2">المنطقة الزمنيّة</label>
                <input name="timezone" maxLength={80} placeholder="مثل: GMT+3" className={fieldClass} />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground/80 mb-2">الوقت المفضّل</label>
              <div className="grid grid-cols-2 gap-2">
                {SLOTS.map((s) => (
                  <button
                    type="button"
                    key={s.value}
                    onClick={() => setSlot(s.value)}
                    className={`rounded-xl border px-3 py-2.5 text-sm transition ${
                      slot === s.value
                        ? "border-gold bg-gold/10 text-primary font-semibold"
                        : "border-border/60 text-foreground/75 hover:border-gold/50"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground/80 mb-2">وسيلة اللقاء</label>
              <div className="grid grid-cols-3 gap-2">
                {CHANNELS.map((c) => (
                  <button
                    type="button"
                    key={c.value}
                    onClick={() => setChannel(c.value)}
                    className={`rounded-xl border px-3 py-2.5 text-sm transition ${
                      channel === c.value
                        ? "border-gold bg-gold/10 text-primary font-semibold"
                        : "border-border/60 text-foreground/75 hover:border-gold/50"
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-foreground/80 mb-2">لغة الجلسة</label>
                <select name="lang" defaultValue="ar" className={fieldClass}>
                  <option value="ar">العربيّة</option>
                  <option value="en">English</option>
                  <option value="fr">Français</option>
                  <option value="es">Español</option>
                  <option value="de">Deutsch</option>
                  <option value="ru">Русский</option>
                  <option value="tr">Türkçe</option>
                  <option value="ur">اردو</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground/80 mb-2">البلد (اختياري)</label>
                <input name="country" maxLength={80} className={fieldClass} />
              </div>
            </div>

            <AdultAgeField lang="ar" />

            <div>
              <label className="block text-sm font-semibold text-foreground/80 mb-2">محور الجلسة</label>
              <select value={topic} onChange={(e) => setTopic(e.target.value)} className={fieldClass}>
                {TOPICS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground/80 mb-2">
                رسالة تعريفيّة قصيرة (تمنح الفريق سياقًا قبل الموعد)
              </label>
              <textarea
                name="message"
                rows={4}
                maxLength={600}
                placeholder="من أنت؟ أين أنت الآن في رحلتك؟ وما أكثر ما تحتاج مساعدةً فيه؟"
                className={`${fieldClass} resize-none`}
              />
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full px-6 py-3.5 rounded-full bg-gold-gradient text-primary font-semibold hover:shadow-glow transition disabled:opacity-60 inline-flex items-center justify-center gap-2"
            >
              <CalendarClock className="w-4 h-4" />
              {status === "loading" ? "جارٍ الإرسال…" : "احجز الجلسة"}
            </button>

            {status === "err" && (
              <p className="text-destructive text-sm text-center font-semibold">
                تعذّر الإرسال. حاول مرّة أخرى.
              </p>
            )}

            <p className="text-xs text-foreground/55 text-center inline-flex items-center justify-center gap-1.5 w-full">
              <ShieldCheck className="w-3.5 h-3.5" />
              الجلسة مجّانيّة وسرّيّة — لا نشارك بياناتك مع أحد.
            </p>
          </form>
        )}
      </main>
    </div>
  );
}
