import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { submitContactMessage } from "@/lib/contact.functions";
import {
  BookOpen,
  Sparkles,
  Shirt,
  Leaf,
  ScrollText,
  Package,
  Gift,
  Truck,
  Check,
  Usb,
  Heart,
} from "lucide-react";

type Lang = "ar" | "en";

const ITEMS = [
  {
    icon: BookOpen,
    ar: "مصحف فاخر بترجمة لغتك",
    en: "Premium Mushaf with translation in your language",
  },
  {
    icon: ScrollText,
    ar: "مختصر صحيحَي البخاري ومسلم",
    en: "Abridged Sahih al-Bukhari & Muslim",
  },
  {
    icon: ScrollText,
    ar: "أربعون النووية (أحاديث نبوية)",
    en: "40 Hadith Nawawi (Prophetic sayings)",
  },
  {
    icon: Sparkles,
    ar: "حصن المسلم — أذكار اليوم والليلة",
    en: "Hisn al-Muslim — daily duas & adhkar",
  },
  {
    icon: Shirt,
    ar: "لباس شرعي بسيط (ثوب/جلباب أو خمار)",
    en: "Modest Islamic garment (thawb / abaya)",
  },
  {
    icon: Leaf,
    ar: "سواك طبيعي + سجادة صلاة + سُبحة",
    en: "Natural siwak + prayer mat + tasbih",
  },
  {
    icon: Usb,
    ar: "فلاشة «البيّنة» الدعويّة — مصحفٌ مرتّل، تفسير، محاضرات، وأدلّة بلغتك",
    en: "Al-Bayyinah Da'wah USB Flash — recited Qur'an, tafsir, lectures & guides in your language",
  },
  {
    icon: Package,
    ar: "بوكس شامل بتغليف فاخر هدية",
    en: "All-inclusive box, beautifully gift-wrapped",
  },
  {
    icon: Truck,
    ar: "توصيل مجاني لمكانك أينما كنت",
    en: "Free worldwide delivery to your door",
  },
];

const LANGS = [
  "English", "Français", "Español", "Deutsch", "Português", "Italiano",
  "Русский", "中文", "日本語", "한국어", "Türkçe", "اردو", "Bahasa", "Hindi", "Swahili",
];

