export function DeepDoubts({ lang }: { lang: "ar" | "en" }) {
  const isAr = lang === "ar";

  const items = isAr
    ? [
        {
          q: "إذا كان الله موجودًا، فلماذا الشرّ والمعاناة؟",
          a: "الدنيا دارُ ابتلاء لا دارُ جزاء. الشرّ نوعان: شرٌّ من اختيار الإنسان (الحروب، الظلم) — وهذا اختبارٌ لحرّيّتنا. وشرٌّ كوني (الزلازل، المرض) — وفيه رفعةُ درجات وكفّارة. والميزانُ الكامل يكون في الآخرة، لا في لحظةٍ من العمر. ﴿ الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا ﴾.",
        },
        {
          q: "هل القرآن يتفق مع العلم الحديث؟",
          a: "القرآن ليس كتابَ علومٍ تجريبية، لكنّه ذكر إشاراتٍ كونيةً لم تُعرف إلا حديثًا: مراحل الجنين (المؤمنون ١٢-١٤)، توسّع الكون (الذاريات ٤٧)، الحاجز بين البحرين (الرحمن ١٩-٢٠)، أصل الحياة من الماء (الأنبياء ٣٠)، الجبال أوتاد (النبأ ٧). أنزله أُمّيٌّ في صحراء قبل ١٤٠٠ سنة.",
        },
        {
          q: "لماذا تعدّد زوجات النبيّ ﷺ؟",
          a: "النبيّ ﷺ تزوّج خديجة وحدها ٢٥ سنة حتى ماتت — وهو في عزّ الشباب. ثم تزوّج بعد الخمسين لأسبابٍ تشريعية وسياسية: حمايةُ الأرامل (سودة، حفصة، أمّ سلمة)، تحالفٌ قبائلي (جويرية، صفية)، نقلُ السنّة من البيت (عائشة)، وتطبيقُ تشريع (زينب بنت جحش). ليست شهوة — بل رسالة.",
        },
        {
          q: "زواج النبيّ ﷺ من عائشة — كيف نفهمه؟",
          a: "في القرن السابع، الزواجُ المبكر كان عُرفًا عالميًا (في أوروبا والهند والصين). الفقهاء يشترطون البلوغ والرضا والقدرة. عائشة كانت أعلمَ نساء الأمّة، ونقلت ٢٢١٠ أحاديث، وعاشت حياةً كاملةً تشهد لها بالاحترام. الحُكمُ على الماضي بمعايير الحاضر خطأٌ منهجيٌّ.",
        },
        {
          q: "ما حكم الجهاد؟ وهل هو حربٌ على غير المسلمين؟",
          a: "الجهادُ في الإسلام له شروطٌ صارمة: إعلانٌ من وليّ الأمر، حمايةُ غير المقاتلين (نساء، أطفال، شيوخ، رهبان)، حُرمةُ قطع الأشجار وقتل الحيوان. ﴿ وَقَاتِلُوا فِي سَبِيلِ اللَّهِ الَّذِينَ يُقَاتِلُونَكُمْ وَلَا تَعْتَدُوا ﴾. الجهادُ دفاعٌ عن المظلومين، لا فرضٌ للدين.",
        },
        {
          q: "العبودية في الإسلام؟",
          a: "الإسلامُ وجد العبودية في كلّ العالم، فأغلق أبوابها تدريجيًا: حرّم استرقاق الأحرار، جعل تحرير العبد كفّارةً لكثير من الذنوب، أوجب إطعامهم وكسوتهم كأهل البيت، وقال ﷺ: «من قتل عبده قتلناه». الهدف: تجفيفٌ كاملٌ للظاهرة — وقد تحقّق.",
        },
        {
          q: "حدّ الردّة — لماذا؟",
          a: "الإسلامُ لا يُكره أحدًا على الدخول ﴿ لَا إِكْرَاهَ فِي الدِّينِ ﴾. أما حدّ الردّة (عند جمهور الفقهاء) فمحلّه من يُعلن خروجه ويُحارب الدولة (خيانةٌ عظمى، مثل كل الدول). الجمهور المعاصر يربطه بالمحاربة، لا بمجرّد تغيير القناعة الشخصية في صمت.",
        },
        {
          q: "ما الذي يحدث بعد الموت؟",
          a: "البرزخ (انتظار)، ثم البعث، الحشر، الحساب، الميزان، الصراط — ثم الجنة (نعيمٌ أبديّ) أو النار (لمن أصرّ على الكفر). الجنّةُ فيها ما لا عينٌ رأت ولا أذنٌ سمعت — وأعلاها رؤيةُ الله ﷻ. والنار يخرجُ منها كلُّ من في قلبه ذرّةُ إيمان.",
        },
        {
          q: "لماذا الإسلام لا اليهودية أو المسيحية أو البوذية؟",
          a: "الإسلام لا يُلغي ما قبله — بل يُكمله. هو دينُ كلّ الأنبياء: إبراهيمَ وموسى وعيسى. اليهوديةُ والمسيحيةُ تعرّضتا للتحريف (يعترف بذلك علماؤها). البوذيةُ نظامٌ أخلاقيٌّ بلا إلهٍ خالق. الإسلام: توحيدٌ خالص + كتابٌ محفوظ + شريعةٌ شاملة + رحمةٌ للعالمين.",
        },
        {
          q: "ما الدليلُ العقليّ على وجود الله؟",
          a: "ثلاثة براهين: ١) دليلُ الحدوث: كلُّ ما بدأ له بدايةٌ يحتاج موجِدًا — والكونُ بدأ (نظرية الانفجار العظيم). ٢) دليلُ الإحكام: الدقّةُ في ثوابت الكون (لو تغيّرت بنسبةٍ ضئيلة لما وُجدت حياة). ٣) دليلُ الفطرة: كلُّ إنسانٍ يشعر في عُمقه بوجود خالق. الإلحاد يحتاج إيمانًا أكبر من الإيمان.",
        },
      ]
    : [
        {
          q: "If God exists, why is there evil and suffering?",
          a: "This life is a test, not a final reward. Evil is twofold: human-caused (war, injustice) which tests our free will, and natural (disease, disasters) which raises ranks and atones for sins. Final balance comes in the Hereafter — not within one fleeting lifetime. 'He created death and life to test which of you is best in deed' (Qur'an 67:2).",
        },
        {
          q: "Does the Qur'an agree with modern science?",
          a: "The Qur'an isn't a science textbook, but it references phenomena unknown 1400 years ago: embryology (23:12-14), the expansion of the universe (51:47), the barrier between fresh and salt water (55:19-20), water as origin of life (21:30), mountains as pegs (78:7). Revealed to an unlettered man in the desert.",
        },
        {
          q: "Why did the Prophet ﷺ have multiple wives?",
          a: "He spent 25 years monogamously with Khadijah until her death — through his prime. After 50, his marriages had specific purposes: protecting widows (Sawda, Hafsa, Umm Salama), tribal alliances (Juwayriya, Safiyya), preserving Sunnah from the home (Aisha), and abolishing the adopted-son taboo (Zaynab bint Jahsh). Mission, not desire.",
        },
        {
          q: "The Prophet ﷺ marrying Aisha — how should we understand it?",
          a: "In the 7th century, early marriage was a global norm (Europe, India, China). Jurists required physical maturity, consent, and capability. Aisha became one of the greatest scholars of the Ummah, narrating 2,210 hadiths and living a full, deeply respected life. Judging the past by today's lens alone is a methodological error.",
        },
        {
          q: "What is jihad? Is it war on non-Muslims?",
          a: "Jihad has strict rules: declared by lawful authority, protection of non-combatants (women, children, elderly, monks), prohibition of cutting trees or killing animals. 'Fight in the way of Allah those who fight you, and do not transgress' (2:190). It is defense of the oppressed — never forced conversion.",
        },
        {
          q: "Slavery in Islam?",
          a: "Islam found slavery worldwide and closed its doors gradually: forbade enslaving free people, made freeing slaves an atonement for many sins, required feeding/clothing them as family. 'Whoever kills his slave, we will kill him' (Hadith). The goal was full elimination — and it was achieved.",
        },
        {
          q: "Apostasy — what's the ruling?",
          a: "Islam does not force anyone in: 'No compulsion in religion' (2:256). The classical ruling on apostasy applied to those who publicly defected AND waged war on the state — a treasonous act in any nation. Contemporary scholars largely tie it to active hostility, not silent personal conviction change.",
        },
        {
          q: "What happens after death?",
          a: "Barzakh (the in-between), then Resurrection, Gathering, Reckoning, the Scale, the Path — then Paradise (eternal bliss) or Hell (for those who rejected truth knowingly). Paradise contains 'what no eye has seen' — its highest reward: seeing Allah. Anyone with an atom of faith eventually leaves Hell.",
        },
        {
          q: "Why Islam, not Judaism, Christianity, or Buddhism?",
          a: "Islam does not cancel what came before — it completes it. It is the religion of all the prophets: Abraham, Moses, Jesus. Judaism and Christianity faced textual changes (their own scholars acknowledge it). Buddhism is an ethical system without a Creator. Islam: pure monotheism + preserved scripture + comprehensive law + mercy to all worlds.",
        },
        {
          q: "What is the rational proof for God?",
          a: "Three arguments: (1) Contingency — everything with a beginning needs a cause; the universe began (Big Bang). (2) Fine-tuning — cosmic constants so precise that tiny shifts would forbid life. (3) Fitra — every human senses a Creator deep within. Atheism requires more faith than faith itself.",
        },
      ];

  return (
    <section id="deep-doubts" className="py-24 md:py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">DEEP ANSWERS</div>
          <h2 className={`text-4xl md:text-6xl font-bold text-primary text-balance ${isAr ? "font-arabic" : "font-display"}`}>
            {isAr ? "أكبر ١٠ شُبهات — إجاباتٌ متعمّقة" : "Top 10 Doubts — Deep Answers"}
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto" dir={isAr ? "rtl" : "ltr"}>
            {isAr
              ? "ردودٌ مبنيّة على القرآن والسنّة الصحيحة وأقوال جمهور العلماء — بأسلوبٍ هادئ يحترم عقلك."
              : "Grounded in Qur'an, authentic Sunnah, and mainstream scholarship — calm answers that respect your mind."}
          </p>
          <div className="mx-auto mt-6 h-px w-24 bg-gold-gradient" />
        </div>

        <div className="space-y-4">
          {items.map((d, i) => (
            <details key={i} className="group rounded-2xl border border-border/60 bg-card hover:border-gold/40 transition-colors overflow-hidden">
              <summary className="cursor-pointer list-none p-7 flex items-start justify-between gap-6">
                <h3 className={`text-lg md:text-xl font-bold text-primary ${isAr ? "font-arabic" : "font-display"}`}>
                  <span className="text-gold mr-2">{String(i + 1).padStart(2, "0")}.</span>
                  {d.q}
                </h3>
                <span className="shrink-0 w-9 h-9 rounded-full bg-secondary flex items-center justify-center text-primary group-open:bg-gold-gradient group-open:rotate-45 transition-all">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14" /></svg>
                </span>
              </summary>
              <div className={`px-7 pb-7 pt-2 leading-loose text-foreground/85 border-t border-border/40 ${isAr ? "font-arabic text-lg" : "text-base"}`}>
                {d.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
