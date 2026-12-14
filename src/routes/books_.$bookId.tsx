import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ShieldQuestion } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { TrustBar } from "@/components/site/TrustBar";
import { ShareBar } from "@/components/site/ShareBar";
import { CitationRow } from "@/components/site/Citation";
import { BOOKS, getBook } from "@/lib/books";

export const Route = createFileRoute("/books_/$bookId")({
  loader: ({ params }) => {
    const book = getBook(params.bookId);
    if (!book) throw notFound();
    return { book };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "كتاب غير موجود · الفطرة" }, { name: "robots", content: "noindex" }] };
    const b = loaderData.book;
    return {
      meta: [
        { title: `${b.title} — كتب الفطرة` },
        { name: "description", content: b.description },
        { property: "og:title", content: b.title },
        { property: "og:description", content: b.description },
        { property: "og:type", content: "book" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: `/books/${b.id}` }],
    };
  },
  component: BookReader,
  errorComponent: () => (
    <main dir="rtl" className="min-h-dvh bg-background pt-40 text-center font-arabic">
      <h1 className="text-2xl font-bold text-primary mb-4">تعذّر فتح الكتاب</h1>
      <Link to="/books" className="text-gold hover:underline">← العودة إلى الكتب</Link>
    </main>
  ),
  notFoundComponent: () => (
    <main dir="rtl" className="min-h-dvh bg-background pt-40 text-center font-arabic">
      <h1 className="text-3xl font-bold text-primary mb-4">لم نجد هذا الكتاب</h1>
      <Link to="/books" className="text-gold hover:underline">← العودة إلى الكتب</Link>
    </main>
  ),
});

function BookReader() {
  const { book } = Route.useLoaderData();
  const others = BOOKS.filter((b) => b.id !== book.id);
  return (
    <div dir="rtl" className="min-h-screen bg-background font-arabic">
      <SiteHeader lang="ar" />
      <main id="main-content" className="pt-28 pb-24 px-6">
        <article className="max-w-3xl mx-auto">
          <Link to="/books" className="inline-flex items-center gap-1 text-sm text-gold hover:underline">
            <ArrowRight className="w-4 h-4" /> كل الكتب
          </Link>
          <header className="mt-6 mb-10 border-b border-border/50 pb-8">
            <p className="text-xs text-gold mb-3">{book.shortTitle} · {book.readMinutes} دقيقة · {book.audience}</p>
            <h1 className="text-4xl md:text-5xl font-bold text-primary leading-tight mb-4">{book.title}</h1>
            <p className="text-lg text-foreground/75 leading-loose">{book.subtitle}</p>
            <p className="mt-5 flex items-start gap-2 text-sm text-muted-foreground">
              <ShieldQuestion className="w-4 h-4 mt-1 shrink-0 text-gold" />
              نص تحريري بانتظار مراجعة بشرية وشرعية موثّقة؛ ليس فتوى.
            </p>
          </header>

          <nav aria-label="فهرس الكتاب" className="mb-12 rounded-lg border border-border/60 bg-card p-5">
            <h2 className="font-bold text-primary mb-3">الفهرس</h2>
            <ol className="space-y-1.5 list-decimal pr-5 marker:text-gold text-sm">
              {book.chapters.map((c) => (
                <li key={c.id}><a href={`#${c.id}`} className="hover:text-gold">{c.title}</a></li>
              ))}
            </ol>
          </nav>

          <div className="space-y-14">
            {book.chapters.map((c, i) => (
              <section key={c.id} id={c.id} aria-labelledby={`h-${c.id}`} className="scroll-mt-24">
                <p className="text-xs text-gold mb-2">الفصل {i + 1}</p>
                <h2 id={`h-${c.id}`} className="text-2xl md:text-3xl font-bold text-primary mb-5">{c.title}</h2>
                {c.paragraphs.map((p, j) => (
                  <p key={j} className="text-lg text-foreground/85 leading-loose mb-4">{p}</p>
                ))}
                <p className="border-r-4 border-gold bg-gold/5 px-4 py-3 text-foreground/80 leading-loose">
                  <span className="font-bold text-gold">تأمّل: </span>{c.reflection}
                </p>
                <CitationRow items={c.citations} lang="ar" />
              </section>
            ))}
          </div>

          <div className="mt-16 grid gap-3 sm:grid-cols-2">
            <Link to={book.related.href} className="rounded-lg border border-border/60 bg-card p-5 hover:border-gold/60 transition">
              <span className="text-xs text-muted-foreground">تابع القراءة</span>
              <span className="block font-bold text-primary mt-1">{book.related.label}</span>
            </Link>
            {others.map((o) => (
              <Link key={o.id} to="/books/$bookId" params={{ bookId: o.id }} className="rounded-lg border border-border/60 bg-card p-5 hover:border-gold/60 transition">
                <span className="text-xs text-muted-foreground">كتاب آخر</span>
                <span className="flex items-center justify-between font-bold text-primary mt-1">{o.title}<ArrowLeft className="w-4 h-4 text-gold" /></span>
              </Link>
            ))}
          </div>
        </article>
        <ShareBar title={book.title} />
        <TrustBar path={`/books/${book.id}`} lang="ar" />
      </main>
      <SiteFooter lang="ar" />
    </div>
  );
}
