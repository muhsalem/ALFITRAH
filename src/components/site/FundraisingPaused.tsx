import { Link } from "@tanstack/react-router";
import { PauseCircle } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";

/** Shown in place of every donation and waqf form while fundraising is paused. */
export function FundraisingPaused() {
  return (
    <div dir="rtl" className="min-h-screen bg-background">
      <SiteHeader lang="ar" />
      <main className="pt-32 pb-24 px-6">
        <section className="max-w-2xl mx-auto rounded-3xl border border-border/60 bg-card p-8 md:p-10 text-center">
          <PauseCircle className="w-10 h-10 text-gold mx-auto mb-5" aria-hidden="true" />
          <h1 className="font-arabic text-3xl md:text-4xl font-bold text-primary mb-4">التبرّع متوقّف حاليًّا</h1>
          <p className="font-arabic text-foreground/80 leading-loose">
            لا نستقبل أيّ تبرّعات أو أوقاف الآن. «الفطرة» ليست مؤسّسة خيريّة مرخّصة، ولن نفتح باب التبرّع قبل أن
            تتولّى استلامه جهةٌ مرخّصة. كلّ محتوى المنصّة يبقى مجّانيًّا.
          </p>
          <div dir="ltr" lang="en" className="mt-6 pt-6 border-t border-border/60">
            <h2 className="font-display text-xl font-bold text-primary mb-2">Donations are paused</h2>
            <p className="text-sm text-foreground/75 leading-relaxed">
              We are not accepting donations or waqf contributions right now. Al-Fitrah is not a licensed charity,
              and we will not open donations until a licensed organisation receives them. Everything on the site stays free.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/donation-status"
              className="font-arabic px-6 py-3 rounded-full border border-gold/50 text-gold hover:bg-gold/10 text-sm font-semibold transition"
            >
              تبرّعتَ سابقًا؟ تابع تبرّعك
            </Link>
            <Link
              to="/"
              className="font-arabic px-6 py-3 rounded-full border border-border/60 hover:border-gold/60 text-sm font-semibold transition"
            >
              الصفحة الرئيسيّة
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter lang="ar" />
    </div>
  );
}
