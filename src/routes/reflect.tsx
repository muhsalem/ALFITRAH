import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Heart, Circle, CheckCircle2, Sparkles, Clock } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Button } from "@/components/ui/button";
import { REFLECT_SESSIONS } from "@/lib/reflect-sessions";

const STORAGE_KEY = "reflect_completed_v1";

export const Route = createFileRoute("/reflect")({
  component: ReflectHub,
  head: () => ({
    meta: [
      { title: "بوّابة التأمل — رحلة روحية شخصية | الفطرة" },
      {
        name: "description",
        content:
          "٦ جلسات تأمليّة قصيرة للمستكشفين واللادينيّين — أسئلة صادقة، صمت، ونصوص هادئة. بلا وعظ، وبلا استعجال.",
      },
      { property: "og:title", content: "بوّابة التأمل — الفطرة" },
      {
        property: "og:description",
        content: "٦ جلسات تأمليّة قصيرة تفتح باب المعنى بلا ضغط ديني.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://fitrahglobal.lovable.app/og-image-ar.jpg?v=fitrah-2027" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/reflect" }],
  }),
});

function ReflectHub() {
  const [completed, setCompleted] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setCompleted(JSON.parse(raw));
    } catch {}
  }, []);

  const percent = Math.round(
    (completed.length / REFLECT_SESSIONS.length) * 100,
  );

  return (
    <div dir="rtl" className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-4xl px-4 py-12">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs text-primary mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            بلا وعظ · بلا استعجال · بلا أحكام
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-3">
            بوّابة التأمل
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-loose">
            ست جلسات قصيرة، كل واحدة ٣–٥ دقائق. سؤال واحد، لحظة صمت، نصّ هادئ،
            ومساحة لتكتب. لست مضطرًا للإيمان قبل أن تبدأ — فقط أن تكون صادقًا مع
            نفسك.
          </p>
        </div>

        <div className="mb-8 rounded-2xl border border-border/60 bg-card/50 p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">
              تقدّمك في الرحلة
            </span>
            <span className="text-sm font-medium">
              {completed.length} / {REFLECT_SESSIONS.length}
            </span>
          </div>
          <div className="h-2 rounded-full bg-muted overflow-hidden">
            <div
              className="h-full bg-gradient-to-l from-primary to-primary/60 transition-all"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        <div className="space-y-3">
          {REFLECT_SESSIONS.map((s) => {
            const done = completed.includes(s.id);
            return (
              <Link
                key={s.id}
                to="/reflect/$id"
                params={{ id: s.id }}
                className="group block rounded-2xl border border-border/60 bg-card/50 p-5 hover:border-primary/50 hover:bg-card transition"
              >
                <div className="flex items-start gap-4">
                  <div className="mt-1 shrink-0">
                    {done ? (
                      <CheckCircle2 className="h-6 w-6 text-primary" />
                    ) : (
                      <Circle className="h-6 w-6 text-muted-foreground/50" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                      <span className="rounded bg-primary/10 text-primary px-2 py-0.5">
                        {s.theme}
                      </span>
                      <Clock className="h-3 w-3" />
                      <span>{s.duration}</span>
                    </div>
                    <h3 className="text-lg md:text-xl font-semibold group-hover:text-primary transition">
                      {s.order}. {s.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                      {s.intro}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-10 rounded-2xl border border-primary/20 bg-primary/5 p-6 text-center">
          <Heart className="h-8 w-8 text-primary mx-auto mb-2" />
          <p className="text-sm text-muted-foreground leading-loose">
            هذه البوّابة لا تطلب منك شيئًا. إن انتهت الرحلة وأردت المزيد،
            <Link to="/journey" className="text-primary underline mx-1">
              مسار القراءة الموجَّه
            </Link>
            بانتظارك.
          </p>
        </div>
      </main>
    </div>
  );
}
