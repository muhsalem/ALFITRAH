import { useState } from "react";

type Lang = "ar" | "en";

const CONTENT = {
  ar: {
    eyebrow: "ابقَ على تواصل",
    title: "سؤالٌ واحدٌ كلّ أسبوع — إلى بريدك",
    body: "بلا إزعاج، بلا بيع. سؤالٌ حقيقيّ كان يُؤرّق غيرَ المسلمين، وجوابُه من القرآن والسنّة — في رسالةٍ قصيرةٍ كلّ جمعة.",
    placeholder: "بريدك الإلكتروني",
    cta: "اشترِك مجّانًا",
    done: "تمّ ✓ سيصلك أوّل سؤالٍ هذه الجمعة بإذن الله.",
    privacy: "بريدك سرّيّ. لن يُباع ولن يُعرض.",
  },
  en: {
    eyebrow: "STAY CONNECTED",
    title: "One question a week — straight to your inbox",
    body: "No spam, no selling. One real question that troubled seekers, answered from the Qur'an and Sunnah — in a short message every Friday.",
    placeholder: "Your email",
    cta: "Subscribe — free",
    done: "Done ✓ Your first question will arrive this Friday, in shaa' Allah.",
    privacy: "Your email is private — never sold, never displayed.",
  },
} as const;

export function WeeklyEmail({ lang = "ar" }: { lang?: Lang }) {
  const isAr = lang === "ar";
  const c = CONTENT[lang];
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    try {
      const list = JSON.parse(localStorage.getItem("noor.weekly") || "[]");
      list.push({ email, lang, at: new Date().toISOString() });
      localStorage.setItem("noor.weekly", JSON.stringify(list));
    } catch {
      /* ignore */
    }
    setDone(true);
  };

  return (
    <section
      id="weekly"
      dir={isAr ? "rtl" : "ltr"}
      className="py-24 px-6 bg-primary text-primary-foreground"
    >
      <div className="max-w-3xl mx-auto text-center">
        <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">
          {c.eyebrow}
        </div>
        <h2
          className={`text-3xl md:text-5xl font-bold mb-4 text-balance ${
            isAr ? "font-arabic" : "font-display"
          }`}
        >
          {c.title}
        </h2>
        <p
          className={`text-white/80 max-w-xl mx-auto mb-8 leading-loose ${
            isAr ? "font-arabic text-lg" : ""
          }`}
        >
          {c.body}
        </p>

        {done ? (
          <div
            className={`max-w-md mx-auto p-5 rounded-2xl bg-emerald-gradient text-emerald-foreground font-semibold ${
              isAr ? "font-arabic" : ""
            }`}
          >
            {c.done}
          </div>
        ) : (
          <form
            onSubmit={onSubmit}
            className="max-w-md mx-auto flex flex-col sm:flex-row gap-3"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={c.placeholder}
              className={`flex-1 px-5 py-3.5 rounded-full bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-gold/60 ${
                isAr ? "font-arabic text-right" : ""
              }`}
            />
            <button
              type="submit"
              className={`px-6 py-3.5 rounded-full bg-gold-gradient text-primary font-semibold hover:scale-[1.02] transition ${
                isAr ? "font-arabic" : ""
              }`}
            >
              {c.cta}
            </button>
          </form>
        )}

        <p className={`mt-6 text-xs text-white/55 ${isAr ? "font-arabic" : ""}`}>
          {c.privacy}
        </p>
      </div>
    </section>
  );
}
