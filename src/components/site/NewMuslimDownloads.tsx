import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Download, Share2, Usb, FileText, Check, Loader2, Truck } from "lucide-react";
import { submitGiftRequest } from "@/lib/gift.functions";

type Lang = "ar" | "en";

const GUIDE_PDF = "/guide-new-muslim-ar.pdf";
const FLASH_ZIP = "/al-bayyinah-dawah-flash.zip";

function copy(text: string) {
  try {
    navigator.clipboard.writeText(text);
  } catch {
    /* ignore */
  }
}

export function NewMuslimDownloads({ lang = "ar" }: { lang?: Lang }) {
  const isAr = lang === "ar";
  const submit = useServerFn(submitGiftRequest);
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [ref, setRef] = useState<string | null>(null);

  async function share() {
    const shareUrl =
      (typeof window !== "undefined" ? window.location.origin : "") + GUIDE_PDF;
    const data = {
      title: "دليل المسلم الجديد — البيّنة",
      text: isAr
        ? "دليل المسلم الجديد بصيغة PDF — هديّة من «البيّنة»."
        : "New Muslim Guide (PDF) — a gift from Al-Bayyinah.",
      url: shareUrl,
    };
    if (typeof navigator !== "undefined" && (navigator as any).share) {
      try {
        await (navigator as any).share(data);
        return;
      } catch {
        /* fall through */
      }
    }
    copy(shareUrl);
    alert(isAr ? "تمّ نسخ الرابط ✓" : "Link copied ✓");
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setStatus("loading");
    try {
      const res = await submit({
        data: {
          request_type: "dawah_flash",
          name: String(fd.get("name") ?? ""),
          email: String(fd.get("email") ?? ""),
          phone: String(fd.get("phone") ?? ""),
          country: String(fd.get("country") ?? ""),
          address: String(fd.get("address") ?? ""),
          language: String(fd.get("language") ?? ""),
          note: String(fd.get("note") ?? ""),
          lang,
          website: "",
        },
      });
      setRef(res.reference_number);
      setStatus("ok");
    } catch (err) {
      console.error(err);
      setStatus("err");
    }
  }

  return (
    <section
      id="downloads"
      className="py-20 md:py-28 px-6 bg-background"
      dir={isAr ? "rtl" : "ltr"}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/40 bg-gold/5 mb-4">
            <Download className="w-3.5 h-3.5 text-gold" />
            <span className="text-[10px] tracking-[0.3em] font-display text-gold uppercase">
              {isAr ? "تنزيل فوري" : "Instant Downloads"}
            </span>
          </div>
          <h2
            className={`text-3xl md:text-5xl font-bold text-primary mb-3 ${
              isAr ? "font-arabic" : "font-display"
            }`}
          >
            {isAr ? "ابدأ الآن — تنزيلات وهديّة" : "Start now — Downloads & Gift"}
          </h2>
          <p
            className={`text-foreground/70 max-w-2xl mx-auto ${isAr ? "font-arabic" : ""}`}
          >
            {isAr
              ? "حمّل دليل المسلم الجديد، أو احصل على فلاشة «البيّنة» الدعويّة رقميًا، أو اطلب نسخة مادية تصلك إلى بابك."
              : "Download the New Muslim Guide, get the Al-Bayyinah Da'wah Flash digitally, or request a physical USB delivered to your door."}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Card 1: Guide PDF */}
          <div className="rounded-2xl border border-gold/30 bg-card p-6 flex flex-col">
            <div className="w-12 h-12 rounded-xl bg-gold-gradient flex items-center justify-center text-primary mb-4">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className={`text-lg font-bold text-primary mb-2 ${isAr ? "font-arabic" : "font-display"}`}>
              {isAr ? "دليل المسلم الجديد (PDF)" : "New Muslim Guide (PDF)"}
            </h3>
            <p className={`text-sm text-foreground/70 mb-4 flex-1 ${isAr ? "font-arabic" : ""}`}>
              {isAr
                ? "كتيّب مصوّر بالعربية: الشهادة، الوضوء، الصلاة، الأذكار، وأهلك ومجتمعك. خمس صفحات، تنزيل فوري."
                : "Arabic booklet: Shahada, wudu, prayer, daily duas, family & society. 5 pages, instant download."}
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href={GUIDE_PDF}
                download
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-white text-sm font-semibold hover:opacity-90 transition"
              >
                <Download className="w-4 h-4" />
                {isAr ? "تنزيل PDF" : "Download PDF"}
              </a>
              <button
                onClick={share}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/50 text-primary text-sm font-semibold hover:bg-gold/10 transition"
              >
                <Share2 className="w-4 h-4" />
                {isAr ? "مشاركة" : "Share"}
              </button>
            </div>
          </div>

          {/* Card 2: Flash ZIP */}
          <div className="rounded-2xl border border-gold/30 bg-card p-6 flex flex-col">
            <div className="w-12 h-12 rounded-xl bg-gold-gradient flex items-center justify-center text-primary mb-4">
              <Usb className="w-5 h-5" />
            </div>
            <h3 className={`text-lg font-bold text-primary mb-2 ${isAr ? "font-arabic" : "font-display"}`}>
              {isAr ? "فلاشة «البيّنة» الرقميّة" : "Al-Bayyinah Flash — Digital"}
            </h3>
            <p className={`text-sm text-foreground/70 mb-4 flex-1 ${isAr ? "font-arabic" : ""}`}>
              {isAr
                ? "حزمة مضغوطة (.zip) تشمل الدليل وروابط مصاحف وتفاسير ومحاضرات موثوقة بلغتك. حمّلها على هاتفك أو فلاشتك."
                : "A .zip bundle: the guide plus links to vetted Qur'an, tafsir and lectures in your language. Save to your phone or USB."}
            </p>
            <a
              href={FLASH_ZIP}
              download
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-white text-sm font-semibold hover:opacity-90 transition w-fit"
            >
              <Download className="w-4 h-4" />
              {isAr ? "تنزيل الفلاشة (ZIP)" : "Download Flash (.zip)"}
            </a>
          </div>

          {/* Card 3: Physical Flash request */}
          <div className="rounded-2xl border border-gold/30 bg-primary text-primary-foreground p-6 flex flex-col">
            <div className="w-12 h-12 rounded-xl bg-gold-gradient flex items-center justify-center text-primary mb-4">
              <Truck className="w-5 h-5" />
            </div>
            <h3 className={`text-lg font-bold text-gold mb-2 ${isAr ? "font-arabic" : "font-display"}`}>
              {isAr ? "اطلب الفلاشة المادية مجانًا" : "Request the physical USB — free"}
            </h3>
            <p className={`text-sm text-white/80 mb-4 flex-1 ${isAr ? "font-arabic" : ""}`}>
              {isAr
                ? "فلاشة مهداة تصلك إلى عنوانك — مصحف مرتّل، تفسير، محاضرات وأدلّة بلغتك. لا مقابل ماديّ."
                : "A free USB delivered to your address — recited Qur'an, tafsir, lectures and guides in your language. No payment required."}
            </p>
            <button
              onClick={() => setOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-primary text-sm font-bold hover:opacity-90 transition w-fit"
            >
              {isAr ? "تقديم طلب التوصيل" : "Submit delivery request"}
            </button>
          </div>
        </div>

        <p className={`text-center text-xs text-muted-foreground mt-8 ${isAr ? "font-arabic" : ""}`}>
          {isAr ? (
            <>
              لديك رقم طلب سابق؟{" "}
              <a href="/order-status" className="underline text-primary">
                تتبّع حالة الطلب
              </a>
            </>
          ) : (
            <>
              Have a reference number?{" "}
              <a href="/order-status" className="underline text-primary">
                Track your request
              </a>
            </>
          )}
        </p>
      </div>

      {/* Modal */}
      {open && (
        <div
          className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => (status === "ok" ? null : setOpen(false))}
        >
          <div
            className="bg-background text-foreground rounded-2xl max-w-lg w-full p-6 md:p-8 border border-gold/40 shadow-glow max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
            dir={isAr ? "rtl" : "ltr"}
          >
            {status === "ok" && ref ? (
              <div className="text-center">
                <div className="w-14 h-14 rounded-full bg-gold-gradient mx-auto mb-4 flex items-center justify-center">
                  <Check className="w-7 h-7 text-primary" />
                </div>
                <h3 className={`text-2xl font-bold text-primary mb-2 ${isAr ? "font-arabic" : "font-display"}`}>
                  {isAr ? "وصلنا طلبك — بارك الله فيك" : "We received your request"}
                </h3>
                <p className={`text-sm text-foreground/70 mb-4 ${isAr ? "font-arabic" : ""}`}>
                  {isAr ? "احتفظ برقم الطلب لتتبّع الحالة:" : "Save your reference number to track status:"}
                </p>
                <div className="bg-muted rounded-xl p-4 mb-5">
                  <code className="text-primary font-bold tracking-wider" dir="ltr">
                    {ref}
                  </code>
                  <button
                    onClick={() => copy(ref!)}
                    className="block mx-auto mt-2 text-xs text-muted-foreground underline"
                  >
                    {isAr ? "نسخ" : "Copy"}
                  </button>
                </div>
                <p className={`text-xs text-muted-foreground mb-5 ${isAr ? "font-arabic" : ""}`}>
                  {isAr
                    ? "سنرسل تأكيدًا إلى بريدك، وسنتواصل خلال 48 ساعة لتأكيد العنوان."
                    : "We'll send a confirmation to your email and contact you within 48 hours to confirm the address."}
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  <a
                    href={`/order-status?ref=${encodeURIComponent(ref)}`}
                    className="px-4 py-2 rounded-full bg-primary text-white text-sm font-semibold"
                  >
                    {isAr ? "تتبّع الحالة" : "Track status"}
                  </a>
                  <button
                    onClick={() => {
                      setOpen(false);
                      setStatus("idle");
                      setRef(null);
                    }}
                    className="px-4 py-2 rounded-full border border-border text-sm"
                  >
                    {isAr ? "إغلاق" : "Close"}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} className={`space-y-3 ${isAr ? "font-arabic" : ""}`}>
                <h3 className={`text-xl font-bold text-primary mb-1 ${isAr ? "font-arabic" : "font-display"}`}>
                  {isAr ? "طلب فلاشة «البيّنة» الدعويّة" : "Request the Al-Bayyinah Da'wah USB"}
                </h3>
                <p className="text-xs text-muted-foreground mb-2">
                  {isAr
                    ? "تصلك مجانًا أينما كنت — أكمل البيانات."
                    : "Free delivery worldwide — fill in your details."}
                </p>
                <div className="grid sm:grid-cols-2 gap-2">
                  <input required name="name" placeholder={isAr ? "الاسم" : "Full name"}
                    className="rounded-lg border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold/60" />
                  <input required type="email" name="email" dir="ltr" placeholder={isAr ? "البريد الإلكتروني" : "Email"}
                    className="rounded-lg border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold/60" />
                </div>
                <div className="grid sm:grid-cols-2 gap-2">
                  <input name="phone" dir="ltr" placeholder={isAr ? "رقم هاتف/واتساب" : "Phone / WhatsApp"}
                    className="rounded-lg border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold/60" />
                  <input required name="country" placeholder={isAr ? "الدولة" : "Country"}
                    className="rounded-lg border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold/60" />
                </div>
                <textarea required name="address" rows={2} maxLength={500}
                  placeholder={isAr ? "العنوان الكامل" : "Full shipping address"}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold/60 resize-none" />
                <input name="language" placeholder={isAr ? "لغة المحتوى المفضّلة" : "Preferred content language"}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold/60" />
                <textarea name="note" rows={2} maxLength={400}
                  placeholder={isAr ? "ملاحظة (اختياري)" : "Note (optional)"}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold/60 resize-none" />
                <div className="flex gap-2 pt-2">
                  <button type="submit" disabled={status === "loading"}
                    className="flex-1 px-4 py-3 rounded-full bg-gold-gradient text-primary font-bold text-sm hover:opacity-90 transition disabled:opacity-60 inline-flex items-center justify-center gap-2">
                    {status === "loading" ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                    {isAr ? "إرسال الطلب" : "Submit request"}
                  </button>
                  <button type="button" onClick={() => setOpen(false)}
                    className="px-4 py-3 rounded-full border border-border text-sm">
                    {isAr ? "إلغاء" : "Cancel"}
                  </button>
                </div>
                {status === "err" && (
                  <p className="text-destructive text-xs text-center pt-1">
                    {isAr ? "تعذّر الإرسال. حاول مرة أخرى." : "Could not send. Please try again."}
                  </p>
                )}
                <p className="text-[11px] text-muted-foreground text-center pt-1">
                  {isAr
                    ? "بياناتك تُستخدم فقط لإرسال الفلاشة، ولن تُشارك مع أيّ طرف."
                    : "Your details are used only to ship the USB and are never shared."}
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
