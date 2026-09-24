import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { SiteHeader } from "@/components/site/SiteHeader";
import { manageFollowUp } from "@/lib/follow-up.functions";
import { Pause, Play, X, Check } from "lucide-react";

export const Route = createFileRoute("/new-muslim/manage")({
  validateSearch: (s: Record<string, unknown>) => ({ token: String(s.token ?? "") }),
  head: () => ({
    meta: [
      { title: "إدارة اشتراك المتابعة | الفرقان" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: ManagePage,
});

function ManagePage() {
  const { token } = Route.useSearch();
  const manage = useServerFn(manageFollowUp);
  const [state, setState] = useState<{ status?: string; msg?: string; loading?: boolean }>({});

  async function run(action: "pause" | "resume" | "unsubscribe") {
    if (!token) return setState({ msg: "رابط غير صالح" });
    setState({ loading: true });
    try {
      const r = await manage({ data: { token, action } });
      if (!r.ok || !r.found) return setState({ msg: "لم نجد اشتراكك. تحقّق من الرابط." });
      setState({ status: r.subscriber.status });
    } catch {
      setState({ msg: "تعذّرت العمليّة. حاول لاحقًا." });
    }
  }

  return (
    <div dir="rtl" className="min-h-screen bg-background">
      <SiteHeader lang="ar" />
      <main className="pt-24 pb-20">
        <section className="max-w-lg mx-auto px-5">
          <header className="text-center mb-8 font-arabic">
            <h1 className="text-3xl font-bold text-primary mb-2">إدارة رحلتك</h1>
            <p className="text-sm text-muted-foreground">
              يمكنك إيقاف الرسائل مؤقّتًا، استئنافها، أو إلغاء الاشتراك نهائيًّا.
            </p>
            <div className="mx-auto mt-4 h-px w-20 bg-gold-gradient" />
          </header>

          <div className="space-y-3 font-arabic">
            <button
              onClick={() => run("pause")}
              disabled={state.loading}
              className="w-full flex items-center justify-center gap-2 px-5 py-4 rounded-2xl border border-border hover:border-gold/60 hover:text-gold transition"
            >
              <Pause className="w-4 h-4" /> إيقاف مؤقّت
            </button>
            <button
              onClick={() => run("resume")}
              disabled={state.loading}
              className="w-full flex items-center justify-center gap-2 px-5 py-4 rounded-2xl bg-gold-gradient text-primary font-bold hover:shadow-glow transition"
            >
              <Play className="w-4 h-4" /> استئناف الرسائل
            </button>
            <button
              onClick={() => run("unsubscribe")}
              disabled={state.loading}
              className="w-full flex items-center justify-center gap-2 px-5 py-4 rounded-2xl border border-destructive/40 text-destructive hover:bg-destructive/10 transition"
            >
              <X className="w-4 h-4" /> إلغاء الاشتراك نهائيًّا
            </button>
          </div>

          {state.status && (
            <div className="mt-6 p-4 rounded-xl bg-emerald/10 border border-emerald/30 text-center font-arabic flex items-center justify-center gap-2">
              <Check className="w-4 h-4 text-emerald" />
              تم — الحالة الآن:{" "}
              <b className="text-emerald">
                {state.status === "active"
                  ? "نشط"
                  : state.status === "paused"
                    ? "متوقّف مؤقّتًا"
                    : "ملغى"}
              </b>
            </div>
          )}
          {state.msg && (
            <p className="mt-6 text-center text-sm text-destructive font-arabic">{state.msg}</p>
          )}
        </section>
      </main>
    </div>
  );
}
