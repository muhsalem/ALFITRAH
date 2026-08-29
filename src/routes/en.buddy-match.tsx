import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { SiteHeader } from "@/components/site/SiteHeader";
import { submitBuddyRequest } from "@/lib/buddy.functions";
import { UserPlus, Check } from "lucide-react";

export const Route = createFileRoute("/en/buddy-match")({
  head: () => ({
    meta: [
      { title: "Convert Buddy — A Mentor for New Muslims | Al-Bayyinah" },
      { name: "description", content: "Get a Muslim mentor to walk with you at the start: questions, prayer, Qur'an — a quiet presence. Free and confidential." },
      { property: "og:title", content: "Convert Buddy | Al-Bayyinah" },
      { property: "og:description", content: "You won't walk alone — a mentor walks with you." },
      { property: "og:url", content: "/en/buddy-match" },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "canonical", href: "/en/buddy-match" },
      { rel: "alternate", hreflang: "ar", href: "/buddy-match" },
      { rel: "alternate", hreflang: "en", href: "/en/buddy-match" },
    ],
  }),
  component: BuddyMatchPage,
});

function BuddyMatchPage() {
  const submit = useServerFn(submitBuddyRequest);
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [ref, setRef] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setStatus("loading");
    try {
      const res = await submit({
        data: {
          name: String(fd.get("name") ?? ""),
          email: String(fd.get("email") ?? ""),
          lang: String(fd.get("lang") ?? "en"),
          country: String(fd.get("country") ?? ""),
          gender: (String(fd.get("gender") ?? "") || undefined) as any,
          age_range: (String(fd.get("age_range") ?? "") || undefined) as any,
          timezone: String(fd.get("timezone") ?? ""),
          notes: String(fd.get("notes") ?? ""),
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

  return (
    <div dir="ltr" className="min-h-screen bg-background">
      <SiteHeader lang="en" />
      <main className="pt-28 pb-24 px-6">
        <section className="max-w-2xl mx-auto text-center mb-12">
          <div className="text-[10px] tracking-[0.4em] text-gold font-display uppercase mb-4">
            CONVERT BUDDY MATCH
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-primary mb-4 text-balance leading-tight">
            You won't walk alone
          </h1>
          <p className="text-lg text-foreground/75 leading-loose">
            We'll match you with a Muslim mentor who shares your language and region — someone who answers your questions, teaches you your first prayer, and walks with you without judgment or pressure.
          </p>
          <div className="mx-auto mt-8 h-px w-24 bg-gold-gradient" />
        </section>

        {status === "ok" && ref ? (
          <section className="max-w-xl mx-auto rounded-3xl border border-emerald/40 bg-emerald/5 p-8 text-center">
            <div className="mx-auto w-14 h-14 rounded-full bg-emerald/15 text-emerald flex items-center justify-center mb-4">
              <Check className="w-6 h-6" />
            </div>
            <h2 className="font-display text-2xl font-bold text-primary mb-2">We got your request 🌿</h2>
            <p className="text-foreground/75 mb-4">
              We'll reach out within 48 hours, God willing. Your reference number:
            </p>
            <div className="inline-block font-mono text-lg font-bold text-gold bg-background/80 px-4 py-2 rounded-xl border border-gold/30">
              {ref}
            </div>
          </section>
        ) : (
          <form
            onSubmit={onSubmit}
            className="max-w-xl mx-auto space-y-4 bg-card border border-border/60 rounded-2xl p-6 md:p-8 shadow-elegant"
          >
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

            <div>
              <label className="block text-sm font-semibold text-foreground/80 mb-2">Name or nickname</label>
              <input required name="name" maxLength={120} className="w-full rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/60" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground/80 mb-2">Email (optional)</label>
              <input type="email" name="email" maxLength={255} className="w-full rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/60" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-foreground/80 mb-2">Preferred language</label>
                <select name="lang" defaultValue="en" className="w-full rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/60">
                  <option value="en">English</option>
                  <option value="ar">العربيّة</option>
                  <option value="fr">Français</option>
                  <option value="es">Español</option>
                  <option value="de">Deutsch</option>
                  <option value="ru">Русский</option>
                  <option value="zh">中文</option>
                  <option value="hi">हिन्दी</option>
                  <option value="ja">日本語</option>
                  <option value="pt">Português</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground/80 mb-2">Country</label>
                <input name="country" maxLength={80} className="w-full rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/60" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-foreground/80 mb-2">Gender</label>
                <select name="gender" defaultValue="" className="w-full rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/60">
                  <option value="">Select</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="prefer_not">Prefer not to say</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground/80 mb-2">Age range</label>
                <select name="age_range" defaultValue="" className="w-full rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/60">
                  <option value="">Select</option>
                  <option value="under_18">Under 18</option>
                  <option value="18_25">18 – 25</option>
                  <option value="26_35">26 – 35</option>
                  <option value="36_50">36 – 50</option>
                  <option value="50_plus">50+</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground/80 mb-2">Timezone (optional)</label>
              <input name="timezone" maxLength={80} placeholder="e.g. GMT+3" className="w-full rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/60" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground/80 mb-2">What do you need help with? (optional)</label>
              <textarea name="notes" rows={4} maxLength={1000} className="w-full rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/60 resize-none" />
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full px-6 py-3.5 rounded-full bg-gold-gradient text-primary font-semibold hover:shadow-glow transition disabled:opacity-60 inline-flex items-center justify-center gap-2"
            >
              <UserPlus className="w-4 h-4" />
              {status === "loading" ? "Sending…" : "Request a mentor"}
            </button>

            {status === "err" && (
              <p className="text-destructive text-sm text-center font-semibold">
                Couldn't send. Please try again.
              </p>
            )}

            <p className="text-xs text-foreground/50 text-center">
              We respect your privacy. We don't sell or share your data.
            </p>
          </form>
        )}
      </main>
    </div>
  );
}
