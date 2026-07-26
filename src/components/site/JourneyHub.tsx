import { Link } from "@tanstack/react-router";
import { Compass, HelpCircle, Sparkles } from "lucide-react";

const paths = [
  {
    to: "/explore",
    icon: Compass,
    eyebrow: "EXPLORE",
    title: "استكشِف الإسلام",
    body: "قصص حقيقية، تلاوات، أحاديث، ومكانة عيسى ﷺ في الإسلام.",
  },
  {
    to: "/questions",
    icon: HelpCircle,
    eyebrow: "HONEST ANSWERS",
    title: "أسئلة وشُبهات",
    body: "أصعب الأسئلة، بأصدق الأجوبة — بلا مواعظ، بلا تهرّب.",
  },
  {
    to: "/new-muslim-hub",
    icon: Sparkles,
    eyebrow: "NEW MUSLIM",
    title: "أسلمتُ حديثًا",
    body: "الخطوات الأولى: الصلاة، الأركان، وبرنامج 40 يومًا.",
  },
];

export function JourneyHub() {
  return (
    <section id="paths" className="py-20 md:py-28 px-6 border-y border-border/50 bg-secondary/20" dir="rtl">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">YOUR PATH</div>
          <h2 className="font-arabic text-4xl md:text-5xl font-bold text-primary mb-3 text-balance">
            اختر مسارك
          </h2>
          <p className="font-arabic text-muted-foreground max-w-2xl mx-auto leading-loose">
            ثلاثة أبواب — واحدٌ يفتح لك ما تحتاج تحديدًا.
          </p>
          <div className="mx-auto mt-6 h-px w-24 bg-gold-gradient" />
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {paths.map(({ to, icon: Icon, eyebrow, title, body }) => (
            <Link
              key={to}
              to={to}
              className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card p-8 hover:border-gold/60 hover:shadow-elegant transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-xl bg-gold-gradient/20 flex items-center justify-center text-gold mb-5 group-hover:scale-110 transition-transform">
                <Icon className="w-6 h-6" />
              </div>
              <div className="text-[10px] tracking-[0.3em] font-display text-gold mb-2 uppercase">
                {eyebrow}
              </div>
              <h3 className="font-arabic text-2xl font-bold text-primary mb-3">{title}</h3>
              <p className="font-arabic text-sm leading-loose text-foreground/75">{body}</p>
              <div className="mt-5 text-gold text-sm font-arabic group-hover:translate-x-[-4px] transition-transform">
                ادخل ←
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
