import { useEffect, useState } from "react";
import { BellRing, BellOff, ShieldCheck } from "lucide-react";
import {
  DEFAULT_PREFS,
  getPrefs,
  setPrefs,
  clearPrefs,
  isDue,
  markShown,
  notify,
  requestPermission,
  type ReminderPrefs,
} from "@/lib/reminders";

export function FollowUpReminders({ lang = "ar" }: { lang?: "ar" | "en" }) {
  const [prefs, setLocal] = useState<ReminderPrefs>(DEFAULT_PREFS);
  const [perm, setPerm] = useState<string>("default");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setLocal(getPrefs());
    setHydrated(true);
    if (typeof window !== "undefined" && "Notification" in window) setPerm(Notification.permission);
  }, []);

  // Gentle in-page check: at most one nudge per day, never in quiet hours.
  useEffect(() => {
    if (!hydrated) return;
    const t = setTimeout(() => {
      if (isDue()) {
        notify(
          lang === "ar" ? "درس اليوم في انتظارك 🌿" : "Today's lesson is waiting 🌿",
          lang === "ar" ? "خمس دقائق فقط — خطوة واحدة تكفي اليوم." : "Just five minutes — one step is enough today.",
        );
        markShown();
      }
    }, 4000);
    return () => clearTimeout(t);
  }, [hydrated, lang]);

  function update(p: Partial<ReminderPrefs>) {
    setLocal(setPrefs(p));
  }

  async function toggle() {
    if (prefs.enabled) {
      update({ enabled: false });
      return;
    }
    const r = await requestPermission();
    setPerm(r);
    update({ enabled: true });
  }

  const L =
    lang === "ar"
      ? {
          title: "تذكير يوميّ لطيف",
          sub: "تذكير واحد فقط في اليوم، يُحفظ على جهازك ولا يُرسل إلى أيّ خادم.",
          on: "التذكير مُفعَّل",
          off: "تفعيل التذكير",
          time: "وقت التذكير",
          quiet: "ساعات الهدوء (لا تذكير فيها)",
          from: "من",
          to: "إلى",
          reset: "حذف إعدادات التذكير",
          denied: "المتصفّح رفض الإشعارات — سيظهر التذكير داخل الصفحة فقط.",
          privacy: "خصوصيّة كاملة: لا بريد، لا رقم، لا تتبّع.",
        }
      : {
          title: "Gentle daily reminder",
          sub: "One reminder a day, stored on your device only — never sent to a server.",
          on: "Reminder is on",
          off: "Turn on reminder",
          time: "Reminder time",
          quiet: "Quiet hours (no reminders)",
          from: "From",
          to: "To",
          reset: "Delete reminder settings",
          denied: "The browser denied notifications — reminders will appear in-page only.",
          privacy: "Full privacy: no email, no phone, no tracking.",
        };

  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className={`font-bold text-foreground ${lang === "ar" ? "font-arabic" : ""}`}>{L.title}</h3>
          <p className="mt-1 text-xs text-muted-foreground">{L.sub}</p>
        </div>
        <button
          onClick={toggle}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
            prefs.enabled ? "bg-gold-gradient text-primary" : "border border-border text-foreground hover:bg-secondary"
          }`}
        >
          {prefs.enabled ? <BellRing className="h-4 w-4" /> : <BellOff className="h-4 w-4" />}
          {prefs.enabled ? L.on : L.off}
        </button>
      </div>

      {prefs.enabled && (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="text-xs text-muted-foreground">
            {L.time}
            <input
              type="time"
              value={prefs.time}
              onChange={(e) => update({ time: e.target.value })}
              className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground"
            />
          </label>
          <div className="text-xs text-muted-foreground">
            {L.quiet}
            <div className="mt-1 flex items-center gap-2">
              <span>{L.from}</span>
              <input
                type="number"
                min={0}
                max={23}
                value={prefs.quietFrom}
                onChange={(e) => update({ quietFrom: Number(e.target.value) })}
                className="w-16 rounded-xl border border-border bg-background px-2 py-2 text-sm text-foreground"
              />
              <span>{L.to}</span>
              <input
                type="number"
                min={0}
                max={23}
                value={prefs.quietTo}
                onChange={(e) => update({ quietTo: Number(e.target.value) })}
                className="w-16 rounded-xl border border-border bg-background px-2 py-2 text-sm text-foreground"
              />
            </div>
          </div>
          {perm === "denied" && <p className="text-xs text-destructive sm:col-span-2">{L.denied}</p>}
          <button
            onClick={() => {
              clearPrefs();
              setLocal(DEFAULT_PREFS);
            }}
            className="justify-self-start text-xs text-muted-foreground underline decoration-dotted"
          >
            {L.reset}
          </button>
        </div>
      )}

      <p className="mt-4 flex items-center gap-1.5 text-[11px] text-muted-foreground">
        <ShieldCheck className="h-3.5 w-3.5 text-gold" />
        {L.privacy}
      </p>
    </div>
  );
}
