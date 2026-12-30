ALTER TABLE public.donations
  ADD COLUMN IF NOT EXISTS plan_cadence text NOT NULL DEFAULT 'one_time',
  ADD COLUMN IF NOT EXISTS plan_installments integer,
  ADD COLUMN IF NOT EXISTS plan_total_amount numeric,
  ADD COLUMN IF NOT EXISTS payment_provider text,
  ADD COLUMN IF NOT EXISTS payment_reference text,
  ADD COLUMN IF NOT EXISTS paid_at timestamp with time zone,
  ADD COLUMN IF NOT EXISTS failure_reason text;

CREATE TABLE public.donation_payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  donation_id uuid NOT NULL REFERENCES public.donations(id) ON DELETE CASCADE,
  receipt_number text NOT NULL,
  provider text NOT NULL,
  provider_event_id text NOT NULL UNIQUE,
  amount numeric NOT NULL CHECK (amount >= 0),
  currency text NOT NULL DEFAULT 'USD',
  status text NOT NULL CHECK (status IN ('succeeded', 'failed', 'refunded')),
  installment_no integer CHECK (installment_no IS NULL OR installment_no > 0),
  failure_reason text,
  occurred_at timestamp with time zone NOT NULL DEFAULT now(),
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

CREATE INDEX donation_payments_donation_id_idx ON public.donation_payments (donation_id);
CREATE INDEX donation_payments_receipt_occurred_idx ON public.donation_payments (receipt_number, occurred_at DESC);

CREATE TABLE public.payment_webhook_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  provider text NOT NULL,
  event_id text,
  event_type text NOT NULL,
  signature_valid boolean NOT NULL DEFAULT false,
  receipt_number text,
  processed boolean NOT NULL DEFAULT false,
  payload jsonb,
  error text,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  UNIQUE (provider, event_id)
);

CREATE INDEX payment_webhook_events_receipt_idx ON public.payment_webhook_events (receipt_number);
CREATE INDEX payment_webhook_events_created_idx ON public.payment_webhook_events (created_at DESC);

CREATE TABLE public.impact_documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  period_type text NOT NULL CHECK (period_type IN ('monthly', 'annual')),
  period_key text NOT NULL,
  destination text NOT NULL CHECK (destination IN ('waqf', 'sadaqah_jariyah')),
  title text NOT NULL,
  source text,
  url text,
  note text,
  published_at timestamp with time zone NOT NULL DEFAULT now(),
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

CREATE INDEX impact_documents_period_idx ON public.impact_documents (period_type, period_key);

REVOKE ALL ON public.donation_payments, public.payment_webhook_events, public.impact_documents FROM anon, authenticated;
GRANT ALL ON public.donation_payments, public.payment_webhook_events, public.impact_documents TO service_role;

ALTER TABLE public.donation_payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payment_webhook_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.impact_documents ENABLE ROW LEVEL SECURITY;