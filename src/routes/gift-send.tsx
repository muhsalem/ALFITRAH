import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { SiteHeader } from "@/components/site/SiteHeader";
import { createGiftInvite } from "@/lib/gift-invite.functions";
import { TurnstileWidget } from "@/components/site/TurnstileWidget";
import { Gift, Copy, Check, Share2, MessageCircle, Mail } from "lucide-react";

const PATHS = [
  { value: "/journey", ar: "مسار القراءة الشامل (4 محاور)", en: "Full reading journey (4 tracks)" },
  { value: "/new-muslim/plan", ar: "خطة الأربعين يومًا للمسلم الجديد", en: "40-day New-Muslim plan" },
  { value: "/for-christians", ar: "طريق مخصّص للمسيحي الباحث", en: "Path for a Christian seeker" },
  { value: "/for-atheists", ar: "طريق للحوار العقلاني", en: "Rational-dialogue path" },
  { value: "/explore", ar: "استكشاف عام دون التزام", en: "Explore without commitment" },
  { value: "/resources", ar: "مصادر شاملة", en: "Full resources hub" },
  { value: "/", ar: "الصفحة الرئيسية", en: "Homepage" },
];

export const Route = createFileRoute("/gift-send")({
  head: () => ({
    meta: [
      { title: "أهدِ رابطًا شخصيًّا — الفطرة | Send a Personal Invite — Al-Fitrah" },
      {
        name: "description",
        content:
          "اكتب رسالة قصيرة لصديق واختر له طريقًا مناسبًا في الفطرة. Send a friend a short personal note with a ready reading path — and track when they open it.",
      },
      { property: "og:title", content: "Send a Personal Invite — Al-Fitrah" },
      { name: "robots", content: "index, follow" },
    ],
    links: [{ rel: "canonical", href: "/gift-send" }],
  }),
  component: GiftSendPage,
  errorComponent: () => <div className="p-10 text-center">Error.</div>,
  notFoundComponent: () => <div className="p-10 text-center">Not found.</div>,
});

