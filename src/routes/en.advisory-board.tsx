import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { GraduationCap, BookOpen, Globe } from "lucide-react";

export const Route = createFileRoute("/en/advisory-board")({
  head: () => ({
    meta: [
      { title: "Advisory Board — Trusted Scholars | Al-Bayyinah" },
      { name: "description", content: "The scholars and callers whose teachings inform Al-Bayyinah — following the methodology of Ahl al-Sunnah wa'l-Jama'ah." },
      { property: "og:title", content: "Advisory Board | Al-Bayyinah" },
      { property: "og:description", content: "Grounded in trusted scholarship — never personal opinion." },
      { property: "og:url", content: "/en/advisory-board" },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "canonical", href: "/en/advisory-board" },
      { rel: "alternate", hrefLang: "ar", href: "/advisory-board" },
      { rel: "alternate", hrefLang: "en", href: "/en/advisory-board" },
    ],
  }),
  component: AdvisoryBoardPage,
});

type Scholar = {
  name: string;
  role: string;
  bio: string;
  link?: string;
  langs: string;
};

const SCHOLARS: Scholar[] = [
  {
    name: "Shaykh Muhammad ibn Salih al-Uthaymin (rahimahullah)",
    role: "Leading scholar of Saudi Arabia and former member of the Council of Senior Scholars.",
    bio: "Left encyclopedic works in creed, jurisprudence and tafsir, explaining classical texts in accessible language.",
    link: "https://binothaimeen.net",
    langs: "ar",
  },
  {
    name: "Shaykh Yusuf Estes",
    role: "Former Christian minister, American caller to Islam, founder of Guide US TV.",
    bio: "Among the most well-known callers to Islam in the West, specializing in comparative religion and dialogue with Christians.",
    link: "https://www.guidetoislam.com",
    langs: "en",
  },
  {
    name: "Dr. Zakir Naik",
    role: "Indian physician-caller, founder of Peace TV, known for comparative religion debates.",
    bio: "Thousands from Hindu, Christian and Buddhist backgrounds have embraced Islam through his work.",
    link: "https://www.zakirnaik.com",
    langs: "en · ur · hi",
  },
  {
    name: "Shaykh Abdur-Raheem Green",
    role: "British convert to Islam, chairman of iERA (International Da'wah Centre).",
    bio: "A pillar of da'wah in Hyde Park, specializing in dialogue with atheists and agnostics.",
    link: "https://iera.org",
    langs: "en",
  },
  {
    name: "Dr. Omar Suleiman",
    role: "President of Yaqeen Institute; Professor of Islamic studies at Southern Methodist University.",
    bio: "One of the most prominent Islamic voices in the West, known for a balanced and thoughtful approach.",
    link: "https://yaqeeninstitute.org",
    langs: "en",
  },
  {
    name: "Shaykh Hamza Yusuf",
    role: "American convert to Islam, co-founder and president of Zaytuna College.",
    bio: "One of the most thoughtful callers in the West, specializing in traditional Islamic thought and critiques of modernity.",
    link: "https://www.zaytuna.edu",
    langs: "en · ar",
  },
];

const REFERENCES = [
  { name: "IslamHouse.com", desc: "A da'wah library documented in over 100 languages.", link: "https://islamhouse.com" },
  { name: "IslamQA — Shaykh Muhammad al-Munajjid", desc: "Documented fatwas on the methodology of Ahl al-Sunnah.", link: "https://islamqa.info" },
  { name: "Kuwait Islamic Presentation Committee (EDC)", desc: "One of the oldest da'wah committees in the world.", link: "https://www.edc.org.kw" },
  { name: "Dar al-Ifta of Egypt", desc: "A recognized reference for fatwa.", link: "https://www.dar-alifta.org" },
  { name: "Byenah.com (Kuwait)", desc: "Our partners in presenting Islam.", link: "https://byenah.com" },
];

function AdvisoryBoardPage() {
  return (
    <div dir="ltr" className="min-h-screen bg-background">
      <SiteHeader lang="en" />
      <main className="pt-28 pb-24 px-6">
        <section className="max-w-3xl mx-auto text-center mb-16">
          <div className="text-[10px] tracking-[0.4em] text-gold font-display uppercase mb-4">
            ADVISORY BOARD
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-primary mb-6 text-balance leading-tight">
            Advisory Board
          </h1>
          <p className="text-lg text-foreground/75 leading-loose">
            Al-Bayyinah does not issue fatwas or engage in independent ijtihad. We draw on the works of contemporary scholars of Ahl al-Sunnah wa'l-Jama'ah, and refer the seeker directly to their lessons and sources.
          </p>
          <div className="mx-auto mt-8 h-px w-24 bg-gold-gradient" />
        </section>

        <section className="max-w-5xl mx-auto mb-20">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-8 text-center">Scholars and callers we rely on</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {SCHOLARS.map((s) => (
              <article key={s.name} className="rounded-2xl border border-border/60 bg-card p-6 shadow-elegant hover:border-gold/40 transition">
                <div className="flex items-start gap-3 mb-3">
                  <span className="shrink-0 w-10 h-10 rounded-xl bg-gold/15 text-gold flex items-center justify-center">
                    <GraduationCap className="w-5 h-5" />
                  </span>
                  <h3 className="font-display font-bold text-primary text-lg leading-tight">{s.name}</h3>
                </div>
                <p className="text-sm text-foreground/80 mb-2">{s.role}</p>
                <p className="text-sm text-foreground/70 mb-3 leading-relaxed">{s.bio}</p>
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1 text-foreground/50">
                    <Globe className="w-3 h-3" /> {s.langs}
                  </span>
                  {s.link && (
                    <a href={s.link} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline font-semibold">
                      Official site →
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="max-w-3xl mx-auto">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6 text-center">Institutional references</h2>
          <div className="space-y-3">
            {REFERENCES.map((r) => (
              <a
                key={r.link}
                href={r.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl border border-border/60 bg-card hover:border-gold/50 hover:shadow-elegant transition"
              >
                <span className="shrink-0 w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-gold">
                  <BookOpen className="w-4 h-4" />
                </span>
                <div className="flex-1">
                  <h3 className="font-display font-semibold text-primary">{r.name}</h3>
                  <p className="text-xs text-foreground/60">{r.desc}</p>
                </div>
                <span className="text-gold text-lg">→</span>
              </a>
            ))}
          </div>

          <p className="mt-10 text-center text-xs text-foreground/50 max-w-lg mx-auto">
            This list reflects the team's judgment and does not imply endorsement of every statement by every listed scholar — it is a referral to trusted sources for the seeker.
          </p>
        </section>
      </main>
    </div>
  );
}
