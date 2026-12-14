import { useState } from "react";
import { Link2, MessageCircle, Share2 } from "lucide-react";

/** Lets a da'i share the current page quickly (WhatsApp, native share, copy link). */
export function ShareBar({ title, lang = "ar" }: { title: string; lang?: "ar" | "en" }) {
  const [copied, setCopied] = useState(false);
  const isAr = lang === "ar";
  const url = () => (typeof window === "undefined" ? "" : window.location.href.split("#")[0] ?? "");

  const whatsapp = () => {
    window.open(`https://wa.me/?text=${encodeURIComponent(`${title}\n${url()}`)}`, "_blank", "noopener,noreferrer");
  };
  const nativeShare = async () => {
    if (navigator.share) {
      try { await navigator.share({ title, url: url() }); } catch { /* cancelled */ }
    } else {
      await copy();
    }
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(url()); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* ignore */ }
  };

  const btn = "inline-flex items-center gap-2 rounded-full border border-gold/40 px-4 py-2 text-sm text-foreground hover:bg-gold/10 transition";
  return (
    <section aria-label={isAr ? "شارك هذه الصفحة" : "Share this page"} className={`max-w-3xl mx-auto mt-12 rounded-2xl border border-border/60 bg-card p-5 text-center ${isAr ? "font-arabic" : "font-display"}`}>
      <p className="text-sm text-foreground/75 mb-3">{isAr ? "أرسلها لمن تحب أن يقرأها" : "Send it to someone who should read it"}</p>
      <div className="flex flex-wrap justify-center gap-2">
        <button type="button" onClick={whatsapp} className={btn}><MessageCircle className="w-4 h-4 text-gold" />{isAr ? "واتساب" : "WhatsApp"}</button>
        <button type="button" onClick={nativeShare} className={btn}><Share2 className="w-4 h-4 text-gold" />{isAr ? "مشاركة" : "Share"}</button>
        <button type="button" onClick={copy} className={btn}><Link2 className="w-4 h-4 text-gold" />{copied ? (isAr ? "تم النسخ" : "Copied") : (isAr ? "نسخ الرابط" : "Copy link")}</button>
      </div>
    </section>
  );
}
