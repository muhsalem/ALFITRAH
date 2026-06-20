type Lang = "ar" | "en";

const CONTENT = {
  ar: {
    eyebrow: "قبل أن تُسلم — أسئلتك الحقيقية",
    title: "ماذا يمنعك فعلًا؟",
    intro:
      "ليست هذه أسئلةً نظرية. هذه هي المخاوف التي تجعل النّاسَ يتردّدون لسنوات. سنجيب بصدق، بلا تجميل.",
    items: [
      {
        q: "هل سأخسر هويّتي وثقافتي؟",
        a: "لا. الإسلامُ دينٌ، لا قومية. تبقى عربيًا أو هنديًا أو أمريكيًا أو يابانيًا. لا تُغيّر اسمك، ولا لغتك، ولا طعامك (إلا ما حرّمه الله صراحة: الخمر والخنزير). الصحابةُ كانوا من ٣٠ ثقافة مختلفة — كلٌّ احتفظ بهويّته.",
      },
      {
        q: "هل سيُطلب منّي كره غير المسلمين؟",
        a: "لا. القرآن صريح: ﴿ لَا يَنْهَاكُمُ اللَّهُ عَنِ الَّذِينَ لَمْ يُقَاتِلُوكُمْ فِي الدِّينِ… أَن تَبَرُّوهُمْ وَتُقْسِطُوا إِلَيْهِمْ ﴾ [الممتحنة: ٨]. تُعامل الجميع بالعدل والإحسان، حتى من اختلف معك في الدين.",
      },
      {
        q: "أخاف ألّا أستطيع الالتزام بكل التكاليف…",
        a: "لن يُطلب منك ذلك دفعةً واحدة. الله يقول: ﴿ لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ﴾. ابدأ بالشهادة، ثم خطوة فخطوة. حتى الصحابة احتاجوا ٢٣ سنة ليتعلّموا كلّ شيء.",
      },
      {
        q: "ماذا لو شككت لاحقًا؟",
        a: "الشكّ ليس كفرًا — هو دعوةٌ للبحث. لو شككتَ، ارجع للقرآن، اسأل عالمًا موثوقًا، لا تكتم السؤال. الإيمانُ بالعقل أقوى من الإيمانِ بالعاطفة.",
      },
      {
        q: "هل ذنوبي الكبيرة ستُغفر فعلًا؟",
        a: "نعم — لحظة نطقك الشهادة بصدق. قال النبيُّ ﷺ: «الإسلام يَهْدِم ما كان قبله». لا اعتراف لكاهن، لا عقوبة دنيوية، لا فضيحة. صفحةٌ بيضاء جديدة.",
      },
      {
        q: "هل سأكون وحيدًا؟",
        a: "أبدًا. هناك ١.٩ مليار مسلم. ستجد مجتمعًا في أيّ مدينةٍ كبيرة. ونحن هنا — نُرسل لك مرشدًا (داعية) سرّيًا في أيّ بلد، يتحدّث لغتك.",
      },
      {
        q: "ماذا لو كنتُ مثليًا / أعيش علاقةً محرّمة؟",
        a: "تعالَ كما أنت. الله يقبل الجميع. لا أحد سيسألك عن ماضيك. ستتعلّم تدريجيًا ما يُحبّه الله، وتسعى إليه بقدرك. الإسلام رحلة، لا امتحان قبول.",
      },
      {
        q: "هل عليّ أن أتعلّم العربية؟",
        a: "لا، إلا قليلًا للصلاة (سور قصيرة، أقلّ من ٥ دقائق). كلّ القرآن مُترجم لأكثر من ١٠٠ لغة. تستطيع أن تفهم الإسلامَ كاملًا بلغتك.",
      },
      {
        q: "هل المسلمون الذين أراهم على التلفاز هم الإسلام؟",
        a: "لا. احكم على الإسلامِ من مصدره (القرآن والسنّة)، لا من تصرّفات بعض من ينتسبون إليه. هناك مليار وتسعمئة مليون — لا يمثّلهم خبرٌ واحد.",
      },
    ],
    cta: "أنا مستعد — اقرأ الشهادة",
    secondary: "ما زلتُ أستكشف",
  },
  en: {
    eyebrow: "BEFORE YOU CONVERT — YOUR REAL QUESTIONS",
    title: "What's really holding you back?",
    intro:
      "These aren't theoretical questions. These are the fears that keep people hesitating for years. We'll answer honestly, without sugar-coating.",
    items: [
      {
        q: "Will I lose my identity and culture?",
        a: "No. Islam is a religion, not a nationality. You remain Arab, Indian, American, or Japanese. You don't change your name, your language, or your food (except what God explicitly forbids: alcohol and pork). The Companions came from 30+ cultures — each kept their identity.",
      },
      {
        q: "Will I be asked to hate non-Muslims?",
        a: "No. The Qur'an is explicit: 'God does not forbid you from being kind and just toward those who have not fought you for your religion.' (60:8). You treat everyone with fairness and kindness, even those who disagree with you in faith.",
      },
      {
        q: "I'm afraid I can't keep all the obligations…",
        a: "You won't be asked to, all at once. God says: 'God does not burden a soul beyond its capacity.' Start with the Shahada, then step by step. Even the Companions needed 23 years to learn everything.",
      },
      {
        q: "What if I doubt later?",
        a: "Doubt is not disbelief — it's an invitation to investigate. If you doubt, return to the Qur'an, ask a trustworthy scholar, don't suppress the question. Faith built on reason is stronger than faith built on emotion.",
      },
      {
        q: "Will my major sins really be forgiven?",
        a: "Yes — the moment you sincerely declare the Shahada. The Prophet ﷺ said: 'Islam wipes out what came before it.' No confession to a priest, no earthly punishment, no scandal. A clean white page.",
      },
      {
        q: "Will I be alone?",
        a: "Never. There are 1.9 billion Muslims. You'll find a community in any large city. And we're here — we'll connect you privately with a mentor in any country, who speaks your language.",
      },
      {
        q: "What if I'm gay / in a forbidden relationship?",
        a: "Come as you are. God accepts everyone. No one will interrogate your past. You'll gradually learn what God loves and strive toward it at your own pace. Islam is a journey, not an entrance exam.",
      },
      {
        q: "Do I have to learn Arabic?",
        a: "No, except a little for prayer (short surahs, under 5 minutes). The entire Qur'an is translated into 100+ languages. You can fully understand Islam in your own language.",
      },
      {
        q: "Are the Muslims I see on TV representative of Islam?",
        a: "No. Judge Islam by its source (Qur'an and Sunnah), not by the actions of some who claim it. There are 1.9 billion of them — no single news story represents them.",
      },
    ],
    cta: "I'm ready — Read the Shahada",
    secondary: "I'm still exploring",
  },
} as const;

