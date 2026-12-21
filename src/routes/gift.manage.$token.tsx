import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { SiteHeader } from "@/components/site/SiteHeader";
import { getGiftInviteStatus } from "@/lib/gift-invite.functions";
import { Eye, Clock, CheckCircle2, Copy, Loader2, RefreshCw } from "lucide-react";

export const Route = createFileRoute("/gift/manage/$token")({
  head: () => ({
    meta: [
      { title: "تتبّع الهديّة — الفطرة | Track Gift — Al-Fitrah" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: GiftManagePage,
  errorComponent: () => <div className="p-10 text-center">Error.</div>,
  notFoundComponent: () => <div className="p-10 text-center">Not found.</div>,
});

type Invite = {
  token: string;
  sender_name: string;
  recipient_name: string | null;
  recipient_email: string | null;
  message: string;
  journey_path: string;
  lang: string;
  opened_at: string | null;
  last_visited_at: string | null;
  visit_count: number;
  created_at: string;
};

function GiftManagePage() {
  const { token } = Route.useParams();
  const fetchStatus = useServerFn(getGiftInviteStatus);
  const [invite, setInvite] = useState<Invite | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [copied, setCopied] = useState(false);

  const load = () => {
    setLoading(true);
    fetchStatus({ data: { token } })
      .then((res) => {
        if (!res.ok || !res.found) setNotFound(true);
        else setInvite(res.invite as Invite);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const url =
    typeof window !== "undefined" && invite ? `${window.location.origin}/gift/${invite.token}` : "";

  if (loading && !invite) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-gold" />
      </main>
    );
  }

  if (notFound || !invite) {
    return (
      <main className="min-h-screen bg-background text-foreground">
        <SiteHeader lang="ar" />
        <section className="max-w-xl mx-auto px-6 py-24 text-center">
          <h1 className="font-display text-3xl font-bold text-primary mb-3">
            الرابط غير موجود
          </h1>
          <Link to="/gift-send" className="text-gold hover:underline">
            أنشئ هديّة جديدة
          </Link>
        </section>
      </main>
    );
  }

  const isAr = invite.lang === "ar";
  const opened = !!invite.opened_at;

  return (
    <main dir={isAr ? "rtl" : "ltr"} className="min-h-screen bg-background text-foreground">
      <SiteHeader lang={isAr ? "ar" : "en"} />
      <section className="max-w-2xl mx-auto px-6 py-14">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-display text-3xl font-bold text-primary">
            {isAr ? "تتبّع الهديّة" : "Gift tracker"}
          </h1>
          <button
            onClick={load}
            className="inline-flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full border border-border hover:border-gold/50"
          >
            <RefreshCw className="w-3.5 h-3.5" /> {isAr ? "تحديث" : "Refresh"}
          </button>
        </div>

        {/* Status banner */}
        <div
          className={`p-5 rounded-2xl border-2 mb-6 ${
            opened ? "border-gold/50 bg-gold/5" : "border-border bg-card"
          }`}
        >
          <div className="flex items-center gap-3 mb-2">
            {opened ? (
              <CheckCircle2 className="w-6 h-6 text-gold" />
            ) : (
              <Clock className="w-6 h-6 text-muted-foreground" />
            )}
            <div className="font-semibold text-lg">
              {opened
                ? isAr
                  ? "تم فتح الهديّة"
                  : "Gift opened"
                : isAr
                  ? "لم تُفتح بعد"
                  : "Not opened yet"}
            </div>
          </div>
          {opened && (
            <p className="text-sm text-foreground/70">
              {isAr ? "أول فتح: " : "First opened: "}
              {new Date(invite.opened_at!).toLocaleString(isAr ? "ar" : "en")}
            </p>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <Stat
            icon={<Eye className="w-5 h-5" />}
            label={isAr ? "عدد الزيارات" : "Visits"}
            value={String(invite.visit_count)}
          />
          <Stat
            icon={<Clock className="w-5 h-5" />}
            label={isAr ? "آخر زيارة" : "Last visit"}
            value={
              invite.last_visited_at
                ? new Date(invite.last_visited_at).toLocaleDateString(isAr ? "ar" : "en")
                : "—"
            }
          />
        </div>

        {/* Details */}
        <div className="space-y-4 p-6 rounded-2xl border border-border bg-card">
          <Row label={isAr ? "المُهدى" : "Recipient"} value={invite.recipient_name || "—"} />
          <Row
            label={isAr ? "بريد المُهدى" : "Recipient email"}
            value={invite.recipient_email || "—"}
          />
          <Row label={isAr ? "الطريق" : "Path"} value={invite.journey_path} />
          <Row
            label={isAr ? "تاريخ الإنشاء" : "Created"}
            value={new Date(invite.created_at).toLocaleString(isAr ? "ar" : "en")}
          />
          <div>
            <div className="text-xs text-muted-foreground mb-1">
              {isAr ? "الرسالة" : "Message"}
            </div>
            <div className="p-3 rounded-lg bg-background border border-border whitespace-pre-wrap text-sm">
              {invite.message}
            </div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground mb-1">
              {isAr ? "رابط الهديّة" : "Gift link"}
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 p-2 rounded-lg bg-background border border-border font-mono text-xs break-all">
                {url}
              </div>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(url);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}
                className="p-2 rounded-lg border border-border hover:border-gold/50"
              >
                {copied ? (
                  <CheckCircle2 className="w-4 h-4 text-gold" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link to="/gift-send" className="text-sm text-gold hover:underline">
            {isAr ? "إنشاء هديّة جديدة" : "Create another gift"}
          </Link>
        </div>
      </section>
    </main>
  );
}

function Stat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="p-4 rounded-xl border border-border bg-card">
      <div className="flex items-center gap-2 text-muted-foreground text-xs mb-1">
        {icon}
        {label}
      </div>
      <div className="text-xl font-semibold text-foreground">{value}</div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-start gap-4 text-sm border-b border-border/40 pb-2">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-foreground text-right break-all">{value}</span>
    </div>
  );
}
