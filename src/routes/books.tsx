import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, BookOpen, Clock3, Compass, Heart, LibraryBig, ShieldQuestion, UserRound } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { TrustBar } from "@/components/site/TrustBar";
import { BOOKS } from "@/lib/books";

export const Route = createFileRoute("/books")({
  head: () => ({
    meta: [
      { title: "الكتب — مكتبة الفطرة للمسلم وغير المسلم" },
      { name: "description", content: "ثلاثة كتب موجزة من الفطرة عن الإسلام ومعرفة الله والنبي محمد ﷺ، مع مصادر مباشرة وحالة مراجعة واضحة." },
      { property: "og:title", content: "الكتب — مكتبة الفطرة" },
      { property: "og:description", content: "اقرأ عن الإسلام ومعرفة الله والرسول محمد ﷺ في كتب قصيرة واضحة المصادر." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/books" }],
  }),
  component: BooksPage,
});

const BOOK_ICONS = {
  islam: BookOpen,
  "knowing-allah": Heart,
  prophet: Compass,
};

function BooksPage() {
  return (
    <div dir="rtl" className="min-h-screen bg-background font-arabic">
      <SiteHeader lang="ar" />
      <main id="main-content" className="pt-28 pb-24">
        <header className="px-6">
          <div className="max-w-6xl mx-auto rounded-[2rem] border border-gold/25 bg-gold/5 px-6 py-12 md:px-12 md:py-16 relative overflow-hidden">
            <LibraryBig className="absolute -left-8 -bottom-10 w-52 h-52 text-gold/10" aria-hidden="true" />
            <div className="relative max-w-3xl">
              <p className="text-[10px] tracking-[0.4em] font-display text-gold uppercase mb-4">AL-FITRAH · BOOKS</p>
              <h1 className="text-4xl md:text-6xl font-bold text-primary leading-tight mb-5">كتبٌ تبدأ من السؤال</h1>
              <p className="text-lg md:text-xl text-foreground/75 leading-loose">
                ثلاث قراءات أصلية قصيرة: تعرّف على الإسلام، ومعرفة الله، وحياة الرسول محمد ﷺ. اقرأ الفصول بالترتيب أو ابدأ بما يهمك.
              </p>
              <div className="mt-6 inline-flex items-start gap-2 rounded-xl border border-border/60 bg-background/70 px-4 py-3 text-sm text-muted-foreground">
                <ShieldQuestion className="w-4 h-4 mt-1 shrink-0 text-gold" aria-hidden="true" />
                <span>نصوص تحريرية بمساعدة الذكاء الاصطناعي، بانتظار مراجعة بشرية وشرعية موثّقة؛ المصادر المرفقة لا تعني اعتماد النص.</span>
              </div>
            </div>
          </div>
        </header>

        <section aria-labelledby="fitrah-books" className="px-6 mt-14">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-end justify-between gap-4 mb-7">
              <div>
                <p className="text-xs text-gold mb-2">إصدارات الفطرة</p>
                <h2 id="fitrah-books" className="text-2xl md:text-3xl font-bold text-primary">اختر كتابك</h2>
              </div>
              <span className="text-sm text-muted-foreground">{BOOKS.length} كتب</span>
            </div>

            <div className="grid gap-7 md:grid-cols-3">
              {BOOKS.map((book, index) => {
                const Icon = BOOK_ICONS[book.id];
                return (
                  <article key={book.id} className="group rounded-3xl border border-border/60 bg-card overflow-hidden hover:border-gold/50 hover:shadow-elegant transition flex flex-col">
                    <div className="aspect-[5/4] bg-gold/5 border-b border-border/50 p-7 flex flex-col justify-between relative overflow-hidden">
                      <span className="absolute -left-4 -bottom-12 font-display text-[10rem] leading-none text-gold/10" aria-hidden="true">0{index + 1}</span>
                      <div className="relative flex items-center justify-between">
                        <span className="w-12 h-12 rounded-2xl bg-gold-gradient text-primary-foreground flex items-center justify-center shadow-elegant">
                          <Icon className="w-6 h-6" aria-hidden="true" />
                        </span>
                        <span className="text-xs text-gold">الفطرة</span>
                      </div>
                      <div className="relative">
                        <p className="text-xs text-gold mb-2">{book.shortTitle}</p>
                        <h3 className="text-2xl font-bold text-primary leading-snug">{book.title}</h3>
                      </div>
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground mb-4">
                        <span className="inline-flex items-center gap-1.5"><UserRound className="w-3.5 h-3.5 text-gold" />{book.audience}</span>
                        <span className="inline-flex items-center gap-1.5"><Clock3 className="w-3.5 h-3.5 text-gold" />{book.readMinutes} دقيقة</span>
                        <span>{book.chapters.length} فصول</span>
                      </div>
                      <p className="text-foreground/75 leading-loose text-sm mb-6 flex-1">{book.description}</p>
                      <Link
                        to="/books/$bookId"
                        params={{ bookId: book.id }}
                        className="inline-flex items-center justify-center gap-2 h-11 rounded-full bg-gold-gradient text-primary-foreground text-sm font-semibold hover:shadow-glow transition-shadow"
                      >
                        ابدأ القراءة
                        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section aria-labelledby="external-library" className="px-6 mt-16">
          <div className="max-w-6xl mx-auto rounded-3xl border border-border/60 bg-muted/30 p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-6 justify-between">
            <div className="max-w-2xl">
              <h2 id="external-library" className="text-xl font-bold text-primary mb-2">تريد كتبًا أطول ولغات أخرى؟</h2>
              <p className="text-sm text-foreground/70 leading-loose">
                تصفّح دليلنا الخارجي لكتب مركز أصول حسب المستوى واللغة والموضوع. الروابط تقود إلى ناشرها؛ إدراجها لا يعني شراكة أو مراجعة من الفطرة لكل مادة.
              </p>
            </div>
            <Link to="/osoul-books" className="shrink-0 inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full border border-gold/50 text-gold text-sm font-semibold hover:bg-gold/10 transition">
              مكتبة أصول الخارجية
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
        </section>

        <TrustBar path="/books" lang="ar" />
      </main>
      <SiteFooter lang="ar" />
    </div>
  );
}
