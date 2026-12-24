import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { FUNDRAISING_PAUSED } from "@/lib/fundraising";
import { PiggyBank, Heart, Users, FileText, ShieldCheck } from "lucide-react";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/en/transparency")({
  head: () => ({
    meta: [
      { title: "Financial Transparency — Where Your Donations Go | Al-Fitrah" },
      { name: "description", content: "A detailed breakdown of how Al-Fitrah spends donations: new-Muslim gifts, translation, and supporting callers — with full transparency." },
      { property: "og:title", content: "Financial Transparency | Al-Fitrah" },
      { property: "og:description", content: "Where do your donations go? We show everything." },
      { property: "og:url", content: "/en/transparency" },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "canonical", href: "/en/transparency" },
      { rel: "alternate", hreflang: "ar", href: "/transparency" },
      { rel: "alternate", hreflang: "en", href: "/en/transparency" },
    ],
  }),
  component: TransparencyPage,
});

const ALLOCATIONS = [
  { pct: 40, label: "New-Muslim Gifts", desc: "Welcome pack: Qur'an, prayer rug, books, and prayer beads.", icon: Heart, color: "text-rose-400" },
  { pct: 25, label: "Content Translation", desc: "Translating articles and videos into more than 10 languages.", icon: FileText, color: "text-sky-400" },
  { pct: 20, label: "Callers & Mentors Support", desc: "Training volunteers and compensating mentor time.", icon: Users, color: "text-emerald" },
  { pct: 10, label: "Technical Infrastructure", desc: "Servers, domain, AI tools, and site security.", icon: ShieldCheck, color: "text-indigo-400" },
  { pct: 5, label: "Emergency Reserve", desc: "For any urgent need serving the site's mission.", icon: PiggyBank, color: "text-gold" },
];

function TransparencyPage() {
  return (
    <div dir="ltr" className="min-h-screen bg-background">
      <SiteHeader lang="en" />
      <main className="pt-28 pb-24 px-6">
        <section className="max-w-3xl mx-auto text-center mb-16">
          <div className="text-[10px] tracking-[0.4em] text-gold font-display uppercase mb-4">
            FINANCIAL TRANSPARENCY
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-primary mb-6 text-balance leading-tight">
            Financial Transparency
          </h1>
          <p className="text-lg text-foreground/75 leading-loose">
            Every dollar that reaches us is a trust. We show you clearly how donations are spent and commit to a detailed quarterly report — because integrity in da'wah is like integrity in fatwa.
          </p>
          <div className="mx-auto mt-8 h-px w-24 bg-gold-gradient" />
          {FUNDRAISING_PAUSED && (
            <p role="note" className="mt-8 rounded-2xl border border-gold/40 bg-gold/5 p-4 text-sm text-foreground/85 leading-loose">
              Donations are paused and we are not accepting any money. The percentages below are a planned allocation, not amounts already spent.
            </p>
          )}
        </section>

        <section className="max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-8 text-center">Planned allocation of donations</h2>
          <div className="space-y-3">
            {ALLOCATIONS.map((a) => {
              const Icon = a.icon;
              return (
                <div key={a.label} className="flex items-center gap-4 p-5 rounded-2xl border border-border/60 bg-card">
                  <span className={`shrink-0 w-12 h-12 rounded-xl bg-secondary flex items-center justify-center ${a.color}`}>
                    <Icon className="w-5 h-5" />
                  </span>
                  <div className="flex-1">
                    <div className="flex items-baseline justify-between mb-1">
                      <h3 className="font-display font-bold text-primary">{a.label}</h3>
                      <span className="font-display font-bold text-gold text-lg">{a.pct}%</span>
                    </div>
                    <p className="text-sm text-foreground/70">{a.desc}</p>
                    <div className="mt-2 h-1.5 rounded-full bg-secondary overflow-hidden">
                      <div className="h-full bg-gold-gradient" style={{ width: `${a.pct}%` }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6 text-center">Quarterly reports</h2>
          <div className="rounded-3xl border border-border/60 bg-card p-8 text-center">
            <p className="text-foreground/75 leading-loose mb-6">
              We are preparing our first quarterly financial report, to be published on this page once the first operating quarter is complete. It will include:
            </p>
            <ul className="text-left text-foreground/80 space-y-2 max-w-md mx-auto mb-6">
              <li>• Total donations received (in numbers).</li>
              <li>• Number of new Muslims who received gifts.</li>
              <li>• Number of languages content was translated into.</li>
              <li>• Number of mentors matched with new Muslims.</li>
              <li>• Any surplus transferred to a permanent endowment.</li>
            </ul>
            <p className="text-sm text-foreground/60 italic">
              Note: we are an independent da'wah initiative in a founding phase, not a licensed charity.
            </p>
          </div>
        </section>

        <section className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-2xl font-bold text-primary mb-4">Our pledge to you</h2>
          <p className="text-foreground/75 leading-loose mb-8 max-w-xl mx-auto">
            We will not use your donations for political campaigns, and we will not divert them outside the da'wah mission described here. You have the right to request the details of your donation at any time.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {!FUNDRAISING_PAUSED && (
              <Link
                to="/donate"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold-gradient text-primary font-semibold hover:shadow-glow transition"
              >
                <Heart className="w-4 h-4" />
                Donate now
              </Link>
            )}
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gold/40 text-gold hover:bg-gold/10 font-semibold transition"
            >
              Ask about your donation
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
