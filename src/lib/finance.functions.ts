import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { ledgerExists } from "./ledger";

/**
 * Public financial reporting + transparency aggregates.
 * Never returns donor PII — only aggregated figures and published documents.
 */

const DESTINATIONS = ["waqf", "sadaqah_jariyah"] as const;
export type Destination = (typeof DESTINATIONS)[number];

export const DESTINATION_LABELS: Record<Destination, { ar: string; en: string }> = {
  waqf: { ar: "وقف دائم", en: "Permanent Waqf" },
  sadaqah_jariyah: { ar: "صدقة جارية", en: "Ongoing Charity" },
};

const reportSchema = z.object({
  period_type: z.enum(["monthly", "annual"]).default("monthly"),
  // monthly => YYYY-MM ; annual => YYYY
  period_key: z.string().trim().regex(/^\d{4}(-\d{2})?$/).max(7),
});

function periodRange(period_type: "monthly" | "annual", period_key: string) {
  if (period_type === "annual") {
    const y = Number(period_key.slice(0, 4));
    return { from: new Date(Date.UTC(y, 0, 1)), to: new Date(Date.UTC(y + 1, 0, 1)) };
  }
  const y = Number(period_key.slice(0, 4));
  const m = Number(period_key.slice(5, 7)) - 1;
  return { from: new Date(Date.UTC(y, m, 1)), to: new Date(Date.UTC(y, m + 1, 1)) };
}

type Row = {
  receipt_number: string;
  amount: number | string | null;
  currency: string | null;
  donation_type: string | null;
  status: string | null;
  created_at: string;
  plan_cadence?: string | null;
  plan_installments?: number | null;
  plan_total_amount?: number | string | null;
};

const num = (v: unknown) => Number(v ?? 0) || 0;

/** Monthly / annual impact report for each destination; null when nothing is recorded for the period. */
export const getImpactReport = createServerFn({ method: "GET" })
  .inputValidator((d: unknown) => reportSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const db = supabaseAdmin as any;
    const { from, to } = periodRange(data.period_type, data.period_key);

    const [donRes, payRes, docRes] = await Promise.all([
      db
        .from("donations")
        .select(
          "receipt_number, amount, currency, donation_type, status, created_at, plan_cadence, plan_installments, plan_total_amount",
        )
        .gte("created_at", from.toISOString())
        .lt("created_at", to.toISOString()),
      db
        .from("donation_payments")
        .select("receipt_number, amount, status, occurred_at, provider, installment_no")
        .gte("occurred_at", from.toISOString())
        .lt("occurred_at", to.toISOString()),
      db
        .from("impact_documents")
        .select("period_type, period_key, destination, title, source, url, note, published_at")
        .eq("period_type", data.period_type)
        .eq("period_key", data.period_key),
    ]);
    if (!ledgerExists([donRes, payRes, docRes])) return null;

    const donations = ((donRes.data ?? []) as Row[]).filter((d) => d.status !== "cancelled");
    if (!donations.length && !payRes.data?.length && !docRes.data?.length) return null;
    const payments = (payRes.data ?? []) as unknown as Array<{
      receipt_number: string;
      amount: number | string | null;
      status: string;
    }>;
    const byReceipt = new Map(donations.map((d) => [d.receipt_number, d]));

    const destinations = DESTINATIONS.map((dest) => {
      const rows = donations.filter((d) => d.donation_type === dest);
      const pledgedUSD = rows.reduce((s, d) => s + num(d.plan_total_amount ?? d.amount), 0);
      const destPayments = payments.filter(
        (p) => byReceipt.get(p.receipt_number)?.donation_type === dest,
      );
      const collectedUSD = destPayments
        .filter((p) => p.status === "succeeded")
        .reduce((s, p) => s + num(p.amount), 0);
      const failedUSD = destPayments
        .filter((p) => p.status === "failed")
        .reduce((s, p) => s + num(p.amount), 0);
      const refundedUSD = destPayments
        .filter((p) => p.status === "refunded")
        .reduce((s, p) => s + num(p.amount), 0);
      const recurring = rows.filter((d) => d.plan_cadence && d.plan_cadence !== "one_time").length;

      return {
        key: dest,
        labelAr: DESTINATION_LABELS[dest].ar,
        labelEn: DESTINATION_LABELS[dest].en,
        pledgesCount: rows.length,
        recurringCount: recurring,
        pledgedUSD: Math.round(pledgedUSD),
        collectedUSD: Math.round(collectedUSD),
        failedUSD: Math.round(failedUSD),
        refundedUSD: Math.round(refundedUSD),
        remainingUSD: Math.max(0, Math.round(pledgedUSD - collectedUSD)),
        fulfilmentPct:
          pledgedUSD > 0 ? Math.min(100, Math.round((collectedUSD / pledgedUSD) * 100)) : 0,
        paymentsCount: destPayments.length,
      };
    });

    const documents = ((docRes.data ?? []) as any[]).map((d: any) => ({
      destination: d.destination as string,
      title: d.title as string,
      source: (d.source ?? null) as string | null,
      url: (d.url ?? null) as string | null,
      note: (d.note ?? null) as string | null,
      publishedAt: d.published_at as string,
    }));

    const totals = destinations.reduce(
      (acc, d) => ({
        pledgedUSD: acc.pledgedUSD + d.pledgedUSD,
        collectedUSD: acc.collectedUSD + d.collectedUSD,
        remainingUSD: acc.remainingUSD + d.remainingUSD,
        failedUSD: acc.failedUSD + d.failedUSD,
        refundedUSD: acc.refundedUSD + d.refundedUSD,
        pledgesCount: acc.pledgesCount + d.pledgesCount,
      }),
      {
        pledgedUSD: 0,
        collectedUSD: 0,
        remainingUSD: 0,
        failedUSD: 0,
        refundedUSD: 0,
        pledgesCount: 0,
      },
    );

    return {
      periodType: data.period_type,
      periodKey: data.period_key,
      from: from.toISOString(),
      to: to.toISOString(),
      destinations,
      totals,
      documents,
      sources: [
        {
          ar: "سجلّ التعهّدات في قاعدة بيانات المنصّة (جدول التبرّعات)",
          en: "Platform pledge ledger (donations table)",
        },
        {
          ar: "سجلّ الدفعات المتحقّقة الموثّق عبر إشعارات مزوّد الدفع (Webhooks)",
          en: "Realized payments ledger verified through payment-provider webhooks",
        },
        {
          ar: "سياسة توزيع المصارف المنشورة في صفحة الشفافيّة",
          en: "Published allocation policy on the transparency page",
        },
      ],
      generatedAt: new Date().toISOString(),
    };
  });

