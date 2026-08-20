import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { TrustBar } from "@/components/site/TrustBar";
import { Logomark } from "@/components/site/Logomark";

export const Route = createFileRoute("/en/why-bayyinah")({
  head: () => ({
    meta: [
      { title: "Why Al-Bayyinah? — How We Differ from Other Islam Sites" },
      {
        name: "description",
        content:
          "A journey, not an encyclopedia: transparent sourcing on every page, governed AI that never issues fatwas, privacy-first tools, and 22 languages — compared honestly with IslamReligion, WhyIslam, AboutIslam and IslamQA.",
      },
      { property: "og:title", content: "Why Al-Bayyinah? — Our Positioning" },
      {
        property: "og:description",
        content: "A journey, not an encyclopedia — transparent sourcing, governed AI, privacy-first, 22 languages.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://open-hearts-bridge.lovable.app/en/why-bayyinah" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Why Al-Bayyinah?" },
      { name: "twitter:description", content: "A journey, not an encyclopedia — transparent sourcing, governed AI, privacy-first." },
    ],
    links: [{ rel: "canonical", href: "https://open-hearts-bridge.lovable.app/en/why-bayyinah" }],
  }),
  component: WhyBayyinahEn,
});

const PILLARS: { num: string; title: string; body: string }[] = [
  {
    num: "01",
    title: "A journey, not an encyclopedia",
    body: "Most sites are archives of articles you reach from a search engine and leave immediately. Al-Bayyinah starts from where your heart is: a staged path that remembers where you stopped and suggests only the next step — not a hundred links at once.",
  },
  {
    num: "02",
    title: "Provenance on every page",
    body: "Who wrote this? Who reviewed it? When? How many primary sources? Is the matter agreed upon or subject to legitimate scholarly difference? All of it appears in the trust bar at the bottom of every page, alongside a published corrections policy and a report button everywhere.",
  },
  {
    num: "03",
    title: "Governed AI, never a mufti",
    body: "Our assistant discloses that it is a machine, refuses to issue fatwas, never fabricates a text or a chain of narration, and refers you to a qualified scholar for personal matters. A written policy, not a marketing promise.",
  },
  {
    num: "04",
    title: "Privacy-first and seeker safety",
    body: "Progress is stored locally by default, and you can export or erase your data with one click. A quick-exit button wipes the trace instantly for anyone browsing in an unsafe environment.",
  },
  {
    num: "05",
    title: "22 languages, one semantic glossary",
    body: "Translation is not copying. Sensitive terms (Allah, jihad, hadith gradings…) are fixed by a single glossary, with automated checks that flag any unintended interpretive drift before human review.",
  },
  {
    num: "06",
    title: "No pressure, no bargaining",
    body: "We run no optimisation experiments on the moment of shahada, and we never tie guidance to a gift or a commitment. The gift, the mentor and the 40-day plan come after the decision — never as bait for it.",
  },
];

const TABLE: { platform: string; best: string; gap: string }[] = [
  {
    platform: "IslamReligion.com",
    best: "The richest archive of introductory articles and convert stories in many languages.",
    gap: "No personal path that remembers the visitor, and no visible review provenance per page.",
  },
  {
    platform: "WhyIslam.org",
    best: "The strongest on-the-ground presence: hotline, events and printed material.",
    gap: "Digital content is less staged and in-depth, and language coverage is limited.",
  },
  {
    platform: "AboutIslam.net",
    best: "Contemporary dialogue, live questions and daily engagement with real issues.",
    gap: "Editorial opinion and legal ruling often blur together; no certainty labelling.",
  },
  {
    platform: "IslamQA",
    best: "The deepest jurisprudential detail and the widest fatwa archive.",
    gap: "Written for the well-grounded Muslim; can overwhelm a non-Muslim at the start of the road.",
  },
  {
    platform: "Discover Islam",
    best: "Simplified booklets and a comfortable design for beginners.",
    gap: "Limited interactivity and tracking, and little treatment of the hardest objections.",
  },
];

const PROMISES = [
  "We do not hide legitimate scholarly difference to make the picture prettier.",
  "We do not attribute to the Prophet ﷺ anything whose chain is not authenticated.",
  "We do not use fear as a first instrument of persuasion.",
  "We do not ask for your data before you can read.",
  "We correct errors publicly, with a dated record.",
];

function WhyBayyinahEn() {
  return (
    <div dir="ltr" className="min-h-screen bg-background">
      <SiteHeader lang="en" />

      <main id="main-content" className="pt-28 pb-24 px-6">
        <header className="max-w-3xl mx-auto text-center mb-16">
          <div className="flex justify-center mb-6">
            <Logomark className="w-14 h-14" />
          </div>
          <p className="text-[10px] tracking-[0.4em] text-gold font-display uppercase mb-4">POSITIONING</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary mb-5 text-balance leading-tight">
            Why Al-Bayyinah?
          </h1>
          <p className="text-lg text-foreground/80 leading-relaxed text-balance">
            Many sites explain Islam. We do not compete with them on article count — but on something else:
            that a seeker feels understood, sees the source, and finds the road clear step by step, with no
            pressure and no condescension.
          </p>
        </header>

        <section aria-labelledby="statement" className="max-w-3xl mx-auto mb-16">
          <div className="relative rounded-3xl border border-gold/40 bg-gradient-to-br from-gold/10 to-transparent p-8 md:p-10 text-center">
            <div className="absolute -top-px left-1/2 -translate-x-1/2 w-24 h-px bg-gold-gradient" />
            <h2 id="statement" className="font-display text-sm tracking-widest text-gold mb-4 uppercase">
              Positioning statement
            </h2>
            <p className="text-xl md:text-2xl leading-relaxed text-foreground text-balance">
              “Al-Bayyinah accompanies the seeker of truth — it does not lecture them — from the first honest
              question to the first prayer, with transparently sourced content and tools that respect their
              privacy and safety, in their own language.”
            </p>
          </div>
        </section>

        <section aria-labelledby="pillars" className="max-w-5xl mx-auto mb-20">
          <h2 id="pillars" className="font-display text-2xl md:text-3xl font-bold text-primary text-center mb-10">
            Six fundamental differences
          </h2>
          <div className="grid md:grid-cols-2 gap-5">
            {PILLARS.map((p) => (
              <article
                key={p.num}
                className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card p-7 hover:border-gold/50 hover:shadow-elegant transition-all duration-500"
              >
                <div className="absolute top-4 right-5 font-display text-6xl text-gold/10 group-hover:text-gold/20 transition-colors">
                  {p.num}
                </div>
                <h3 className="relative font-display text-xl font-bold text-primary mb-3">{p.title}</h3>
                <p className="relative leading-relaxed text-foreground/80">{p.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="compare" className="max-w-5xl mx-auto mb-20">
          <h2 id="compare" className="font-display text-2xl md:text-3xl font-bold text-primary text-center mb-3">
            An honest comparison with platforms we respect
          </h2>
          <p className="text-center text-foreground/70 leading-relaxed mb-8 max-w-2xl mx-auto">
            These platforms came before us and have served da'wah for decades — we recommend them. Here we state
            honestly where each excels, and where Al-Bayyinah fits.
          </p>

          <div className="overflow-x-auto rounded-2xl border border-border/60">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <caption className="sr-only">Comparison between Al-Bayyinah and other Islam-introduction platforms</caption>
              <thead>
                <tr className="bg-muted/50">
                  <th scope="col" className="font-display text-sm font-bold text-primary p-4 border-b border-border/60">Platform</th>
                  <th scope="col" className="font-display text-sm font-bold text-primary p-4 border-b border-border/60">Where it excels</th>
                  <th scope="col" className="font-display text-sm font-bold text-primary p-4 border-b border-border/60">The gap Al-Bayyinah fills</th>
                </tr>
              </thead>
              <tbody>
                {TABLE.map((r) => (
                  <tr key={r.platform} className="odd:bg-background even:bg-muted/20">
                    <th scope="row" className="p-4 align-top border-b border-border/40 font-display text-sm text-foreground">
                      {r.platform}
                    </th>
                    <td className="p-4 align-top border-b border-border/40 text-sm leading-relaxed text-foreground/80">{r.best}</td>
                    <td className="p-4 align-top border-b border-border/40 text-sm leading-relaxed text-foreground/80">{r.gap}</td>
                  </tr>
                ))}
                <tr className="bg-gold/5">
                  <th scope="row" className="p-4 align-top font-display text-sm text-gold">Al-Bayyinah</th>
                  <td className="p-4 align-top text-sm leading-relaxed text-foreground/85">
                    A staged personal path, a provenance trust bar, a governed AI assistant, privacy and safety first, 22 languages.
                  </td>
                  <td className="p-4 align-top text-sm leading-relaxed text-foreground/85">
                    We admit it: our fiqh archive is smaller than IslamQA's and our field presence is smaller than WhyIslam's — which is exactly why we link to them.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="promises" className="max-w-3xl mx-auto mb-20">
          <h2 id="promises" className="font-display text-2xl md:text-3xl font-bold text-primary text-center mb-8">
            Five promises we will not trade away
          </h2>
          <ul className="space-y-3">
            {PROMISES.map((p, i) => (
              <li key={p} className="flex items-start gap-4 rounded-xl border border-border/60 bg-card p-5 hover:border-emerald/50 transition">
                <span className="shrink-0 w-9 h-9 rounded-lg bg-emerald-gradient text-emerald-foreground font-display font-bold flex items-center justify-center text-sm">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="leading-relaxed text-foreground/85">{p}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="max-w-3xl mx-auto text-center">
          <p className="text-foreground/75 leading-relaxed mb-6">
            We are not asking you to believe. We are only asking you to look — calmly, and without prejudgement.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/learning-path"
              className="px-7 py-3.5 rounded-full bg-gold-gradient text-primary font-semibold hover:shadow-glow transition-all hover:scale-[1.02]"
            >
              Start your path
            </Link>
            <Link to="/objections" className="px-7 py-3.5 rounded-full border border-border text-foreground hover:bg-muted/50 transition">
              I have objections first
            </Link>
            <Link to="/en/transparency" className="px-7 py-3.5 rounded-full border border-border text-foreground hover:bg-muted/50 transition">
              Transparency & funding
            </Link>
          </div>
        </section>

        <TrustBar path="/en/why-bayyinah" lang="en" />
      </main>
    </div>
  );
}
