import { Logomark } from "@/components/site/Logomark";
import { Link } from "@tanstack/react-router";
import { NAV_GROUPS, FOOTER_GROUP_IDS, type NavLang } from "@/lib/site-nav";

/**
 * Unified site footer: organized link columns built from the shared
 * information architecture, plus the sadaqah jāriyah dedication.
 */
export function SiteFooter({ lang = "ar" }: { lang?: NavLang }) {
  const isAr = lang === "ar";
  const font = isAr ? "font-arabic" : "";
  const groups = NAV_GROUPS[lang].filter((g) =>
    (FOOTER_GROUP_IDS as readonly string[]).includes(g.id),
  );

  return (
    <footer
      dir={isAr ? "rtl" : "ltr"}
      className="bg-background border-t border-border/50 pt-14 pb-10 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5 mb-12">
          {groups.map((group) => (
            <nav key={group.id} aria-label={group.title}>
              <h2 className="mb-3 text-[10px] tracking-[0.3em] uppercase font-display text-gold/80">
                {group.title}
              </h2>
              <ul className="space-y-1.5">
                {group.items.slice(0, 8).map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className={`${font} text-sm text-muted-foreground hover:text-gold transition`}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="border-t border-border/40 pt-10 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Logomark className="w-10 h-10" />
            <span className="font-display text-lg font-semibold text-primary tracking-widest">
              {isAr ? "الفطرة" : "AL-FITRAH"}
            </span>
          </div>
          <p className="font-arabic text-foreground/85 max-w-2xl mx-auto leading-loose mb-4 text-balance">
            هذا الموقعُ صُنِعَ بحبٍّ ورعايةٍ واهتمام — رجاءَ أن يكون سببًا في هداية قلبٍ، ورحمةً
            وشفقةً بالعالمين.
            <br />
            لا أبتغي به أجرًا ولا شكرًا ولا ثناءً من أحد، وأرجو أن يبقى من بعد موتي صدقةً جارية
            وسببًا للهداية.
          </p>
          <p className={`text-xs text-muted-foreground ${font}`} dir={isAr ? "rtl" : "ltr"}>
            {isAr ? "صُنع بمحبة ورحمة، ورجاء هداية قلب · صدقة جارية · متاح للمشاركة" : "Made with love, mercy, and the sincere hope it guides one heart · Sadaqah Jāriyah · Free to share"}
          </p>
          <nav className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs">
            <Link to="/books" className={`${font} text-muted-foreground hover:text-gold transition`}>
              {isAr ? "الكتب" : "Books (Arabic)"}
            </Link>
            <span className="text-border">•</span>
            <a href="/map" className={`${font} text-muted-foreground hover:text-gold transition`}>
              {isAr ? "خريطة الموقع" : "Site map"}
            </a>
            <span className="text-border">•</span>
            <a href="/privacy" className={`${font} text-muted-foreground hover:text-gold transition`}>
              {isAr ? "سياسة الخصوصيّة" : "Privacy"}
            </a>
            <span className="text-border">•</span>
            <a href="/terms" className={`${font} text-muted-foreground hover:text-gold transition`}>
              {isAr ? "شروط الاستخدام" : "Terms"}
            </a>
            <span className="text-border">•</span>
            <a href={isAr ? "/en" : "/"} className="text-muted-foreground hover:text-gold transition">
              {isAr ? "English" : "العربيّة"}
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
