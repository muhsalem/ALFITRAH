type Lang = "ar" | "en";

type Story = {
  name: string;
  from: string;
  age?: string;
  quoteAr: string;
  quoteEn: string;
  initial: string;
};

const STORIES: Story[] = [
  {
    name: "Yusuf (fictional character)",
    from: "USA — former Christian preacher",
    age: "Illustrative example",
    initial: "Y",
    quoteAr:
      "كنتُ قسًّا أُبشّر بالمسيح، ثم اكتشفت أن عيسى نفسه دعا إلى عبادة الله وحده. أسلمتُ، فوجدتُ السلام الذي بحثتُ عنه طوال حياتي.",
    quoteEn:
      "I was a preacher of Christ. Then I realized Jesus himself called to worship God alone. I embraced Islam — and finally found the peace I had searched for all my life.",
  },
  {
    name: "Maryam (Sarah)",
    from: "UK — former atheist",
    age: "Age 27",
    initial: "M",
    quoteAr:
      "لم أكن أؤمن بشيء. قرأت القرآن لأنتقده، فإذا به يقرؤني. كل آية كانت تُجيب على سؤال في صدري لم أُخبر به أحدًا.",
    quoteEn:
      "I believed in nothing. I read the Qur'an to critique it — and instead, it read me. Every verse answered a question I had never spoken aloud.",
  },
  {
    name: "Abdullah (Daniel)",
    from: "Germany — former Catholic",
    age: "Age 34",
    initial: "A",
    quoteAr:
      "كنت أُحب الله، لكنني لم أفهم الثالوث أبدًا. الإسلام أعطاني توحيدًا نقيًا، بسيطًا، يستريح إليه العقل والقلب.",
    quoteEn:
      "I loved God, but I never understood the Trinity. Islam gave me a pure, simple monotheism — one that both my mind and my heart could rest in.",
  },
  {
    name: "Khadijah (Lisa)",
    from: "Canada — former feminist",
    age: "Age 29",
    initial: "K",
    quoteAr:
      "ظننتُ أن الإسلام يقمع المرأة، حتى التقيتُ بمسلمات أقوياء، متعلّمات، كريمات. الحجاب لم يُقيّدني — بل حرّرني من نظرات العالم.",
    quoteEn:
      "I thought Islam oppressed women — until I met Muslim women who were strong, educated, dignified. The hijab didn't restrict me; it freed me from the world's gaze.",
  },
  {
    name: "Ibrahim (Hiroshi)",
    from: "Japan — former Buddhist",
    age: "Age 41",
    initial: "I",
    quoteAr:
      "بحثتُ عن الحقيقة في الزِّن والتأمل سنوات، ثم وجدتُها في سجدةٍ واحدة لله الواحد.",
    quoteEn:
      "I sought truth in Zen and meditation for years. I found it in a single prostration to the One God.",
  },
];

export function Stories({ lang = "ar" }: { lang?: Lang }) {
  const isAr = lang === "ar";
  return (
    <section id="stories" className="relative py-24 md:py-32 px-6 arabesque">
      <div className="max-w-6xl mx-auto">
        <div className="mb-14 text-center">
          <div className="inline-block text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">
            FICTIONAL ILLUSTRATIONS
          </div>
          <h2 className="font-arabic text-4xl md:text-6xl font-bold text-primary mb-3 text-balance">
            {isAr ? "قصص تخيّلية للتوضيح" : "Fictional stories for illustration"}
          </h2>
          <p className="text-sm md:text-base text-muted-foreground tracking-wide" dir="ltr">
            {isAr
              ? "شخصيات وأحداث تخيّلية؛ ليست شهادات حقيقية ولا وعودًا بتجربة مماثلة."
              : "Fictional characters and events, not real testimonials or promises of the same experience."}
          </p>
          <div className="mx-auto mt-6 h-px w-24 bg-gold-gradient" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {STORIES.map((s) => (
            <article
              key={s.name}
              className="group relative bg-card border border-border/60 rounded-2xl p-7 hover:border-gold/50 hover:shadow-elegant transition-all duration-500"
            >
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-12 rounded-full bg-gold-gradient flex items-center justify-center font-display text-primary text-lg font-bold shrink-0">
                  {s.initial}
                </div>
                <div dir="ltr" className="text-left">
                  <div className="font-display text-base font-semibold text-primary">{s.name}</div>
                  <div className="text-xs text-muted-foreground">{s.from}</div>
                  {s.age && <div className="text-[10px] text-gold tracking-widest mt-0.5">{s.age}</div>}
                </div>
              </div>
              <p className="font-arabic text-base leading-loose text-foreground/90 mb-4">
                «{s.quoteAr}»
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed border-t border-border/40 pt-3 italic" dir="ltr">
                "{s.quoteEn}"
              </p>
            </article>
          ))}
        </div>

        <p className="text-center text-xs text-muted-foreground mt-10 max-w-2xl mx-auto" dir="ltr">
          These stories and quotations are fictional, not attributed to real people.
        </p>
      </div>
    </section>
  );
}
