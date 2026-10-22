type Lang = "ar" | "en";

const CONTENT = {
  ar: {
    eyebrow: "بعد الشهادة — مخاوفك الحقيقية",
    title: "ماذا سيحدث بعد أن أُسلم؟",
    intro:
      "هذه مخاوف صادقة، لا نهرب منها. الإسلام لا يطلب منك أن تُنكر حياتك — بل أن تُكمِلها بمعنى.",
    items: [
      {
        q: "عائلتي… ماذا أقول لهم؟",
        a: "لستَ مُلزَمًا بإعلان إسلامك فورًا. الله يعلم ما في قلبك. ابدأ بتغيير نفسك بهدوء، وأحسِن إلى والديك أكثر من قبل — حتى لو كانا على دينٍ آخر. القرآن يأمرك ببرّهما حتى لو لم يكونا مسلمَين.",
      },
      {
        q: "عملي وأصدقائي…",
        a: "تستطيع أن تحتفظ بعملك وأصدقائك. الإسلام يطلب الصدق والأمانة فقط — وهذا يجعلك أفضل في عملك. لا حاجة لتغيير اسمك، أو ملابسك دفعةً واحدة. الخطوات الصغيرة المستمرة أحبّ إلى الله من القفزات.",
      },
      {
        q: "زواجي وشريك حياتي…",
        a: "إن كان شريكُك من أهل الكتاب (مسيحي/يهودي)، فالزواج صحيح للرجل المسلم. إن كانت الزوجة هي التي أسلمت، هناك تفصيلٌ لطيفٌ يستحق استشارة عالم — لا قرار متعجل، ولا انفصال مباشر.",
      },
      {
        q: "ماضيّ مليء بالأخطاء…",
        a: "﴿ قُل يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَى أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ ﴾. لحظة نطقك الشهادة بصدق، يُمحى كلّ ما سبق — كأنّك وُلدت من جديد. لا اعتراف لكاهن، لا عقوبة، لا فضيحة.",
      },
      {
        q: "لا أعرف كيف أصلّي…",
        a: "صلِّ الصلوات الخمس من اليوم بما تستطيع: كبّر «الله أكبر»، ومن لم يحفظ الفاتحة يقول في موضعها: «سبحان الله، والحمد لله، ولا إله إلا الله، والله أكبر» (رواه أبو داود). وفي الأثناء تعلّم خطوةً كلّ يوم: الوضوء، ثم الفاتحة، ثم صفة الصلاة كاملة. لن يحاسبك الله على ما لم تعلم — بل على ما تعلّمته ولم تعمل به.",
      },
      {
        q: "إذا تراجعتُ بعد أيام…",
        a: "أنت إنسان. الإيمان يرتفع ويهبط. الشيطان سيحاول. ما يهمّ: لا تقطع الحبل. عُد إلى الله ولو بعد ألف زلّة — هو يفرح بتوبتك أكثر مما تتخيّل (حديث صحيح).",
      },
    ],
    cta: "تحدّث مع داعيةٍ سرّيًا",
  },
  en: {
    eyebrow: "AFTER SHAHADA — YOUR REAL FEARS",
    title: "What happens after I become Muslim?",
    intro:
      "These are honest fears — and we won't dodge them. Islam doesn't ask you to erase your life. It asks you to fill it with meaning.",
    items: [
      {
        q: "My family… what do I tell them?",
        a: "You don't have to announce it immediately. God knows your heart. Start by quietly changing yourself and being kinder to your parents than ever — even if they follow another faith. The Qur'an commands you to honor them regardless of their religion.",
      },
      {
        q: "My job and my friends…",
        a: "You can keep both. Islam only asks for honesty and integrity — which makes you better at work. You don't need to change your name or your clothes overnight. Small, steady steps are more beloved to God than dramatic leaps.",
      },
      {
        q: "My spouse, my partner…",
        a: "If your spouse is Christian or Jewish, the marriage of a Muslim man is valid. If a wife embraces Islam, there's a gentle scholarly process — no rushed decisions, no instant separation. Ask a trusted scholar before acting.",
      },
      {
        q: "My past is full of mistakes…",
        a: "‘Say: O My servants who have wronged themselves — do not despair of God's mercy.’ (Qur'an 39:53). The moment you sincerely declare the Shahada, everything before is erased — as if you were born again. No confession to a priest, no punishment, no shame.",
      },
      {
        q: "I don't know how to pray…",
        a: "Pray the five daily prayers from today as best you can: say 'Allahu Akbar', and if you haven't memorized Al-Fatihah yet, say in its place 'Subhan Allah, al-hamdu lillah, la ilaha illa Allah, Allahu akbar' (Abu Dawud). Meanwhile learn one step a day: wudu, then Al-Fatihah, then the full prayer. God won't hold you accountable for what you don't yet know — only for what you learned and ignored.",
      },
      {
        q: "What if I slip back after a few days?",
        a: "You're human. Faith rises and falls. Satan will try. What matters: never cut the rope. Return to God after a thousand stumbles — He rejoices at your repentance more than you can imagine (authentic hadith).",
      },
    ],
    cta: "Talk to a mentor privately",
  },
} as const;

export function AfterShahada({ lang = "ar" }: { lang?: Lang }) {
  const isAr = lang === "ar";
  const c = CONTENT[lang];
  return (
    <section
      id="after-shahada"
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

        <div className="mt-10 text-center">
          <a
            href="#live"
            className={`inline-flex px-7 py-3.5 rounded-full bg-gold-gradient text-primary font-semibold hover:shadow-glow transition ${
              isAr ? "font-arabic" : ""
            }`}
          >
            {c.cta} →
          </a>
        </div>
      </div>
    </section>
  );
}
