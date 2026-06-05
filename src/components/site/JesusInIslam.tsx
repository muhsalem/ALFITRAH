export function JesusInIslam({ lang = "ar" }: { lang?: "ar" | "en" }) {
  const isAr = lang === "ar";

  const points = isAr
    ? [
        { t: "نبيٌّ عظيمٌ من أُولي العزم", b: "عيسى ابن مريم ﷺ نبيٌّ كريم، نؤمن به وبأمّه الصدّيقة، ولا يصحّ إيمانُ مسلمٍ إلا بتعظيمه." },
        { t: "وُلد بمعجزةٍ من غير أب", b: "﴿ إِنَّ مَثَلَ عِيسَىٰ عِندَ اللَّهِ كَمَثَلِ آدَمَ ﴾ — الله الذي خلق آدمَ بلا أبٍ ولا أمّ، قادرٌ أن يخلق عيسى بلا أب." },
        { t: "تكلّم في المهد", b: "﴿ قَالَ إِنِّي عَبْدُ اللَّهِ آتَانِيَ الْكِتَابَ وَجَعَلَنِي نَبِيًّا ﴾ — أوّل كلماته: أنا عبدُ الله، لا ابنُ الله." },
        { t: "لم يُصلَب ولم يُقتل", b: "﴿ وَمَا قَتَلُوهُ وَمَا صَلَبُوهُ وَلَٰكِن شُبِّهَ لَهُمْ ﴾ — رفعَه الله إليه، وسينزل في آخر الزمان حَكَمًا عدلًا." },
        { t: "سورةٌ كاملةٌ باسم أمّه", b: "«سورة مريم» في القرآن — تكريمٌ لم تنله امرأةٌ في أيّ كتابٍ آخر. مريم خيرُ نساء العالمين." },
        { t: "بشَّر بمحمدٍ ﷺ", b: "﴿ وَمُبَشِّرًا بِرَسُولٍ يَأْتِي مِن بَعْدِي اسْمُهُ أَحْمَدُ ﴾ — جاء عيسى ليُكمل، وجاء محمدٌ ليختم." },
      ]
    : [
        { t: "A great prophet of Allah", b: "Jesus, son of Mary ﷺ, is a noble prophet. No Muslim's faith is complete without honoring him and his blessed mother." },
        { t: "Born by a miracle, without a father", b: "‘The example of Jesus before Allah is like that of Adam.’ The God who created Adam without parents can create Jesus without a father." },
        { t: "He spoke in the cradle", b: "‘He said: I am the servant of Allah. He gave me the Scripture and made me a prophet.’ His first words: I am God's servant — not God's son." },
        { t: "He was not crucified, nor killed", b: "‘They neither killed him nor crucified him — but it appeared so to them.’ Allah raised him up. He will return at the end of time as a just judge." },
        { t: "An entire chapter named after his mother", b: "Surah Maryam in the Qur'an — an honor given to Mary that no other scripture gives her. She is the best of all women." },
        { t: "He foretold Muhammad ﷺ", b: "‘And bringing good news of a messenger after me whose name is Aḥmad.’ Jesus came to complete; Muhammad came to seal." },
      ];

  return (
    <section
      id="jesus"
      className="py-24 md:py-32 px-6 bg-background"
      dir={isAr ? "rtl" : "ltr"}
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">
            A BRIDGE
          </div>
          <h2
            className={`text-4xl md:text-6xl font-bold text-primary mb-3 text-balance ${
              isAr ? "font-arabic" : "font-display"
            }`}
          >
            {isAr ? "عيسى ﷺ في الإسلام" : "Jesus ﷺ in Islam"}
          </h2>
          <p className="text-sm text-muted-foreground mt-2" dir="ltr">
            {isAr ? "For our Christian friends" : "For our Christian friends"}
          </p>
          <div className="mx-auto mt-6 h-px w-24 bg-gold-gradient" />
        </div>

        <p
          className={`max-w-3xl mx-auto text-center text-foreground/80 leading-loose mb-12 ${
            isAr ? "font-arabic text-lg" : "text-base"
          }`}
        >
          {isAr
            ? "إن كنتَ مسيحيًا تبحث: الإسلام لا يطلب منك أن تتخلّى عن حبّك لعيسى — بل يطلب أن تحبّه كما أحبّ هو ربَّه."
            : "If you are a Christian seeker — Islam does not ask you to give up your love for Jesus. It asks you to love him the way he loved his Lord."}
        </p>

        <div className="grid md:grid-cols-2 gap-5">
          {points.map((p) => (
            <article
              key={p.t}
              className="rounded-2xl border border-border/60 bg-card p-7 hover:border-gold/50 hover:shadow-elegant transition-all"
            >
              <h3
                className={`text-xl font-bold text-primary mb-3 ${
                  isAr ? "font-arabic" : "font-display"
                }`}
              >
                {p.t}
              </h3>
              <p
                className={`text-foreground/80 leading-loose ${
                  isAr ? "font-arabic" : ""
                }`}
              >
                {p.b}
              </p>
            </article>
          ))}
        </div>

        <p
          className={`text-center text-muted-foreground italic mt-12 max-w-2xl mx-auto ${
            isAr ? "font-arabic text-lg" : ""
          }`}
        >
          {isAr
            ? "﴿ قُلْ يَا أَهْلَ الْكِتَابِ تَعَالَوْا إِلَىٰ كَلِمَةٍ سَوَاءٍ بَيْنَنَا وَبَيْنَكُمْ أَلَّا نَعْبُدَ إِلَّا اللَّهَ ﴾"
            : "‘Say: O People of the Book, come to a word common between us and you — that we worship none but Allah.’ (Qur'an 3:64)"}
        </p>
      </div>
    </section>
  );
}
