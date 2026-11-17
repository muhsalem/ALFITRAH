import { Shield } from "lucide-react";

/** Publisher identity only; this marker never confers review approval. */
export function FitrahTrustMark({ lang = "ar" }: { lang?: string }) {
  return <div data-fitrah-trust-mark dir={lang === "ar" || lang === "az" || lang === "ur" ? "rtl" : "ltr"} className="flex flex-wrap items-center justify-center gap-2 border-y border-gold/25 py-3 text-sm text-gold">
    <Shield className="size-4 shrink-0" aria-hidden="true" />
    <span className="font-arabic" lang="ar">الفطرة</span>
    <span aria-hidden="true">·</span>
    <span>{lang === "ar" || lang === "az" ? "مصادر واضحة · اعتماد موثّق فقط" : "Al-Fitrah · Sources & documented review"}</span>
  </div>;
}