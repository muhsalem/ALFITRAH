import { useEffect, useState } from "react";
import { QURAN_RECITERS, type QuranReciter } from "@/lib/quran-reciters";

export function ReciterPicker({ lang, value, onChange }: {
  lang: "ar" | "en";
  value: QuranReciter["id"];
  onChange: (reciter: QuranReciter) => void;
}) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <label className="flex flex-wrap items-center justify-center gap-3 mb-6 text-sm" dir={lang === "ar" ? "rtl" : "ltr"}>
      <span>{lang === "ar" ? "اختر القارئ" : "Choose reciter"}</span>
      <select
        disabled={!ready}
        aria-label={lang === "ar" ? "اختر القارئ" : "Choose reciter"}
        value={value}
        onChange={(event) => {
          const next = QURAN_RECITERS.find((reciter) => reciter.id === event.target.value);
          if (next) onChange(next);
        }}
        className="min-w-0 max-w-full rounded-xl border border-border bg-background text-foreground px-4 py-3"
      >
        {QURAN_RECITERS.map((reciter) => <option key={reciter.id} value={reciter.id}>{lang === "ar" ? reciter.arName : reciter.enName}</option>)}
      </select>
    </label>
  );
}