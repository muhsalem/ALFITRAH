import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { LogIn, UserPlus, Cloud } from "lucide-react";

export const Route = createFileRoute("/auth")({
  component: AuthPage,
  head: () => ({
    meta: [
      { title: "تسجيل الدخول — مزامنة تقدّمك | الفطرة — Al-Fitrah" },
      {
        name: "description",
        content:
          "سجّل دخولك لتزامن تقدّم مسار قراءتك عبر جميع أجهزتك تلقائيًا.",
      },
      { property: "og:title", content: "تسجيل الدخول | الفطرة — Al-Fitrah" },
      { property: "og:description", content: "سجّل دخولك لمزامنة تقدّمك في الفطرة عبر أجهزتك." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex, nofollow" },
    ],
    links: [{ rel: "canonical", href: "/auth" }],
  }),
});

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate({ to: "/journey" });
    });
  }, [navigate]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}/journey` },
        });
        if (error) throw error;
        toast.success("تم إنشاء الحساب — جارٍ المزامنة");
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        toast.success("مرحبًا بعودتك");
      }
      navigate({ to: "/journey" });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "حدث خطأ";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div dir="rtl" className="min-h-screen bg-background font-arabic">
      <SiteHeader lang="ar" />
      <main className="pt-28 pb-24 px-6">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/40 bg-gold/5 mb-5">
              <Cloud className="w-3.5 h-3.5 text-gold" />
              <span className="text-[10px] tracking-[0.3em] font-display text-gold uppercase">
                Cross-device sync
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-primary mb-3">
              {mode === "signin" ? "تسجيل الدخول" : "إنشاء حساب"}
            </h1>
            <p className="text-sm text-foreground/70 leading-relaxed">
              سجّل دخولك لتزامن تقدّم مسار القراءة عبر جميع أجهزتك — بلا
              إعلانات، وبلا مشاركة بياناتك.
            </p>
          </div>

          <div className="rounded-2xl border border-border/60 bg-card p-6 space-y-4">
            <Button
              type="button"
              variant="outline"
              disabled={loading}
              onClick={async () => {
                setLoading(true);
                try {
                  const result = await lovable.auth.signInWithOAuth("google", {
                    redirect_uri: window.location.origin + "/auth",
                  });
                  if (result.error) throw result.error;
                  if (result.redirected) return;
                  navigate({ to: "/journey" });
                } catch (err: unknown) {
                  const msg = err instanceof Error ? err.message : "تعذّر الدخول بجوجل";
                  toast.error(msg);
                } finally {
                  setLoading(false);
                }
              }}
              className="w-full"
            >
              <svg className="w-4 h-4 ml-2" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.2 1.4-1.7 4-5.5 4-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.6 14.6 2.7 12 2.7 6.9 2.7 2.7 6.9 2.7 12s4.2 9.3 9.3 9.3c5.4 0 8.9-3.8 8.9-9.1 0-.6-.1-1.1-.1-1.5H12z"/>
              </svg>
              متابعة باستخدام جوجل
            </Button>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <div className="flex-1 h-px bg-border" />
              <span>أو</span>
              <div className="flex-1 h-px bg-border" />
            </div>
            <form onSubmit={submit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">البريد الإلكتروني</Label>
              <Input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                dir="ltr"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">كلمة المرور</Label>
              <Input
                id="password"
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                dir="ltr"
              />
            </div>
            <Button
              type="submit"
              disabled={loading}
              className="w-full text-white"
            >
              {mode === "signin" ? (
                <>
                  <LogIn className="w-4 h-4 ml-2" /> دخول
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4 ml-2" /> إنشاء حساب
                </>
              )}
            </Button>
            <div className="text-center text-sm text-muted-foreground">
              {mode === "signin" ? (
                <>
                  لا تملك حسابًا؟{" "}
                  <button
                    type="button"
                    onClick={() => setMode("signup")}
                    className="text-gold hover:underline"
                  >
                    أنشئ واحدًا
                  </button>
                </>
              ) : (
                <>
                  لديك حساب؟{" "}
                  <button
                    type="button"
                    onClick={() => setMode("signin")}
                    className="text-gold hover:underline"
                  >
                    دخول
                  </button>
                </>
              )}
            </div>
            </form>
          </div>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            بالاستمرار فأنت توافق على{" "}
            <Link to="/privacy" className="underline hover:text-foreground">
              سياسة الخصوصية
            </Link>{" "}
            و{" "}
            <Link to="/terms" className="underline hover:text-foreground">
              شروط الاستخدام
            </Link>
            .
          </p>
        </div>
      </main>
    </div>
  );
}
