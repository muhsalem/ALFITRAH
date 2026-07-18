
ALTER TABLE public.donations
  ADD COLUMN IF NOT EXISTS donor_phone text,
  ADD COLUMN IF NOT EXISTS notify_channel text NOT NULL DEFAULT 'none',
  ADD COLUMN IF NOT EXISTS last_notified_status text;

ALTER TABLE public.donations
  DROP CONSTRAINT IF EXISTS donations_notify_channel_check;
ALTER TABLE public.donations
  ADD CONSTRAINT donations_notify_channel_check
  CHECK (notify_channel IN ('none','sms','whatsapp'));