/** Selectable report periods, newest first. */
export const listReportPeriods = createServerFn({ method: "GET" }).handler(async () => {
  // The selectable periods are the last 24 months, whatever was donated in them,
  // so this list says nothing about when individual donors gave.
  const now = new Date();
  const months: string[] = [];
  const years = new Set<string>();
  for (let i = 0; i < 24; i++) {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - i, 1));
    months.push(`${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`);
    years.add(String(d.getUTCFullYear()));
  }
  return { months, years: Array.from(years).sort().reverse() };
});

/** Public transparency board: totals, realized payments, remaining per plan; null when nothing is recorded. */
export const getTransparencyBoard = createServerFn({ method: "GET" }).handler(async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const db = supabaseAdmin as any;

  const [donRes, payRes, evtRes] = await Promise.all([
    db
      .from("donations")
      .select(
        "receipt_number, amount, currency, donation_type, status, created_at, plan_cadence, plan_installments, plan_total_amount",
      )
      .limit(10000),
    db
      .from("donation_payments")
      .select("receipt_number, amount, status, occurred_at")
      .limit(10000),
    db
      .from("payment_webhook_events")
      .select("created_at, processed, signature_valid")
      .order("created_at", { ascending: false })
      .limit(50),
  ]);
  if (!ledgerExists([donRes, payRes, evtRes])) return null;

  const donations = ((donRes.data ?? []) as Row[]).filter((d) => d.status !== "cancelled");
  const payments = (payRes.data ?? []) as unknown as Array<{
    receipt_number: string;
    amount: number | string | null;
    status: string;
    occurred_at: string;
  }>;

  if (donations.length === 0) return null;

  const collectedBy = new Map<string, number>();
  for (const p of payments) {
    if (p.status !== "succeeded") continue;
    collectedBy.set(p.receipt_number, (collectedBy.get(p.receipt_number) ?? 0) + num(p.amount));
  }

  const plans = donations
    .map((d) => {
      const pledged = num(d.plan_total_amount ?? d.amount);
      const collected = collectedBy.get(d.receipt_number) ?? (d.status === "paid" ? pledged : 0);
      const cadence = d.plan_cadence ?? "one_time";
      return {
        receiptMasked: maskReceipt(d.receipt_number),
        destination: (d.donation_type ?? "waqf") as string,
        cadence,
        installments: d.plan_installments ?? (cadence === "one_time" ? 1 : null),
        currency: d.currency ?? "USD",
        pledged: Math.round(pledged),
        collected: Math.round(Math.min(collected, pledged)),
        remaining: Math.max(0, Math.round(pledged - collected)),
        status: d.status ?? "pending",
        createdAt: d.created_at,
      };
    })
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
    .slice(0, 60);

  const byDestination = DESTINATIONS.map((dest) => {
    const rows = donations.filter((d) => d.donation_type === dest);
    const pledged = rows.reduce((s, d) => s + num(d.plan_total_amount ?? d.amount), 0);
    const collected = rows.reduce((s, d) => {
      const c = collectedBy.get(d.receipt_number) ?? (d.status === "paid" ? num(d.amount) : 0);
      return s + Math.min(c, num(d.plan_total_amount ?? d.amount));
    }, 0);
    return {
      key: dest,
      labelAr: DESTINATION_LABELS[dest].ar,
      labelEn: DESTINATION_LABELS[dest].en,
      pledged: Math.round(pledged),
      collected: Math.round(collected),
      remaining: Math.max(0, Math.round(pledged - collected)),
      plansCount: rows.length,
    };
  });

  const failedCount = payments.filter((p) => p.status === "failed").length;
  const lastPaymentAt = payments
    .map((p) => new Date(p.occurred_at).getTime())
    .sort((a, b) => b - a)[0];
  const events = (evtRes.data ?? []) as unknown as Array<{ created_at: string; processed: boolean }>;

  return {
    byDestination,
    plans,
    totals: {
      pledged: byDestination.reduce((s, d) => s + d.pledged, 0),
      collected: byDestination.reduce((s, d) => s + d.collected, 0),
      remaining: byDestination.reduce((s, d) => s + d.remaining, 0),
      plansCount: donations.length,
      paymentsCount: payments.length,
      failedCount,
    },
    lastPaymentAt: lastPaymentAt ? new Date(lastPaymentAt).toISOString() : null,
    lastWebhookAt: events[0]?.created_at ?? null,
    updatedAt: new Date().toISOString(),
  };
});

function maskReceipt(r: string) {
  if (r.length <= 6) return r;
  return `${r.slice(0, 12)}…${r.slice(-4)}`;
}
