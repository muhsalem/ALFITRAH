import { createFileRoute } from "@tanstack/react-router";
import heroBg from "@/assets/hero-bg.jpg";
import { SiteHeader } from "@/components/site/SiteHeader";
import { ContactForm } from "@/components/site/ContactForm";
import { QuranPlayer } from "@/components/site/QuranPlayer";
import { HadithSection } from "@/components/site/HadithSection";
import { JesusInIslam } from "@/components/site/JesusInIslam";
import { NextSteps } from "@/components/site/NextSteps";
import { MuslimJourney } from "@/components/site/MuslimJourney";
import { NewMuslimBundle } from "@/components/site/NewMuslimBundle";
import { Stories } from "@/components/site/Stories";
import { PrayerGuide } from "@/components/site/PrayerGuide";
import { ConvertNow } from "@/components/site/ConvertNow";
import { GiftBox } from "@/components/site/GiftBox";
import { NewMuslimDownloads } from "@/components/site/NewMuslimDownloads";
import { SafetyBanner } from "@/components/site/SafetyBanner";
import { DeviantSects } from "@/components/site/DeviantSects";
import { LiveDawah } from "@/components/site/LiveDawah";
import { FiqhDisclaimer } from "@/components/site/FiqhDisclaimer";
import { PillarsOfFaith } from "@/components/site/PillarsOfFaith";
import { DeepDoubts } from "@/components/site/DeepDoubts";
import { DawahChat } from "@/components/site/DawahChat";
import { AfterShahada } from "@/components/site/AfterShahada";
import { ForYourBackground } from "@/components/site/ForYourBackground";
import { WeeklyEmail } from "@/components/site/WeeklyEmail";
import { Proofs } from "@/components/site/Proofs";
import { Compare } from "@/components/site/Compare";
import { ExploreOnly } from "@/components/site/ExploreOnly";
import { PreConversionFAQ } from "@/components/site/PreConversionFAQ";
import { BeginnerSchedule } from "@/components/site/BeginnerSchedule";
import { FirstImpression } from "@/components/site/FirstImpression";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/en")({
  head: () => ({
    meta: [
      { title: "Al-Bayyinah — Discover Islam | A peaceful invitation" },
      {
        name: "description",
        content:
          "Who is Allah? Who is Muhammad ﷺ? Why Islam? A calm, honest invitation to discover Islam — no pressure, just truth.",
      },
      { property: "og:title", content: "Al-Bayyinah — Discover Islam" },
      { property: "og:description", content: "Who is Allah? Who is Muhammad ﷺ? Why Islam?" },
      { property: "og:image", content: heroBg },
      { property: "og:locale", content: "en_US" },
      { property: "og:url", content: "/en" },
      { name: "twitter:title", content: "Al-Bayyinah — Discover Islam" },
      { name: "twitter:description", content: "A peaceful invitation to discover Islam." },
      { name: "twitter:image", content: heroBg },
    ],
    links: [
      { rel: "canonical", href: "/en" },
      { rel: "alternate", hrefLang: "ar", href: "/" },
      { rel: "alternate", hrefLang: "en", href: "/en" },
    ],
  }),
  component: EnglishPage,
});

function Card({ num, title, body }: { num: string; title: string; body: string }) {
  return (
    <article className="group relative bg-card border border-border/60 rounded-2xl p-8 md:p-10 hover:border-gold/50 transition-all duration-500 hover:shadow-elegant overflow-hidden">
      <div className="absolute top-6 right-6 font-display text-7xl text-gold/10 group-hover:text-gold/20 transition-colors">
        {num}
      </div>
      <h3 className="font-display text-2xl font-bold text-primary mb-4 relative">{title}</h3>
      <p className="text-base leading-relaxed text-foreground/85 relative">{body}</p>
    </article>
  );
}

