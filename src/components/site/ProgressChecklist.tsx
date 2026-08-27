import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { CheckCircle2, Circle, RotateCcw, ArrowLeft } from "lucide-react";
import {
  getProgress,
  onProgressChange,
  resetTrack,
  toggleStep,
  type ProgressTrack,
} from "@/lib/reading-progress";

export type ChecklistItem = {
  id: string;
  label: string;
  hint?: string;
};

type Props = {
  track: ProgressTrack;
  title: string;
  intro?: string;
  items: ChecklistItem[];
  /** Where to go once every step is done. */
  doneHref?: string;
  doneLabel?: string;
};

export function ProgressChecklist({ track, title, intro, items, doneHref, doneLabel }: Props) {
  const [done, setDone] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const sync = () => setDone(getProgress(track));
    sync();
    setReady(true);
    return onProgressChange(sync);
  }, [track]);

  const completed = items.filter((i) => done.includes(i.id)).length;
  const pct = items.length ? Math.round((completed / items.length) * 100) : 0;
  const next = items.find((i) => !done.includes(i.id));

  return (
    <section
      dir="rtl"
      className="bg-card border border-gold/30 rounded-3xl p-6 md:p-7 shadow-elegant"
      aria-label={title}
    >
      <div className="flex flex-wrap items-center gap-3 mb-3">
        <h2 className="font-arabic text-2xl font-bold text-primary">{title}</h2>
        <span className="ms-auto text-sm font-arabic text-muted-foreground">
          {completed} / {items.length}
        </span>
        {completed > 0 && (
          <button
            type="button"
            onClick={() => resetTrack(track)}
            className="text-xs font-arabic text-muted-foreground hover:text-gold inline-flex items-center gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" /> إعادة
          </button>
        )}
      </div>

      {intro && (
        <p className="font-arabic text-sm text-foreground/70 leading-relaxed mb-4">{intro}</p>
      )}

      <div className="h-2 rounded-full bg-muted overflow-hidden mb-5">
        <div
          className="h-full bg-gold transition-all duration-500"
          style={{ width: `${ready ? pct : 0}%` }}
        />
      </div>

      <ul className="space-y-2">
        {items.map((item, i) => {
          const isDone = done.includes(item.id);
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => toggleStep(track, item.id)}
                aria-pressed={isDone}
                className={`w-full text-right flex items-start gap-3 rounded-2xl border p-4 transition-all ${
                  isDone
                    ? "border-gold/60 bg-gold/10"
                    : "border-border/60 bg-background hover:border-gold/50"
                }`}
              >
                {isDone ? (
                  <CheckCircle2 className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
                )}
                <span className="flex-1">
                  <span
                    className={`block font-arabic font-semibold ${
                      isDone ? "text-gold" : "text-primary"
                    }`}
                  >
                    {i + 1}. {item.label}
                  </span>
                  {item.hint && (
                    <span className="block font-arabic text-sm text-foreground/70 leading-relaxed mt-1">
                      {item.hint}
                    </span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="mt-5 rounded-2xl border border-border/60 bg-background p-4">
        {next ? (
          <p className="font-arabic text-sm text-foreground/80 leading-relaxed">
            <span className="text-gold font-bold">خطوتك التالية: </span>
            {next.label}
          </p>
        ) : (
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-arabic text-sm text-foreground/80">
              أتممتَ كلّ الخطوات — بارك الله فيك.
            </p>
            {doneHref && (
              <Link
                to={doneHref}
                className="inline-flex items-center gap-1 text-sm font-arabic font-bold text-gold hover:underline"
              >
                {doneLabel ?? "تابع من هنا"} <ArrowLeft className="w-4 h-4" />
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
