import { useEffect, useMemo, useState } from "react";
import { Clock, Download, MapPin, Loader2 } from "lucide-react";

type DayTimings = {
  date: string; // YYYY-MM-DD
  readable: string;
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
};

const PRAYER_LABELS_AR: Record<string, string> = {
  Fajr: "الفجر",
  Sunrise: "الشروق",
  Dhuhr: "الظهر",
  Asr: "العصر",
  Maghrib: "المغرب",
  Isha: "العشاء",
};

const POPULAR = [
  { city: "Mecca", country: "SA", label: "مكة المكرمة" },
  { city: "Medina", country: "SA", label: "المدينة المنوّرة" },
  { city: "Cairo", country: "EG", label: "القاهرة" },
  { city: "Istanbul", country: "TR", label: "إسطنبول" },
  { city: "Dubai", country: "AE", label: "دبي" },
  { city: "Riyadh", country: "SA", label: "الرياض" },
  { city: "Amman", country: "JO", label: "عمّان" },
  { city: "London", country: "GB", label: "لندن" },
  { city: "Paris", country: "FR", label: "باريس" },
  { city: "New York", country: "US", label: "نيويورك" },
];

function todayYMD(d = new Date()) {
  return d.toISOString().slice(0, 10);
}

export function PrayerTimes() {
  const [city, setCity] = useState("Mecca");
  const [country, setCountry] = useState("SA");
  const [today, setToday] = useState<DayTimings | null>(null);
  const [week, setWeek] = useState<DayTimings[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const now = useMemo(() => new Date(), []);
  const month = now.getMonth() + 1;
  const year = now.getFullYear();

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const url = `https://api.aladhan.com/v1/calendarByCity/${year}/${month}?city=${encodeURIComponent(
          city,
        )}&country=${encodeURIComponent(country)}&method=4`;
        const res = await fetch(url);
        if (!res.ok) throw new Error("network");
        const json = await res.json();
        const days: DayTimings[] = (json.data || []).map((d: any) => ({
          date: d.date.gregorian.date.split("-").reverse().join("-"),
          readable: d.date.readable,
          Fajr: d.timings.Fajr.slice(0, 5),
          Sunrise: d.timings.Sunrise.slice(0, 5),
          Dhuhr: d.timings.Dhuhr.slice(0, 5),
          Asr: d.timings.Asr.slice(0, 5),
          Maghrib: d.timings.Maghrib.slice(0, 5),
          Isha: d.timings.Isha.slice(0, 5),
        }));
        if (cancelled) return;
        const t = todayYMD();
        const idx = days.findIndex((d) => d.date === t);
        const start = Math.max(0, idx);
        setToday(days[start] ?? days[0] ?? null);
        setWeek(days.slice(start, start + 7));
      } catch {
        if (!cancelled) setError("تعذّر جلب المواقيت. حاول لاحقًا.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [city, country, month, year]);

  function downloadCsv() {
    const header = ["التاريخ", "الفجر", "الشروق", "الظهر", "العصر", "المغرب", "العشاء"];
    const rows = week.map((d) => [d.date, d.Fajr, d.Sunrise, d.Dhuhr, d.Asr, d.Maghrib, d.Isha]);
    const csv = "\uFEFF" + [header, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `مواقيت-الصلاة-${city}-${todayYMD()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const orderedKeys = ["Fajr", "Sunrise", "Dhuhr", "Asr", "Maghrib", "Isha"] as const;

  return (
    <section id="times" className="py-24 px-6 bg-background" dir="rtl">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-block text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">
            PRAYER TIMES
          </div>
          <h2 className="font-arabic text-4xl md:text-5xl font-bold text-primary mb-3">
            مواقيت الصلاة حسب مدينتك
          </h2>
          <p className="font-arabic text-muted-foreground">
            اختر مدينتك — واحصل على مواقيت اليوم وجدول أسبوعي جاهز للتحميل.
          </p>
          <div className="mx-auto mt-6 h-px w-24 bg-gold-gradient" />
        </div>

        {/* City picker */}
        <div className="bg-secondary/40 rounded-3xl border border-border/60 p-5 md:p-6 mb-6">
          <div className="flex flex-wrap gap-2 mb-4 justify-center">
            {POPULAR.map((p) => (
              <button
                key={p.city}
                onClick={() => {
                  setCity(p.city);
                  setCountry(p.country);
                }}
                className={`px-4 py-2 rounded-full text-sm font-arabic transition ${
                  city === p.city
                    ? "bg-gold-gradient text-primary shadow-glow"
                    : "bg-background border border-border/60 hover:border-gold/50"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget);
              const c = String(fd.get("city") || "").trim();
              const co = String(fd.get("country") || "").trim();
              if (c) setCity(c);
              if (co) setCountry(co);
            }}
            className="flex flex-col md:flex-row gap-2 items-stretch"
          >
            <div className="flex-1 flex items-center gap-2 bg-background rounded-full border border-border/60 px-4">
              <MapPin className="w-4 h-4 text-gold" />
              <input
                name="city"
                defaultValue={city}
                placeholder="مدينة (مثال: Cairo)"
                className="flex-1 bg-transparent py-2.5 outline-none font-arabic text-sm"
              />
            </div>
            <input
              name="country"
              defaultValue={country}
              placeholder="رمز الدولة (EG, SA, US)"
              className="md:w-48 bg-background rounded-full border border-border/60 px-4 py-2.5 outline-none font-arabic text-sm"
            />
            <button
              type="submit"
              className="px-6 py-2.5 rounded-full bg-primary text-primary-foreground font-arabic font-semibold hover:shadow-elegant transition"
            >
              بحث
            </button>
          </form>
        </div>

        {loading && (
          <div className="flex justify-center py-10 text-muted-foreground">
            <Loader2 className="w-6 h-6 animate-spin" />
          </div>
        )}
        {error && (
          <div className="text-center text-destructive font-arabic py-6">{error}</div>
        )}

        {/* Today */}
        {today && !loading && (
          <div className="bg-background rounded-3xl border border-border/60 p-6 md:p-8 shadow-elegant mb-6">
            <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
              <div>
                <div className="text-xs text-muted-foreground font-display uppercase tracking-widest">
                  اليوم
                </div>
                <div className="font-arabic text-2xl font-bold text-primary flex items-center gap-2">
                  <Clock className="w-5 h-5 text-gold" />
                  {today.readable}
                </div>
              </div>
              <div className="font-arabic text-sm text-muted-foreground">
                {city} — {country}
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
              {orderedKeys.map((k) => (
                <div
                  key={k}
                  className="text-center p-4 rounded-2xl bg-secondary/50 border border-border/60"
                >
                  <div className="font-arabic text-sm text-muted-foreground mb-1">
                    {PRAYER_LABELS_AR[k]}
                  </div>
                  <div className="font-display font-bold text-primary text-xl">
                    {today[k]}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Weekly */}
        {week.length > 0 && !loading && (
          <div className="bg-background rounded-3xl border border-border/60 p-6 md:p-8 shadow-elegant">
            <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
              <h3 className="font-arabic text-xl font-bold text-primary">
                الجدول الأسبوعي
              </h3>
              <button
                onClick={downloadCsv}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gold-gradient text-primary font-arabic font-semibold hover:shadow-glow transition"
              >
                <Download className="w-4 h-4" />
                تحميل CSV
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm font-arabic">
                <thead>
                  <tr className="text-muted-foreground border-b border-border/60">
                    <th className="text-right py-2 px-2">التاريخ</th>
                    {orderedKeys.map((k) => (
                      <th key={k} className="text-right py-2 px-2">
                        {PRAYER_LABELS_AR[k]}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {week.map((d) => (
                    <tr
                      key={d.date}
                      className="border-b border-border/30 hover:bg-secondary/40 transition"
                    >
                      <td className="py-2 px-2 text-primary font-semibold">{d.date}</td>
                      {orderedKeys.map((k) => (
                        <td key={k} className="py-2 px-2 font-display">
                          {d[k]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-muted-foreground mt-4 font-arabic leading-relaxed">
              المصدر: Aladhan API — طريقة أم القرى (Method 4). المواقيت تقديريّة، يُرجى مراجعة مسجد مدينتك للتأكيد.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
