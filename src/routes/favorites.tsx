import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Heart, Trash2, ExternalLink, Copy, Check, BookOpen } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import {
  clearFavorites,
  getFavorites,
  removeFavorite,
  subscribeFavorites,
  type FavoriteVerse,
} from "@/lib/favorites";

export const Route = createFileRoute("/favorites")({
  head: () => ({
    meta: [
      { title: "آياتي المفضّلة — الفرقان" },
      {
        name: "description",
        content:
          "صفحة خاصة تجمع الآيات التي حفظتها أثناء تصفّح الفرقان — محفوظة على جهازك وحدك، يمكنك نسخها أو مراجعتها في أي وقت.",
      },
      { property: "og:title", content: "آياتي المفضّلة — الفرقان" },
      {
        property: "og:description",
        content: "الآيات التي لمست قلبك، محفوظة على جهازك في مكان واحد.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FavoritesPage,
});

function FavoritesPage() {
  const [items, setItems] = useState<FavoriteVerse[]>([]);
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    setItems(getFavorites());
    setReady(true);
    return subscribeFavorites(() => setItems(getFavorites()));
  }, []);

  async function copy(v: FavoriteVerse) {
    const text = `${v.arabic}\n\n— ${v.refAr}${v.translation ? `\n\n${v.translation}` : ""}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(v.id);
      setTimeout(() => setCopied(null), 1600);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main id="main-content" className="px-6 py-16 md:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 text-center">
            <div className="mb-4 font-display text-xs uppercase tracking-[0.4em] text-gold">
              FAVORITES
            </div>
            <h1 className="font-arabic text-4xl font-bold text-primary md:text-5xl">
              آياتي المفضّلة
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">
              محفوظة على جهازك وحده — لا حساب ولا تتبّع. امسح متصفّحك وتُمسح معه.
            </p>
            <div className="mx-auto mt-6 h-px w-24 bg-gold-gradient" />
          </div>

          {!ready ? null : items.length === 0 ? (
            <div className="rounded-2xl border border-border/60 bg-secondary/30 p-10 text-center">
              <Heart className="mx-auto mb-4 h-8 w-8 text-gold/60" />
              <p className="font-arabic text-lg text-primary">لم تحفظ آية بعد</p>
              <p className="mt-2 text-sm text-muted-foreground">
                أثناء الاستماع أو القراءة، اضغط «احفظ في المفضلة» بجانب أي سورة لتظهر هنا.
              </p>
              <Link
                to="/explore"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold-gradient px-5 py-2.5 text-sm font-semibold text-primary"
              >
                <BookOpen className="h-4 w-4" />
                استمع واقرأ الآن
              </Link>
            </div>
          ) : (
            <>
              <div className="mb-5 flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  {items.length} آية محفوظة
                </span>
                <button
                  onClick={() => {
                    if (confirm("حذف كل الآيات المحفوظة؟")) clearFavorites();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border/60 px-3 py-1.5 text-xs text-muted-foreground transition hover:border-destructive/50 hover:text-destructive"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  مسح الكل
                </button>
              </div>

              <ul className="space-y-4">
                {items.map((v) => (
                  <li
                    key={v.id}
                    className="rounded-2xl border border-border/60 bg-background p-6 transition-colors hover:border-gold/40"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="font-arabic text-lg font-bold text-primary">
                        {v.refAr}
                      </div>
                      <button
                        onClick={() => removeFavorite(v.id)}
                        aria-label="إزالة من المفضلة"
                        className="shrink-0 rounded-full border border-border/60 p-2 text-muted-foreground transition hover:border-destructive/50 hover:text-destructive"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <p
                      dir="rtl"
                      className="mt-4 font-arabic text-xl leading-[2.3] text-primary md:text-2xl"
                    >
                      {v.arabic}
                    </p>
                    {v.translation && (
                      <p dir="ltr" className="mt-4 text-sm italic leading-relaxed text-foreground/70">
                        {v.translation}
                      </p>
                    )}

                    <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border/40 pt-4">
                      <button
                        onClick={() => copy(v)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-border/60 px-3 py-1.5 text-xs transition hover:border-gold/50 hover:text-gold"
                      >
                        {copied === v.id ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                        {copied === v.id ? "تم النسخ" : "نسخ"}
                      </button>
                      {v.url && (
                        <a
                          href={v.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-border/60 px-3 py-1.5 text-xs transition hover:border-gold/50 hover:text-gold"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          اقرأ السورة كاملة
                        </a>
                      )}
                      {v.refEn && (
                        <span dir="ltr" className="text-[11px] text-muted-foreground">
                          {v.refEn}
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
