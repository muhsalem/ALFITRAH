import { useRef, useState } from "react";
import { Play, Pause, BookOpen, ExternalLink, ShieldCheck } from "lucide-react";
import { Citation } from "@/components/site/Citation";

type Hadith = {
  id: string;
  source: "Bukhari" | "Muslim";
  numberAr: string;
  numberEn: string;
  arabic: string;
  english: string;
  audio?: string;
  topicAr: string;
  topicEn: string;
  // Documentation
  collectionAr: string;
  collectionEn: string;
  number: string;
  gradeAr: string;
  gradeEn: string;
  narratorAr: string;
  narratorEn: string;
  sunnahUrl: string;
};

const BUK = { collectionAr: "صحيح البخاري", collectionEn: "Sahih al-Bukhari", gradeAr: "صحيح — متفق عليه", gradeEn: "Sahih (authentic)" };
const MUS = { collectionAr: "صحيح مسلم", collectionEn: "Sahih Muslim", gradeAr: "صحيح", gradeEn: "Sahih (authentic)" };
const ADAB = { collectionAr: "الأدب المفرد للبخاري", collectionEn: "Al-Adab al-Mufrad (Bukhari)", gradeAr: "حسن", gradeEn: "Hasan (good)" };

const HADITHS: Hadith[] = [
  {
    id: "niyyah", source: "Bukhari", numberAr: "البخاري ١", numberEn: "Bukhari 1",
    topicAr: "النيّة", topicEn: "Intention",
    arabic: "إنّما الأعمالُ بالنيّاتِ، وإنّما لكلِّ امرئٍ ما نوى. فمن كانت هجرتُهُ إلى اللهِ ورسولِه، فهجرتُهُ إلى اللهِ ورسولِه. ومن كانت هجرتُهُ لدنيا يُصيبُها أو امرأةٍ ينكِحُها، فهجرتُهُ إلى ما هاجرَ إليه.",
    english: "Actions are judged by intentions; every person will be rewarded according to what they intended.",
    ...BUK, number: "1", narratorAr: "عمر بن الخطاب رضي الله عنه", narratorEn: "Narrated by ʿUmar ibn al-Khaṭṭāb", sunnahUrl: "https://sunnah.com/bukhari:1",
  },
  {
    id: "iman", source: "Bukhari", numberAr: "البخاري ١٣", numberEn: "Bukhari 13",
    topicAr: "حقيقة الإيمان", topicEn: "True faith",
    arabic: "لا يؤمنُ أحدُكم حتى يُحِبَّ لأخيهِ ما يُحِبُّ لنفسِه.",
    english: "None of you truly believes until he loves for his brother what he loves for himself.",
    ...BUK, number: "13", narratorAr: "أنس بن مالك رضي الله عنه", narratorEn: "Narrated by Anas ibn Mālik", sunnahUrl: "https://sunnah.com/bukhari:13",
  },
  {
    id: "ihsan", source: "Muslim", numberAr: "مسلم ٨", numberEn: "Muslim 8",
    topicAr: "الإحسان", topicEn: "Ihsan — Excellence",
    arabic: "الإحسانُ أن تَعبدَ اللهَ كأنّك تراه، فإن لم تكن تراه فإنّه يراك.",
    english: "Ihsan is to worship Allah as if you see Him; and if you cannot see Him, then truly He sees you.",
    ...MUS, number: "8", narratorAr: "عمر بن الخطاب رضي الله عنه (حديث جبريل)", narratorEn: "Narrated by ʿUmar (Hadith of Jibrīl)", sunnahUrl: "https://sunnah.com/muslim:8",
  },
  {
    id: "mercy", source: "Bukhari", numberAr: "البخاري ٦٠١١", numberEn: "Bukhari 6011",
    topicAr: "الرحمة", topicEn: "Mercy",
    arabic: "مَثَلُ المؤمنينَ في توادِّهم وتراحُمِهم وتعاطُفِهم، مَثَلُ الجسدِ الواحد، إذا اشتكى منه عضوٌ تداعى له سائرُ الجسدِ بالسهرِ والحُمَّى.",
    english: "The likeness of believers in their mutual love, mercy, and compassion is like a single body.",
    ...BUK, number: "6011", narratorAr: "النعمان بن بشير رضي الله عنه", narratorEn: "Narrated by al-Nuʿmān ibn Bashīr", sunnahUrl: "https://sunnah.com/bukhari:6011",
  },
  {
    id: "smile", source: "Bukhari", numberAr: "الأدب المفرد ٨٩١", numberEn: "Adab al-Mufrad 891",
    topicAr: "البِشر والابتسامة", topicEn: "A smile is charity",
    arabic: "تبسُّمُكَ في وجهِ أخيكَ لكَ صدقة.",
    english: "Your smile to your brother is a charity.",
    ...ADAB, number: "891", narratorAr: "أبو ذرّ رضي الله عنه (الترمذي ١٩٥٦ — حسن)", narratorEn: "Narrated by Abū Dharr (also Tirmidhī 1956 — Hasan)", sunnahUrl: "https://sunnah.com/tirmidhi:1956",
  },
  {
    id: "speak-good", source: "Bukhari", numberAr: "البخاري ٦٠١٨", numberEn: "Bukhari 6018",
    topicAr: "اللسان", topicEn: "The tongue",
    arabic: "من كان يؤمنُ باللهِ واليومِ الآخرِ فليقُل خيرًا أو ليصمُت.",
    english: "Whoever believes in Allah and the Last Day, let him speak good or remain silent.",
    ...BUK, number: "6018", narratorAr: "أبو هريرة رضي الله عنه", narratorEn: "Narrated by Abū Hurayrah", sunnahUrl: "https://sunnah.com/bukhari:6018",
  },
  {
    id: "best", source: "Bukhari", numberAr: "البخاري ٦٠٢٩", numberEn: "Bukhari 6029",
    topicAr: "خير الناس", topicEn: "Best of people",
    arabic: "خيرُكم أحسنُكم خُلقًا.",
    english: "The best among you are those with the best character.",
    ...BUK, number: "6029", narratorAr: "عبد الله بن عمرو رضي الله عنهما", narratorEn: "Narrated by ʿAbd Allāh ibn ʿAmr", sunnahUrl: "https://sunnah.com/bukhari:6029",
  },
  {
    id: "neighbor", source: "Muslim", numberAr: "مسلم ٤٧", numberEn: "Muslim 47",
    topicAr: "الجار", topicEn: "The neighbor",
    arabic: "من كان يؤمنُ باللهِ واليومِ الآخرِ فليُكرِم جارَه. ومن كان يؤمنُ باللهِ واليومِ الآخرِ فليُكرِم ضيفَه.",
    english: "Whoever believes in Allah and the Last Day, let him honor his neighbor and his guest.",
    ...MUS, number: "47", narratorAr: "أبو هريرة رضي الله عنه", narratorEn: "Narrated by Abū Hurayrah", sunnahUrl: "https://sunnah.com/muslim:47",
  },
];

