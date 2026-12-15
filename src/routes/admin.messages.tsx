import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Mail, RefreshCw } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { listContactMessages, type ContactMessage } from "@/lib/contact-inbox.functions";

export const Route = createFileRoute("/admin/messages")({
  head: () => ({
    meta: [
      { title: "رسائل الزوّار | الفطرة" },
      { name: "description", content: "صندوق رسائل نموذج التواصل، للمسؤولين فقط." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: MessagesPage,
});

function MessagesPage() {
  const fetchMessages = useServerFn(listContactMessages);
  const [session, setSession] = useState<boolean | null>(null);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data: u }) => setSession(!!u.user));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(!!s?.user));
    return () => sub.subscription.unsubscribe();
  }, []);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchMessages();
      setMessages(res.messages);
      setTotal(res.total);
    } catch {
      setError("تعذّر تحميل الرسائل. هذه الصفحة للمسؤولين فقط.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (session) void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session]);

  if (session === null)
    return <div dir="rtl" className="min-h-screen grid place-items-center text-foreground/60 font-arabic">جاري التحقّق…</div>;
  if (!session)
    return (
      <div dir="rtl" className="min-h-screen grid place-items-center px-6 font-arabic">
        <div className="max-w-md text-center bg-card border border-border/60 rounded-2xl p-8">
          <h1 className="text-2xl font-bold text-primary mb-3">رسائل الزوّار محميّة</h1>
          <p className="text-foreground/70 mb-6">يجب تسجيل الدخول بحساب مسؤول لقراءة الرسائل.</p>
          <Link to="/auth" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold-gradient text-primary font-bold">
            تسجيل الدخول <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );

  return (
    <div dir="rtl" className="min-h-screen bg-background text-foreground">
      <main className="max-w-3xl mx-auto px-6 py-16 font-arabic">
        <div className="flex items-start justify-between gap-4 mb-8">
          <div className="min-w-0">
            <h1 className="text-3xl font-bold text-primary">رسائل الزوّار</h1>
            <p className="text-sm text-muted-foreground mt-2">
              {total > messages.length ? `أحدث ${messages.length} من ${total} رسالة` : `${total} رسالة`} — الأحدث أولًا
            </p>
          </div>
          <button
            onClick={load}
            disabled={loading}
            className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-gold/50 text-gold hover:bg-gold/10 transition disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            تحديث
          </button>
        </div>

        {error && <div className="mb-6 p-4 rounded-xl border border-destructive/40 bg-destructive/10 text-destructive text-sm">{error}</div>}

        {!error && !loading && messages.length === 0 && (
          <p className="rounded-xl border border-border/60 bg-card p-8 text-center text-foreground/70">لا توجد رسائل بعد.</p>
        )}

        <ul className="space-y-4 list-none p-0 m-0">
          {messages.map((m) => (
            <li key={m.id} className="rounded-xl border border-border/60 bg-card p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                <span className="font-bold text-primary">{m.name}</span>
                <time className="text-xs text-muted-foreground" dateTime={m.created_at}>
                  {new Date(m.created_at).toLocaleString("ar-EG")}
                </time>
              </div>
              <p dir="auto" className="whitespace-pre-wrap leading-loose text-foreground/85">{m.message}</p>
              {m.email ? (
                <a href={`mailto:${m.email}`} dir="ltr" className="mt-4 inline-flex items-center gap-2 text-sm text-gold hover:underline">
                  <Mail className="w-4 h-4" /> {m.email}
                </a>
              ) : (
                <p className="mt-4 text-xs text-muted-foreground">لم يترك المرسل بريدًا للرد.</p>
              )}
            </li>
          ))}
        </ul>

        <Link to="/admin/kpis" className="inline-block mt-10 text-sm text-gold hover:underline">← لوحة المؤشّرات</Link>
      </main>
    </div>
  );
}
