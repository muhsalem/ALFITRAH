// Gentle, privacy-respecting local reminders for the 40-day follow-up plan.
// Everything is stored in localStorage only; nothing is sent to any server.

export const REMINDER_KEY = "bayyinah_reminders_v1";

export type ReminderPrefs = {
  enabled: boolean;
  /** "HH:MM" 24h local time */
  time: string;
  /** Quiet hours: no notification between these hours (24h). */
  quietFrom: number;
  quietTo: number;
  /** Max one reminder per day. ISO date of last shown. */
  lastShown: string | null;
};

export const DEFAULT_PREFS: ReminderPrefs = {
  enabled: false,
  time: "20:00",
  quietFrom: 22,
  quietTo: 7,
  lastShown: null,
};

function store(): Storage | null {
  try {
    return typeof window !== "undefined" ? window.localStorage : null;
  } catch {
    return null;
  }
}

export function getPrefs(): ReminderPrefs {
  const s = store();
  if (!s) return DEFAULT_PREFS;
  try {
    const raw = s.getItem(REMINDER_KEY);
    return raw ? { ...DEFAULT_PREFS, ...(JSON.parse(raw) as Partial<ReminderPrefs>) } : DEFAULT_PREFS;
  } catch {
    return DEFAULT_PREFS;
  }
}

export function setPrefs(p: Partial<ReminderPrefs>): ReminderPrefs {
  const next = { ...getPrefs(), ...p };
  const s = store();
  try {
    s?.setItem(REMINDER_KEY, JSON.stringify(next));
  } catch {}
  return next;
}

export function clearPrefs() {
  try {
    store()?.removeItem(REMINDER_KEY);
  } catch {}
}

export function inQuietHours(d: Date, p: ReminderPrefs): boolean {
  const h = d.getHours();
  return p.quietFrom > p.quietTo ? h >= p.quietFrom || h < p.quietTo : h >= p.quietFrom && h < p.quietTo;
}

/** True when a reminder is due right now (time passed today, not shown yet, not quiet). */
export function isDue(now = new Date(), p = getPrefs()): boolean {
  if (!p.enabled) return false;
  const today = now.toISOString().slice(0, 10);
  if (p.lastShown === today) return false;
  if (inQuietHours(now, p)) return false;
  const [h, m] = p.time.split(":").map((n) => parseInt(n, 10));
  const due = new Date(now);
  due.setHours(h || 0, m || 0, 0, 0);
  return now >= due;
}

export function markShown(now = new Date()) {
  setPrefs({ lastShown: now.toISOString().slice(0, 10) });
}

export async function requestPermission(): Promise<NotificationPermission | "unsupported"> {
  if (typeof window === "undefined" || !("Notification" in window)) return "unsupported";
  try {
    return await Notification.requestPermission();
  } catch {
    return "denied";
  }
}

export function notify(title: string, body: string) {
  try {
    if (typeof window !== "undefined" && "Notification" in window && Notification.permission === "granted") {
      new Notification(title, { body, silent: true });
    }
  } catch {}
}
