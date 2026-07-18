ALTER TABLE public.donations
  ADD COLUMN IF NOT EXISTS notify_sms_enabled boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS notify_whatsapp_enabled boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS notify_email_enabled boolean NOT NULL DEFAULT false;

UPDATE public.donations
   SET notify_sms_enabled      = (notify_channel = 'sms'),
       notify_whatsapp_enabled = (notify_channel = 'whatsapp'),
       notify_email_enabled    = (donor_email IS NOT NULL);