export function GiftBox({ lang = "ar" }: { lang?: Lang }) {
  const isAr = lang === "ar";
  const submit = useServerFn(submitContactMessage);
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setStatus("loading");
    try {
      const name = String(fd.get("name") ?? "");
      const email = String(fd.get("email") ?? "");
      const country = String(fd.get("country") ?? "");
      const address = String(fd.get("address") ?? "");
      const language = String(fd.get("language") ?? "");
      const size = String(fd.get("size") ?? "");
      const note = String(fd.get("note") ?? "");
      const message =
        `[NEW-MUSLIM GIFT BOX REQUEST]\n` +
        `Language: ${language}\nCountry: ${country}\nAddress: ${address}\n` +
        `Size: ${size}\nNote: ${note}`;
      await submit({
        data: { name: name || "New Muslim", email, message, website: "", lang },
      });
      setStatus("ok");
      (e.currentTarget as HTMLFormElement).reset();
    } catch (err) {
      console.error(err);
      setStatus("err");
    }
  }

  return (
    <section id="gift" className="relative py-24 md:py-32 px-6 bg-primary text-primary-foreground overflow-hidden">
      <div className="absolute inset-0 arabesque opacity-25 pointer-events-none" />
      <div className="relative max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/40 bg-white/5 backdrop-blur-sm mb-5">
            <Gift className="w-3.5 h-3.5 text-gold" />
            <span className="text-[10px] tracking-[0.3em] font-display text-gold uppercase">
              A Gift From Us To You
            </span>
          </div>
          <h2
            className={`text-4xl md:text-6xl font-bold text-white mb-4 text-balance ${
              isAr ? "font-arabic" : "font-display"
            }`}
          >
            {isAr ? "هديّة «البيّنة» للمسلم الجديد" : "The Al-Bayyinah New-Muslim Gift Box"}
          </h2>
          <p
            className={`text-base md:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed ${
              isAr ? "font-arabic" : ""
            }`}
            dir={isAr ? "rtl" : "ltr"}
          >
            {isAr
              ? "بوكسٌ هديّةٌ مجاني من «البيّنة» يصلك إلى بيتك أينما كنت — مصحفٌ بترجمتك، كتب السنّة، الأذكار، لباسٌ شرعي، سواكٌ، وفلاشة دعويّة شاملة لتبدأ بها رحلتك."
              : "A free gift box from Al-Bayyinah, delivered to your door anywhere — a Mushaf in your language, hadith books, daily duas, modest garment, siwak, and a complete da'wah USB flash drive to begin your journey."}
          </p>
          <div className="mx-auto mt-6 h-px w-24 bg-gold-gradient" />
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Box contents */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/15 rounded-3xl p-7 md:p-10">
            <h3
              className={`text-xl font-bold text-gold mb-6 ${isAr ? "font-arabic" : "font-display"}`}
            >
              {isAr ? "ما بداخل الهديّة" : "What's inside the box"}
            </h3>
            <ul className="space-y-3">
              {ITEMS.map((it) => {
                const Icon = it.icon;
                return (
                  <li
                    key={it.en}
                    className="flex items-start gap-4 p-3 rounded-xl hover:bg-white/5 transition"
                  >
                    <div className="shrink-0 w-10 h-10 rounded-xl bg-gold-gradient flex items-center justify-center text-primary">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className={isAr ? "font-arabic" : ""} dir={isAr ? "rtl" : "ltr"}>
                      <p className="text-white/95 leading-relaxed">{isAr ? it.ar : it.en}</p>
                      <p className="text-[11px] text-white/45 mt-0.5" dir="ltr">
                        {isAr ? it.en : it.ar}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="mt-7 flex items-center gap-3 text-xs text-white/65" dir={isAr ? "rtl" : "ltr"}>
              <Check className="w-4 h-4 text-gold shrink-0" />
              <span className={isAr ? "font-arabic" : ""}>
                {isAr
                  ? "صدقةٌ جارية — لا يُطلب منك أيّ مقابل ماديّ، فقط دعوةٌ صالحة."
                  : "A continuing charity (Sadaqah Jāriyah) — no payment requested, just a sincere prayer."}
              </span>
            </div>
          </div>

          {/* Request form */}
          <div className="bg-background text-foreground rounded-3xl p-7 md:p-10 border border-gold/30 shadow-glow">
            {status === "ok" ? (
              <div className="text-center py-10">
                <div className="text-5xl mb-3">🎁</div>
                <h3
                  className={`text-2xl font-bold text-primary mb-3 ${
                    isAr ? "font-arabic" : "font-display"
                  }`}
                >
                  {isAr ? "وصلَنا طلبك — بارك الله فيك" : "Your request was received — may Allah bless you"}
                </h3>
                <p
                  className={`text-foreground/75 leading-relaxed max-w-md mx-auto ${
                    isAr ? "font-arabic" : ""
                  }`}
                  dir={isAr ? "rtl" : "ltr"}
                >
                  {isAr
                    ? "سنتواصل معك خلال 48 ساعة لتأكيد العنوان وإرسال الهديّة. حتى ذلك الحين، ابدأ بسورة الفاتحة وادعُ ربّك بقلبك."
                    : "We'll contact you within 48 hours to confirm your address and ship the gift. In the meantime, start with Surah Al-Fātiḥa and speak to your Lord from the heart."}
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className={`space-y-4 ${isAr ? "font-arabic" : ""}`}>
                <h3
                  className={`text-xl font-bold text-primary mb-2 ${
                    isAr ? "font-arabic" : "font-display"
                  }`}
                >
                  {isAr ? "اطلب هديّتك المجانيّة" : "Request your free gift"}
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  <input
                    required
                    name="name"
                    placeholder={isAr ? "اسمك" : "Your name"}
                    className="rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/60"
                  />
                  <input
                    required
                    type="email"
                    name="email"
                    placeholder={isAr ? "بريدك الإلكتروني" : "Email"}
                    dir="ltr"
                    className="rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/60"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <input
                    required
                    name="country"
                    placeholder={isAr ? "الدولة" : "Country"}
                    className="rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/60"
                  />
                  <select
                    required
                    name="language"
                    className="rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/60"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      {isAr ? "لغة المصحف والكتب" : "Mushaf & books language"}
                    </option>
                    {LANGS.map((l) => (
                      <option key={l} value={l}>
                        {l}
                      </option>
                    ))}
                  </select>
                </div>
                <textarea
                  required
                  name="address"
                  rows={2}
                  maxLength={500}
                  placeholder={isAr ? "العنوان الكامل للتوصيل" : "Full shipping address"}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/60 resize-none"
                />
                <div className="grid sm:grid-cols-2 gap-3">
                  <select
                    name="size"
                    defaultValue=""
                    className="rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/60"
                  >
                    <option value="" disabled>
                      {isAr ? "مقاس اللباس" : "Garment size"}
                    </option>
                    {["S", "M", "L", "XL", "XXL"].map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <input
                    name="note"
                    placeholder={isAr ? "ملاحظة (اختياري)" : "Note (optional)"}
                    className="rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/60"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full px-6 py-4 rounded-full bg-gold-gradient text-primary font-bold text-lg hover:shadow-glow transition disabled:opacity-60"
                >
                  {status === "loading"
                    ? isAr
                      ? "جارٍ الإرسال…"
                      : "Sending…"
                    : isAr
                      ? "أرسلوا لي الهديّة"
                      : "Send me the gift"}
                </button>
                {status === "err" && (
                  <p className="text-destructive text-sm text-center font-semibold">
                    {isAr ? "تعذّر الإرسال. حاول مرة أخرى." : "Could not send. Please try again."}
                  </p>
                )}
                <p className="text-xs text-muted-foreground text-center" dir={isAr ? "rtl" : "ltr"}>
                  {isAr
                    ? "بياناتك تُستخدم فقط لإرسال الهديّة، ولن تُشارك مع أيّ طرف."
                    : "Your details are used only to ship the gift and never shared with anyone."}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