export function HadithSection({ lang = "ar" }: { lang?: "ar" | "en" }) {
  const [active, setActive] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "Bukhari" | "Muslim">("all");
  const audios = useRef<Record<string, HTMLAudioElement | null>>({});

  function toggle(h: Hadith) {
    if (!h.audio) return;
    const el = audios.current[h.id];
    if (!el) return;
    Object.entries(audios.current).forEach(([id, a]) => {
      if (a && id !== h.id) {
        a.pause();
        a.currentTime = 0;
      }
    });
    if (active === h.id) {
      el.pause();
      setActive(null);
    } else {
      el.play();
      setActive(h.id);
    }
  }

  const list = HADITHS.filter((h) => filter === "all" || h.source === filter);

  const title = lang === "ar" ? "كلامُ الرسول ﷺ" : "Words of the Prophet ﷺ";
  const sub =
    lang === "ar"
      ? "من صحيحَي البخاري ومسلم — أصحُّ كتابَين بعد القرآن"
      : "From Ṣaḥīḥ al-Bukhārī and Ṣaḥīḥ Muslim — the two most authentic books after the Qur'an";

  return (
    <section id="hadith" className="py-24 md:py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">
            HADITH
          </div>
          <h2
            className={`text-4xl md:text-5xl font-bold text-primary mb-3 text-balance ${
              lang === "ar" ? "font-arabic" : "font-display"
            }`}
          >
            {title}
          </h2>
          <p className="text-sm text-muted-foreground" dir={lang === "ar" ? "rtl" : "ltr"}>
            {sub}
          </p>
          <div className="mx-auto mt-6 h-px w-24 bg-gold-gradient" />
        </div>

        {/* Filter */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex rounded-full border border-border/60 bg-background p-1 text-sm">
            {(["all", "Bukhari", "Muslim"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-full transition ${
                  filter === f ? "bg-gold-gradient text-primary font-semibold" : "text-foreground/70"
                }`}
              >
                {f === "all" ? (lang === "ar" ? "الكل" : "All") : f === "Bukhari" ? (lang === "ar" ? "البخاري" : "Bukhari") : (lang === "ar" ? "مسلم" : "Muslim")}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {list.map((h) => {
            const playing = active === h.id;
            return (
              <article
                key={h.id}
                className="rounded-2xl border border-border/60 bg-card p-6 md:p-7 hover:border-gold/40 transition-colors"
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="text-[10px] tracking-[0.3em] font-display text-gold uppercase">
                      {lang === "ar" ? h.topicAr : h.topicEn}
                    </div>
                    <div className="font-arabic text-lg text-primary mt-1 flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald" />
                      {lang === "ar" ? h.numberAr : h.numberEn}
                    </div>
                  </div>
                  {h.audio && (
                    <button
                      onClick={() => toggle(h)}
                      aria-label={playing ? "Pause" : "Play"}
                      className="shrink-0 w-11 h-11 rounded-full bg-gold-gradient text-primary flex items-center justify-center hover:shadow-glow transition"
                    >
                      {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                    </button>
                  )}
                </div>
                <p className="font-arabic text-xl md:text-2xl text-primary leading-[2.2] text-right" dir="rtl">
                  «{h.arabic}»
                </p>
                <p className="text-sm md:text-base text-foreground/75 leading-relaxed mt-4 italic border-t border-border/40 pt-4" dir="ltr">
                  “{h.english}”
                </p>
                <div className="mt-4 pt-4 border-t border-border/40">
                  <Citation
                    type="hadith"
                    lang={lang}
                    collectionAr={h.collectionAr}
                    collectionEn={h.collectionEn}
                    number={h.number}
                    gradeAr={h.gradeAr}
                    gradeEn={h.gradeEn}
                    narratorAr={h.narratorAr}
                    narratorEn={h.narratorEn}
                    url={h.sunnahUrl}
                  />
                </div>
                {h.audio && (
                  <audio
                    ref={(el) => {
                      audios.current[h.id] = el;
                    }}
                    src={h.audio}
                    onEnded={() => setActive(null)}
                    preload="none"
                  />
                )}
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a
            href="https://sunnah.com/bukhari"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-gradient text-emerald-foreground text-sm font-semibold hover:scale-[1.02] transition"
          >
            <BookOpen className="w-4 h-4" />
            {lang === "ar" ? "صحيح البخاري كاملًا" : "Read Sahih al-Bukhari"}
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href="https://sunnah.com/muslim"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-gradient text-emerald-foreground text-sm font-semibold hover:scale-[1.02] transition"
          >
            <BookOpen className="w-4 h-4" />
            {lang === "ar" ? "صحيح مسلم كاملًا" : "Read Sahih Muslim"}
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href="https://sunnah.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border text-sm hover:border-gold/60 transition"
          >
            sunnah.com
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </section>
  );
}
