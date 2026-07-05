import { MessageCircle, Send, Users2 } from "lucide-react";

type Lang = "ar" | "en";

// TODO: استبدل بروابط قنوات/مجموعات حقيقيّة عندما تنشئها.
const CHANNELS = {
  telegramAr: "https://t.me/",
  telegramEn: "https://t.me/",
  whatsapp: "https://chat.whatsapp.com/",
  discord: "https://discord.gg/",
};

const T = {
  ar: {
    eyebrow: "مجتمعٌ يحتضنك",
    title: "لست وحدك — انضمّ إلى إخوتك",
    lead: "بعد النور، تحتاج إخوةً يمشون معك. مجتمعنا الخاصّ للمسلمين الجدد والباحثين — سرّيّ، هادئ، بلا أحكام.",
    telegram: "قناة تيليجرام — عربيّة",
    telegramEn: "Telegram Channel — English",
    whatsapp: "مجموعة واتساب للمسلمين الجدد",
    discord: "خادم Discord — نقاش مباشر",
    note: "الانضمام مجّانيّ. لا نطلب اسمك الحقيقيّ ولا صورتك.",
  },
  en: {
    eyebrow: "A community that holds you",
    title: "You are not alone — join your brothers & sisters",
    lead: "After the light, you need companions who walk with you. Our private community for new Muslims & seekers — quiet, private, no judgement.",
    telegram: "Telegram Channel — Arabic",
    telegramEn: "Telegram Channel — English",
    whatsapp: "WhatsApp group for new Muslims",
    discord: "Discord server — live discussion",
    note: "Joining is free. We never ask for your real name or photo.",
  },
} as const;

export function Community({ lang = "ar" }: { lang?: Lang }) {
  const isAr = lang === "ar";
  const t = T[lang];
  const links = [
    { href: CHANNELS.telegramAr, label: t.telegram, icon: Send, color: "text-sky-400" },
    { href: CHANNELS.telegramEn, label: t.telegramEn, icon: Send, color: "text-sky-400" },
    { href: CHANNELS.whatsapp, label: t.whatsapp, icon: MessageCircle, color: "text-emerald" },
    { href: CHANNELS.discord, label: t.discord, icon: Users2, color: "text-indigo-400" },
  ];

  return (
    <section
      id="community"
      dir={isAr ? "rtl" : "ltr"}
      className="py-24 px-6 bg-gradient-to-b from-background to-muted/40"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-[10px] tracking-[0.4em] font-display text-gold uppercase mb-4">
            {t.eyebrow}
          </div>
          <h2 className={`text-3xl md:text-5xl font-bold text-primary mb-4 ${isAr ? "font-arabic" : "font-display"}`}>
            {t.title}
          </h2>
          <p className={`text-foreground/75 max-w-2xl mx-auto leading-loose ${isAr ? "font-arabic text-lg" : ""}`}>
            {t.lead}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {links.map((l) => {
            const Icon = l.icon;
            return (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 p-5 rounded-2xl border border-border/60 bg-card hover:border-gold/50 hover:shadow-elegant transition"
              >
                <span className={`w-12 h-12 rounded-xl bg-secondary flex items-center justify-center ${l.color} group-hover:scale-110 transition`}>
                  <Icon className="w-5 h-5" />
                </span>
                <span className={`font-semibold text-primary flex-1 ${isAr ? "font-arabic" : ""}`}>
                  {l.label}
                </span>
                <span className="text-gold opacity-0 group-hover:opacity-100 transition">→</span>
              </a>
            );
          })}
        </div>

        <p className={`text-center text-xs text-foreground/50 mt-8 ${isAr ? "font-arabic" : ""}`}>
          {t.note}
        </p>
      </div>
    </section>
  );
}
