-- Per-channel notify templates + WhatsApp opt-in tracking

-- 1) donations: add WhatsApp opt-in fields
ALTER TABLE public.donations
  ADD COLUMN IF NOT EXISTS whatsapp_opt_in_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS whatsapp_opt_in_source TEXT;

-- 2) notify_templates: per (channel, status, lang) body
CREATE TABLE IF NOT EXISTS public.notify_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  channel TEXT NOT NULL CHECK (channel IN ('sms','whatsapp')),
  status  TEXT NOT NULL CHECK (status IN ('pending','paid','confirmed','allocated','impact_reported','cancelled','failed')),
  lang    TEXT NOT NULL CHECK (lang IN ('ar','en')),
  body    TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (channel, status, lang)
);

GRANT ALL ON public.notify_templates TO service_role;

ALTER TABLE public.notify_templates ENABLE ROW LEVEL SECURITY;

-- Deny-all: no direct client access; managed via server functions (service_role).
CREATE POLICY "deny_all_notify_templates_select" ON public.notify_templates
  FOR SELECT USING (false);
CREATE POLICY "deny_all_notify_templates_write" ON public.notify_templates
  FOR ALL USING (false) WITH CHECK (false);

CREATE TRIGGER trg_notify_templates_touch
  BEFORE UPDATE ON public.notify_templates
  FOR EACH ROW EXECUTE FUNCTION public.tg_follow_up_touch();

-- Helpful index for per-stage tracking queries
CREATE INDEX IF NOT EXISTS idx_donation_notif_logs_receipt_stage
  ON public.donation_notification_logs (receipt_number, status);