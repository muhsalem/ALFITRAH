import { createFileRoute } from "@tanstack/react-router";
import { createHmac, timingSafeEqual } from "crypto";
import { z } from "zod";
import { currencyCode } from "@/lib/finance-totals";

/**
 * Payment provider webhook.
 * Verifies an HMAC-SHA256 signature over the raw body using PAYMENT_WEBHOOK_SECRET,
 * records the event, appends a realized/failed payment, and updates the donation status.
 *
 * Header: x-bayyinah-signature: <hex hmac sha256 of raw body>
 */

const payloadSchema = z.object({
  event_id: z.string().trim().min(3).max(200),
  type: z.enum([
    "payment.succeeded",
    "payment.failed",
    "payment.refunded",
    "payment_intent.succeeded",
    "payment_intent.payment_failed",
    "charge.refunded",
  ]),
  receipt_number: z.string().trim().min(4).max(120),
  amount: z.number().nonnegative().max(10_000_000),
  currency: z.string().trim().length(3).optional(),
  provider: z.string().trim().max(40).optional(),
  installment_no: z.number().int().min(1).max(240).optional(),
  failure_reason: z.string().trim().max(500).optional(),
  occurred_at: z.string().trim().max(40).optional(),
});

function normalizeType(t: string): "succeeded" | "failed" | "refunded" {
  if (t.includes("refund")) return "refunded";
  if (t.includes("fail")) return "failed";
  return "succeeded";
}

function verify(raw: string, signature: string | null, secret: string) {
  if (!signature) return false;
  const clean = signature.replace(/^sha256=/, "").trim();
  const expected = createHmac("sha256", secret).update(raw).digest("hex");
  const a = Buffer.from(clean, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export const Route = createFileRoute("/api/public/payment-webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const secret = process.env["PAYMENT_WEBHOOK_SECRET"];
        if (!secret) {
          console.error("[payment-webhook] missing PAYMENT_WEBHOOK_SECRET");
          return new Response("Not configured", { status: 500 });
        }

        const raw = await request.text();
        const signature =
          request.headers.get("x-bayyinah-signature") ?? request.headers.get("x-webhook-signature");
        const valid = verify(raw, signature, secret);

        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const db = supabaseAdmin as any;

        if (!valid) {
          await db.from("payment_webhook_events").insert({
            provider: "unknown",
            event_type: "invalid_signature",
            signature_valid: false,
            processed: false,
            error: "Invalid signature",
          });
          return new Response("Invalid signature", { status: 401 });
        }

        let parsed: z.infer<typeof payloadSchema>;
        try {
          parsed = payloadSchema.parse(JSON.parse(raw));
        } catch (e) {
          return new Response("Invalid payload", { status: 400 });
        }

        const provider = parsed.provider || "generic";
        const status = normalizeType(parsed.type);
        const occurredAt = parsed.occurred_at
          ? new Date(parsed.occurred_at).toISOString()
          : new Date().toISOString();

        // Idempotency: unique (provider, event_id)
        const { error: evtErr } = await db.from("payment_webhook_events").insert({
          provider,
          event_id: parsed.event_id,
          event_type: parsed.type,
          signature_valid: true,
          receipt_number: parsed.receipt_number,
          processed: false,
          payload: parsed,
        });
        if (evtErr) {
          if (String(evtErr.code) === "23505") {
            return Response.json({ ok: true, duplicate: true });
          }
          console.error("[payment-webhook] event insert failed", evtErr);
          return new Response("Storage error", { status: 500 });
        }

        const { data: donation, error: donationError } = await db
          .from("donations")
          .select("id, receipt_number, amount, currency, plan_total_amount, status")
          .eq("receipt_number", parsed.receipt_number)
          .maybeSingle();

        if (donationError) {
          console.error("[payment-webhook] donation lookup failed", donationError);
          await db
            .from("payment_webhook_events")
            .update({ processed: false, error: "Donation lookup failed" })
            .eq("provider", provider)
            .eq("event_id", parsed.event_id);
          return new Response("Storage error", { status: 500 });
        }

        if (!donation) {
          await db
            .from("payment_webhook_events")
            .update({ processed: false, error: "Unknown receipt_number" })
            .eq("provider", provider)
            .eq("event_id", parsed.event_id);
          return new Response("Unknown donation", { status: 404 });
        }

        const { error: paymentError } = await db.from("donation_payments").insert({
          donation_id: donation.id,
          receipt_number: donation.receipt_number,
          provider,
          provider_event_id: `${provider}:${parsed.event_id}`,
          amount: parsed.amount,
          currency: currencyCode(parsed.currency || donation.currency),
          status,
          installment_no: parsed.installment_no ?? null,
          failure_reason: status === "failed" ? parsed.failure_reason ?? null : null,
          occurred_at: occurredAt,
        });
        if (paymentError) {
          console.error("[payment-webhook] payment insert failed", paymentError);
          await db
            .from("payment_webhook_events")
            .update({ processed: false, error: "Payment insert failed" })
            .eq("provider", provider)
            .eq("event_id", parsed.event_id);
          return new Response("Storage error", { status: 500 });
        }

        // Recompute realized total for this donation
        const { data: pays, error: paymentsError } = await db
          .from("donation_payments")
          .select("amount, currency, status")
          .eq("receipt_number", donation.receipt_number);
        if (paymentsError) {
          console.error("[payment-webhook] payment lookup failed", paymentsError);
          await db
            .from("payment_webhook_events")
            .update({ processed: false, error: "Payment lookup failed" })
            .eq("provider", provider)
            .eq("event_id", parsed.event_id);
          return new Response("Storage error", { status: 500 });
        }
        // 100 EGP does not settle a pledge of 100 USD.
        const pledgeCurrency = currencyCode(donation.currency);
        const collected = (pays ?? [])
          .filter((p: any) => p.status === "succeeded" && currencyCode(p.currency) === pledgeCurrency)
          .reduce((s: number, p: any) => s + (Number(p.amount) || 0), 0);
        const pledged = Number(donation.plan_total_amount ?? donation.amount) || 0;

        const update: Record<string, unknown> = {
          payment_provider: provider,
          payment_reference: parsed.event_id,
        };
        if (status === "succeeded") {
          update["status"] = pledged > 0 && collected + 0.01 >= pledged ? "paid" : "pending";
          update["paid_at"] = occurredAt;
          update["failure_reason"] = null;
        } else if (status === "failed") {
          update["status"] = collected > 0 ? "pending" : "failed";
          update["failure_reason"] = parsed.failure_reason ?? "Payment failed";
        } else {
          update["status"] = "cancelled";
          update["failure_reason"] = "Refunded";
        }

        const { error: donationUpdateError } = await db
          .from("donations")
          .update(update)
          .eq("id", donation.id);
        if (donationUpdateError) {
          console.error("[payment-webhook] donation update failed", donationUpdateError);
          await db
            .from("payment_webhook_events")
            .update({ processed: false, error: "Donation update failed" })
            .eq("provider", provider)
            .eq("event_id", parsed.event_id);
          return new Response("Storage error", { status: 500 });
        }

        await db
          .from("payment_webhook_events")
          .update({ processed: true })
          .eq("provider", provider)
          .eq("event_id", parsed.event_id);

        console.log("[payment-webhook] processed", {
          provider,
          type: parsed.type,
          receipt: donation.receipt_number,
        });

        return Response.json({
          ok: true,
          status: update["status"],
          collected: Math.round(collected),
          pledged: Math.round(pledged),
        });
      },
    },
  },
});