function GiftSendPage() {
  const submit = useServerFn(createGiftInvite);
  const [lang, setLang] = useState<"ar" | "en">("ar");
  const [form, setForm] = useState({
    sender_name: "",
    sender_email: "",
    recipient_name: "",
    recipient_email: "",
    message: "",
    journey_path: "/journey",
    website: "",
  });
  const [tsToken, setTsToken] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ token: string; manageToken: string; url: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isAr = lang === "ar";

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await submit({ data: { ...form, lang, turnstileToken: tsToken } });
      if (!res.ok || !res.token || !res.manage_token) throw new Error("Failed");
      const origin = typeof window !== "undefined" ? window.location.origin : "";
      setResult({ token: res.token, manageToken: res.manage_token, url: `${origin}/gift/${res.token}` });
    } catch (err) {
      setError(isAr ? "تعذّر إنشاء الرابط. حاول مجددًا." : "Could not create the invite. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const shareText = result
    ? isAr
      ? `${form.message}\n\n${result.url}`
      : `${form.message}\n\n${result.url}`
    : "";

  return (
    <main dir={isAr ? "rtl" : "ltr"} className="min-h-screen bg-background text-foreground">
      <SiteHeader lang={lang} />
      <section className="max-w-2xl mx-auto px-6 py-14">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gold/10 text-gold">
              <Gift className="w-6 h-6" />
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-primary">
              {isAr ? "أهدِ طريقًا للبيّنة" : "Gift a path to Al-Fitrah"}
            </h1>
          </div>
          <button
            onClick={() => setLang(isAr ? "en" : "ar")}
            className="text-xs px-3 py-1.5 rounded-full border border-border hover:border-gold/50"
          >
            {isAr ? "EN" : "عربي"}
          </button>
        </div>

        <p className="text-foreground/75 leading-relaxed mb-8">
          {isAr
            ? "اكتب رسالة قصيرة وسنولّد لك رابطًا مخصصًا يفتح للمُهدى طريقًا جاهزًا للقراءة، مع لوحة لتتبّع فتحه وتقدّمه."
            : "Write a short note and we'll generate a personal link that opens a ready reading path for the person you care about — with a dashboard to track when they open it."}
        </p>

        {!result ? (
          <form onSubmit={onSubmit} className="space-y-4 p-6 rounded-2xl border border-border bg-card">
            <input
              type="text"
              name="website"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />

            <div className="grid md:grid-cols-2 gap-3">
              <Field
                label={isAr ? "اسمك" : "Your name"}
                value={form.sender_name}
                onChange={(v) => setForm({ ...form, sender_name: v })}
                required
              />
              <Field
                label={isAr ? "بريدك (اختياري)" : "Your email (optional)"}
                type="email"
                value={form.sender_email}
                onChange={(v) => setForm({ ...form, sender_email: v })}
              />
              <Field
                label={isAr ? "اسم المُهدى (اختياري)" : "Recipient name (optional)"}
                value={form.recipient_name}
                onChange={(v) => setForm({ ...form, recipient_name: v })}
              />
              <Field
                label={isAr ? "بريد المُهدى (اختياري)" : "Recipient email (optional)"}
                type="email"
                value={form.recipient_email}
                onChange={(v) => setForm({ ...form, recipient_email: v })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5">
                {isAr ? "الطريق المقترح" : "Suggested path"}
              </label>
              <select
                value={form.journey_path}
                onChange={(e) => setForm({ ...form, journey_path: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background"
              >
                {PATHS.map((p) => (
                  <option key={p.value} value={p.value}>
                    {isAr ? p.ar : p.en}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5">
                {isAr ? "رسالتك القصيرة" : "Your short message"}
              </label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
                minLength={2}
                maxLength={600}
                rows={5}
                placeholder={
                  isAr
                    ? "مثال: أهديك رحلة قصيرة لعلّها تفتح لك بابًا للتفكير…"
                    : "e.g., I'm sending you a short journey — I thought it might open a door for reflection…"
                }
                className="w-full px-3 py-2 rounded-lg border border-border bg-background resize-y"
              />
              <div className="text-xs text-muted-foreground mt-1 text-right">
                {form.message.length}/600
              </div>
            </div>

            <TurnstileWidget onToken={setTsToken} />

            {error && <p className="text-sm text-destructive">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 disabled:opacity-60"
            >
              {loading
                ? isAr
                  ? "جاري الإنشاء…"
                  : "Creating…"
                : isAr
                  ? "أنشئ الرابط المخصّص"
                  : "Create personal link"}
            </button>
          </form>
        ) : (
          <div className="space-y-5 p-6 rounded-2xl border border-gold/40 bg-gold/5">
            <div className="flex items-center gap-2 text-gold">
              <Check className="w-5 h-5" />
              <span className="font-semibold">
                {isAr ? "تمّ إنشاء الرابط" : "Your invite link is ready"}
              </span>
            </div>

            <div className="p-3 rounded-lg bg-background border border-border font-mono text-sm break-all">
              {result.url}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(result.url);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:border-gold/50"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? (isAr ? "تم النسخ" : "Copied") : isAr ? "انسخ" : "Copy"}
              </button>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:border-gold/50"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </a>
              {form.recipient_email && (
                <a
                  href={`mailto:${form.recipient_email}?subject=${encodeURIComponent(
                    isAr ? "هديّة قصيرة لك" : "A short gift for you",
                  )}&body=${encodeURIComponent(shareText)}`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:border-gold/50"
                >
                  <Mail className="w-4 h-4" /> {isAr ? "بريد" : "Email"}
                </a>
              )}
              <button
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({ title: "Al-Fitrah", text: form.message, url: result.url });
                  }
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:border-gold/50"
              >
                <Share2 className="w-4 h-4" /> {isAr ? "مشاركة" : "Share"}
              </button>
            </div>

            <div className="pt-2 border-t border-border/60">
              <Link
                to="/gift/manage/$token"
                params={{ token: result.manageToken }}
                className="text-sm text-gold hover:underline"
              >
                {isAr ? "افتح لوحة تتبّع التقدم ←" : "Open the tracking dashboard →"}
              </Link>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1.5">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="w-full px-3 py-2 rounded-lg border border-border bg-background"
      />
    </div>
  );
}