export function PreConversionFAQ({ lang = "ar" }: { lang?: Lang }) {
  const isAr = lang === "ar";
  const c = CONTENT[lang];
  return (
    <section
      id="pre-faq"
      dir={isAr ? "rtl" : "ltr"}
      className="py-24 md:py-32 px-6 bg-secondary/40"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">
            {c.eyebrow}
          </div>
          <h2
            className={`text-3xl md:text-5xl font-bold text-primary mb-4 text-balance ${
              isAr ? "font-arabic" : "font-display"
            }`}
          >
            {c.title}
          </h2>
          <p
            className={`text-foreground/75 max-w-2xl mx-auto leading-loose ${
              isAr ? "font-arabic text-lg" : ""
            }`}
          >
            {c.intro}
          </p>
          <div className="mx-auto mt-6 h-px w-24 bg-gold-gradient" />
        </div>

        <div className="space-y-4">
          {c.items.map((d) => (
            <details
              key={d.q}
              className="group rounded-2xl border border-border/60 bg-background hover:border-gold/40 transition-colors overflow-hidden"
            >
              <summary className="cursor-pointer list-none p-6 md:p-7 flex items-start justify-between gap-6">
                <h3
                  className={`text-lg md:text-xl font-bold text-primary ${
                    isAr ? "font-arabic" : "font-display"
                  }`}
                >
                  {d.q}
                </h3>
                <span className="shrink-0 w-9 h-9 rounded-full bg-secondary flex items-center justify-center text-primary group-open:bg-gold-gradient group-open:rotate-45 transition-all">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </summary>
              <div
                className={`px-6 md:px-7 pb-7 pt-2 text-foreground/85 leading-loose border-t border-border/40 ${
                  isAr ? "font-arabic text-base md:text-lg" : ""
                }`}
              >
                {d.a}
              </div>
            </details>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a
            href="#shahada"
            className={`inline-flex px-7 py-3.5 rounded-full bg-gold-gradient text-white font-semibold hover:shadow-glow transition ${
              isAr ? "font-arabic" : ""
            }`}
          >
            {c.cta} →
          </a>
          <a
            href="#explore"
            className={`inline-flex px-7 py-3.5 rounded-full border border-border/80 text-foreground hover:border-gold/60 hover:text-gold transition ${
              isAr ? "font-arabic" : ""
            }`}
          >
            {c.secondary}
          </a>
        </div>
      </div>
    </section>
  );
}
