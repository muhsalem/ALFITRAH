import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { SiteHeader } from "@/components/site/SiteHeader";
import { openGiftInvite } from "@/lib/gift-invite.functions";
import { Gift, ArrowLeft, ArrowRight, Loader2 } from "lucide-react";

export const Route = createFileRoute("/gift/$token")({
  head: () => ({
    meta: [
      { title: "هديّة شخصية لك — البيّنة | A Personal Gift — Al-Bayyinah" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: GiftLandingPage,
  errorComponent: () => <div className="p-10 text-center">Error.</div>,
  notFoundComponent: () => <div className="p-10 text-center">Not found.</div>,
});

function GiftLandingPage() {
  const { token } = Route.useParams();
  const open = useServerFn(openGiftInvite);
  const [state, setState] = useState<
    | { status: "loading" }
    | { status: "notfound" }
    | {
        status: "ok";
        invite: {
          sender_name: string;
          recipient_name: string | null;
          message: string;
          journey_path: string;
          lang: string;
        };
      }
  >({ status: "loading" });

  useEffect(() => {
    open({ data: { token } })
      .then((res) => {
        if (!res.ok || !res.found) setState({ status: "notfound" });
        else
          setState({
            status: "ok",
            invite: {
              sender_name: res.invite.sender_name,
              recipient_name: res.invite.recipient_name,
              message: res.invite.message,
              journey_path: res.invite.journey_path,
              lang: res.invite.lang,
            },
          });
      })
      .catch(() => setState({ status: "notfound" }));
  }, [token, open]);

  if (state.status === "loading") {
    return (
      <main className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-gold" />
      </main>
    );
  }

  if (state.status === "notfound") {
    return (
      <main className="min-h-screen bg-background text-foreground">
        <SiteHeader lang="ar" />
        <section className="max-w-xl mx-auto px-6 py-24 text-center">
          <h1 className="font-display text-3xl font-bold text-primary mb-3">الرابط غير موجود</h1>
          <p className="text-foreground/70 mb-6">
            ربما انتهت صلاحية الرابط أو كُتب بشكل غير صحيح.
          </p>
          <Link to="/" className="text-gold hover:underline">
            العودة للصفحة الرئيسية
          </Link>
        </section>
      </main>
    );
  }

  const isAr = state.invite.lang === "ar";
  const Arrow = isAr ? ArrowLeft : ArrowRight;

  return (
    <main dir={isAr ? "rtl" : "ltr"} className="min-h-screen bg-background text-foreground">
      <SiteHeader lang={isAr ? "ar" : "en"} />
      <section className="max-w-2xl mx-auto px-6 py-16">
        <div className="text-center mb-8">
          <div className="inline-flex p-4 rounded-full bg-gold/10 text-gold mb-4">
            <Gift className="w-10 h-10" />
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary mb-2">
            {isAr
              ? state.invite.recipient_name
                ? `مرحبًا ${state.invite.recipient_name}`
                : "هديّة قصيرة لك"
              : state.invite.recipient_name
                ? `Hello ${state.invite.recipient_name}`
                : "A short gift for you"}
          </h1>
          <p className="text-foreground/70">
            {isAr ? `من: ${state.invite.sender_name}` : `From: ${state.invite.sender_name}`}
          </p>
        </div>

        <blockquote className="p-6 md:p-8 rounded-2xl border-2 border-gold/40 bg-gold/5 text-lg leading-loose whitespace-pre-wrap mb-8">
          {state.invite.message}
        </blockquote>

        <div className="text-center">
          <a
            href={state.invite.journey_path}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 text-lg"
          >
            {isAr ? "ابدأ الطريق المُهدى لك" : "Start your journey"}
            <Arrow className="w-5 h-5" />
          </a>
          <p className="text-xs text-muted-foreground mt-4">
            {isAr
              ? "لا تسجيل مطلوب — يمكنك القراءة بحرية."
              : "No signup required — read freely."}
          </p>
        </div>
      </section>
    </main>
  );
}
