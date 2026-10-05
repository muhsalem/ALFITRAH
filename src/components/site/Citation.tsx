import { BookOpen, ShieldCheck, ExternalLink } from "lucide-react";

type Lang = "ar" | "en" | "es" | "fr" | "de" | "pt" | "ru" | "hi" | "zh" | "ja" | "az" | "tr" | "id" | "ur";

type QuranCite = {
  type: "quran";
  surahAr: string;
  surahEn: string;
  surahNumber: number;
  ayah: string; // e.g. "1-7" or "255"
};

type HadithCite = {
  type: "hadith";
  collectionAr: string;
  collectionEn: string;
  number: string;
  gradeAr: string; // صحيح / حسن / ...
  gradeEn: string;
  narratorAr?: string;
  narratorEn?: string;
  url?: string;
};

export type CitationProps = (QuranCite | HadithCite) & { lang?: Lang };

export function Citation(props: CitationProps) {
  const lang = props.lang ?? "ar";
  const isAr = lang === "ar";

  if (props.type === "quran") {
    const url = `https://quran.com/${props.surahNumber}${props.ayah ? `/${props.ayah}` : ""}`;
    const label = isAr
      ? `القرآن — سورة ${props.surahAr} (${props.surahNumber}: ${props.ayah})`
      : `Qur'an — Surah ${props.surahEn} (${props.surahNumber}:${props.ayah})`;
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        dir={isAr ? "rtl" : "ltr"}
        className={`inline-flex items-center gap-1.5 text-[11px] md:text-xs px-2.5 py-1 rounded-full border border-gold/40 bg-gold/5 text-gold hover:bg-gold/15 transition ${isAr ? "font-arabic" : "font-display"}`}
        title={isAr ? "اضغط لقراءة الآية على quran.com" : "Open verse on quran.com"}
      >
        <BookOpen className="w-3 h-3" />
        <span>{label}</span>
        <ExternalLink className="w-2.5 h-2.5 opacity-70" />
      </a>
    );
  }

  const url =
    props.url ??
    `https://sunnah.com/search?q=${encodeURIComponent(`${props.collectionEn} ${props.number}`)}`;
  const label = isAr
    ? `${props.collectionAr} (${props.number}) — ${props.gradeAr}${props.narratorAr ? ` · رواه ${props.narratorAr}` : ""}`
    : `${props.collectionEn} (${props.number}) — ${props.gradeEn}${props.narratorEn ? ` · ${props.narratorEn}` : ""}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      dir={isAr ? "rtl" : "ltr"}
      className={`inline-flex items-center gap-1.5 text-[11px] md:text-xs px-2.5 py-1 rounded-full border border-emerald/40 bg-emerald/5 text-emerald hover:bg-emerald/15 transition ${isAr ? "font-arabic" : "font-display"}`}
      title={isAr ? "اضغط لمراجعة الحديث على sunnah.com" : "Verify hadith on sunnah.com"}
    >
      <ShieldCheck className="w-3 h-3" />
      <span>{label}</span>
      <ExternalLink className="w-2.5 h-2.5 opacity-70" />
    </a>
  );
}

export function CitationRow({
  items,
  lang = "ar",
}: {
  items: CitationProps[];
  lang?: Lang;
}) {
  return (
    <div className="flex flex-wrap gap-2 mt-3">
      {items.map((c, i) => (
        <Citation key={i} {...c} lang={lang} />
      ))}
    </div>
  );
}
