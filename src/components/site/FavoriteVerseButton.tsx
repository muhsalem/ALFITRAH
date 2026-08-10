import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import {
  isFavorite,
  subscribeFavorites,
  toggleFavorite,
  type FavoriteVerse,
} from "@/lib/favorites";

export function FavoriteVerseButton({
  verse,
  lang = "ar",
}: {
  verse: Omit<FavoriteVerse, "savedAt">;
  lang?: "ar" | "en";
}) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSaved(isFavorite(verse.id));
    return subscribeFavorites(() => setSaved(isFavorite(verse.id)));
  }, [verse.id]);

  const label = saved
    ? lang === "ar"
      ? "محفوظة في المفضلة"
      : "Saved"
    : lang === "ar"
      ? "احفظ في المفضلة"
      : "Save verse";

  return (
    <button
      type="button"
      onClick={() => setSaved(toggleFavorite(verse))}
      aria-pressed={saved}
      aria-label={label}
      title={label}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition ${
        saved
          ? "border-gold/60 bg-gold/15 text-gold"
          : "border-border/60 text-muted-foreground hover:border-gold/50 hover:text-gold"
      }`}
    >
      <Heart className={`h-3.5 w-3.5 ${saved ? "fill-current" : ""}`} />
      <span>{label}</span>
    </button>
  );
}
