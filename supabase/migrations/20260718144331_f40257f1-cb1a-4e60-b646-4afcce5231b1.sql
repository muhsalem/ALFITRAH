
CREATE TABLE public.donation_notification_logs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  receipt_number TEXT NOT NULL,
  channel TEXT NOT NULL,
  status TEXT NOT NULL,
  to_masked TEXT,
  success BOOLEAN NOT NULL DEFAULT false,
  skipped TEXT,
  error TEXT,
  provider_status INT,
  provider_sid TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX donation_notification_logs_receipt_idx
  ON public.donation_notification_logs(receipt_number, created_at DESC);

GRANT ALL ON public.donation_notification_logs TO service_role;

ALTER TABLE public.donation_notification_logs ENABLE ROW LEVEL SECURITY;

-- Deny-all: no client role can read/write; only service_role (used by server fns) bypasses RLS.
CREATE POLICY "deny all on donation_notification_logs"
  ON public.donation_notification_logs
  FOR ALL
  USING (false)
  WITH CHECK (false);