function EnglishPage() {
  return (
    <main className="min-h-screen bg-background text-foreground" dir="ltr" lang="en">
      <SiteHeader lang="en" />

      {/* HERO */}
      <section id="top" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <img
          src={heroBg}
          alt="A serene night sky over an arabesque-patterned horizon"
          width={1920}
          height={1080}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-hero opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center pt-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/30 bg-primary/30 backdrop-blur-sm mb-8 animate-fade-up">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            <span className="text-xs tracking-[0.3em] text-gold font-display uppercase">A Journey of Light</span>
          </div>

          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.15] mb-6 text-balance animate-fade-up">
            Seek the <span className="bg-gold-gradient bg-clip-text text-transparent">Truth</span>
            <br />
            <span className="text-3xl md:text-5xl font-normal text-white/90">before you judge.</span>
          </h1>

          <p className="text-base md:text-lg text-white/75 max-w-2xl mx-auto mb-10 leading-relaxed">
            A calm, honest invitation to discover what Islam really is — who is Allah, who is
            Muhammad ﷺ, and why this message matters. No pressure. Just truth.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="#allah" className="px-7 py-3.5 rounded-full bg-gold-gradient text-primary font-semibold hover:shadow-glow transition">
              Begin the journey
            </a>
            <a href="#shahada" className="px-7 py-3.5 rounded-full border border-white/30 text-white hover:bg-white/10 transition backdrop-blur-sm">
              I'm ready
            </a>
          </div>
        </div>
      </section>

      {/* FIRST IMPRESSION — convert quote + Al-Fatiha listener */}
      <FirstImpression lang="en" />

      {/* WHO IS ALLAH */}
      <section id="allah" className="py-24 md:py-32 px-6">

        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">THE ONE</div>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-primary text-balance">Who is Allah?</h2>
            <div className="mx-auto mt-6 h-px w-24 bg-gold-gradient" />
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Card num="01" title="The One, The Only" body="Allah is the One God — Creator of all, without partner, son, or image. The same God of Abraham, Moses, and Jesus. 'Allah' is simply the Arabic word for God." />
            <Card num="02" title="The Most Merciful" body="His mercy precedes His wrath. The door of repentance is open to every soul, regardless of their past. No intermediary is needed between you and Him." />
            <Card num="03" title="The Near, The Responsive" body="'When My servants ask you about Me — I am near.' (Qur'an 2:186). He hears you in any language, anywhere, at any moment." />
          </div>
        </div>
      </section>

      {/* WHO IS MUHAMMAD */}
      <section id="prophet" className="relative py-24 md:py-32 px-6 bg-primary text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 arabesque opacity-30" />
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">THE MESSENGER</div>
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-3 text-balance">Who is Muhammad ﷺ?</h2>
          <div className="mx-auto mt-6 h-px w-24 bg-gold-gradient mb-12" />
          <div className="space-y-6 text-lg leading-relaxed text-white/90 text-left">
            <p>
              <span className="text-gold font-bold">A man from Mecca</span> who lived 1,400 years ago. His own
              people — even his enemies — called him <span className="text-gold">"the Truthful, the Trustworthy"</span> long before he claimed prophethood.
            </p>
            <p>
              He could neither read nor write. Yet he brought a Book that challenged the most eloquent
              poets of his age and described scientific realities not understood until the 20th century.
            </p>
            <p>
              He asked for no wealth and claimed no divinity. He said only:{" "}
              <span className="text-gold">"I am but a servant — say: the servant of Allah and His Messenger."</span>
            </p>
            <p>
              The final prophet, completing the message of Moses and Jesus — the message of pure monotheism.
            </p>
          </div>
        </div>
      </section>

      {/* WHY ISLAM */}
      <section id="why" className="py-24 md:py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">THE INVITATION</div>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-primary text-balance">Why Islam?</h2>
            <div className="mx-auto mt-6 h-px w-24 bg-gold-gradient" />
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { t: "A Meaning for Life", b: "It answers the deepest question: Why am I here? You were created to worship the One God and live a life of dignity and purpose." },
              { t: "Direct Relationship with God", b: "No priest, no confession, no intermediary. You and your Lord — directly, anytime, anywhere." },
              { t: "Absolute Justice", b: "No one is wronged. Every atom of good is counted, every wrong is accounted for — in this life or the next." },
              { t: "Inner Peace", b: "Islam comes from 'salām' — peace. Surrendering to the One frees the heart from the slavery of money, lust, and fear." },
              { t: "A Complete Way of Life", b: "Not just rituals. Ethics, family, economy, society, and a respectful relationship with nature." },
              { t: "An Unaltered Scripture", b: "Not one letter of the Qur'an has changed in 14 centuries. The same text in every copy on Earth." },
            ].map((c, i) => (
              <div key={c.t} className="group flex gap-5 p-7 rounded-2xl bg-card border border-border/60 hover:border-emerald/50 hover:shadow-elegant transition-all">
                <div className="shrink-0 w-12 h-12 rounded-xl bg-emerald-gradient flex items-center justify-center text-emerald-foreground font-display font-bold">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-primary mb-2">{c.t}</h3>
                  <p className="text-foreground/80 leading-relaxed">{c.b}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOUBTS */}
      <section id="doubts" className="py-24 md:py-32 px-6 bg-secondary/40">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">HONEST ANSWERS</div>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-primary text-balance">Common Misconceptions</h2>
            <div className="mx-auto mt-6 h-px w-24 bg-gold-gradient" />
          </div>
          <div className="space-y-4">
            {[
              { q: "Was Islam spread by the sword?", a: "‘There is no compulsion in religion’ (Qur'an 2:256). The two largest Muslim countries — Indonesia and Pakistan — embraced Islam through trade and character, not armies." },
              { q: "Does Islam oppress women?", a: "Islam granted women the right to inheritance, work, and property 1,400 years ago — when Europe was still debating whether women had souls. Cultural injustices in some societies are not from the religion itself." },
              { q: "What is the difference between Islam and Muslims?", a: "Judge Islam by its sources (Qur'an and authentic Sunnah), not by every act of its followers. Muslims are human and make mistakes. Islam is the complete message; Muslims are not." },
              { q: "Terrorism and Islam?", a: "‘Whoever kills a soul... it is as if he killed all of mankind’ (Qur'an 5:32). Killing one innocent soul equals killing all humanity in God's scale." },
            ].map((d) => (
              <details key={d.q} className="group rounded-2xl border border-border/60 bg-background hover:border-gold/40 transition-colors overflow-hidden">
                <summary className="cursor-pointer list-none p-7 flex items-start justify-between gap-6">
                  <h3 className="font-display text-xl font-bold text-primary">{d.q}</h3>
                  <span className="shrink-0 w-9 h-9 rounded-full bg-secondary flex items-center justify-center text-primary group-open:bg-gold-gradient group-open:rotate-45 transition-all">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14" /></svg>
                  </span>
                </summary>
                <div className="px-7 pb-7 pt-2 text-foreground/85 leading-relaxed border-t border-border/40">{d.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* EXPLORE ONLY — no-pressure path */}
      <ExploreOnly lang="en" />

      {/* PRE-CONVERSION FAQ — real fears */}
      <PreConversionFAQ lang="en" />

      {/* SHAHADA */}
      <section id="shahada" className="relative py-28 md:py-40 px-6 bg-hero text-white overflow-hidden">
        <div className="absolute inset-0 arabesque opacity-40" />
        <div className="relative max-w-3xl mx-auto text-center">
          <div className="text-xs tracking-[0.4em] font-display text-gold mb-6 uppercase">THE MOMENT</div>
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-6 text-balance">How do I become a Muslim?</h2>
          <p className="text-white/70 mb-12 text-sm tracking-wide">It's simpler than you think. One sincere sentence.</p>

          <div className="relative bg-primary/40 backdrop-blur-md border border-gold/40 rounded-3xl p-10 md:p-14 mb-10 shadow-glow">
            <p className="font-arabic text-3xl md:text-5xl font-bold leading-[1.8] text-balance" dir="rtl" lang="ar">
              أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ
              <br />
              <span className="text-gold">وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ</span>
            </p>
            <p className="mt-8 text-white/80 italic">
              "I bear witness that there is no god but Allah,
              <br />
              and that Muhammad is the Messenger of Allah."
            </p>
          </div>

          <p className="text-white/85 leading-relaxed mb-10 max-w-2xl mx-auto">
            If you say this with a sincere heart, you become a Muslim. All previous sins are forgiven —
            you start a new page, as clean as the day you were born. (Recommended: take a full bath —
            ghusl — before pronouncing it, if you can.)
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="https://wa.me/?text=I%20want%20to%20learn%20about%20Islam" target="_blank" rel="noopener noreferrer" className="px-8 py-4 rounded-full bg-gold-gradient text-primary font-semibold hover:scale-[1.02] transition-transform shadow-glow">
              Talk to someone on WhatsApp
            </a>
            <a href="https://quran.com" target="_blank" rel="noopener noreferrer" className="px-8 py-4 rounded-full bg-emerald-gradient text-emerald-foreground font-semibold hover:scale-[1.02] transition-transform">
              Read the Qur'an in your language
            </a>
          </div>
        </div>
      </section>

      <ForYourBackground lang="en" />
      <Compare lang="en" />
      <Proofs lang="en" />
      <Stories lang="en" />
      <JesusInIslam lang="en" />
      <QuranPlayer lang="en" />
      <HadithSection lang="en" />
      <AfterShahada lang="en" />
      <NextSteps lang="en" />
      <BeginnerSchedule lang="en" />
      <PillarsOfFaith lang="en" />
      <DeepDoubts lang="en" />
      <PrayerGuide lang="en" />
      <WeeklyEmail lang="en" />
      <MuslimJourney lang="en" />
      <NewMuslimBundle lang="en" />
      <GiftBox lang="en" />
      <NewMuslimDownloads lang="en" />


      <DeviantSects lang="en" />
      <LiveDawah lang="en" />
      <DawahChat lang="en" />
      <FiqhDisclaimer lang="en" />

      <ContactForm lang="en" />

      
      <ConvertNow lang="en" />


      <footer className="bg-background border-t border-border/50 py-14 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="w-8 h-8 rounded-full bg-gold-gradient flex items-center justify-center text-primary font-display font-bold">ب</span>
            <span className="font-display text-lg font-semibold text-primary tracking-widest">AL-BAYYINAH</span>
          </div>
          <p className="text-foreground/85 max-w-2xl mx-auto leading-relaxed mb-4 text-balance">
            This site was made with love, care, and tenderness — in the hope it becomes a reason
            for one heart to find guidance, and a mercy for all who visit.
            <br />
            No reward, thanks, or praise is sought; may it remain after my death a continuing
            charity (Sadaqah Jāriyah) and a cause of guidance.
          </p>
          <p className="text-xs text-muted-foreground tracking-wider">Free to share · Made with love for humanity</p>
          <nav className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs">
            <a href="/privacy?lang=en" className="text-muted-foreground hover:text-gold transition">Privacy Policy</a>
            <span className="text-border">•</span>
            <a href="/terms?lang=en" className="text-muted-foreground hover:text-gold transition">Terms of Use</a>
            <span className="text-border">•</span>
            <Link to="/" className="text-muted-foreground hover:text-gold transition">العربية</Link>
          </nav>
        </div>
      </footer>
    </main>
  );
}
