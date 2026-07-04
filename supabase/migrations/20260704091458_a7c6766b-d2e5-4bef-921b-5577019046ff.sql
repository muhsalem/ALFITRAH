
CREATE TABLE public.follow_up_subscribers (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT NOT NULL,
  name TEXT,
  lang TEXT NOT NULL DEFAULT 'ar',
  started_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  current_day INTEGER NOT NULL DEFAULT 1,
  status TEXT NOT NULL DEFAULT 'active',
  status_note TEXT,
  last_sent_at TIMESTAMPTZ,
  last_sent_day INTEGER,
  unsubscribe_token TEXT NOT NULL DEFAULT encode(gen_random_bytes(24), 'hex'),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT follow_up_status_check CHECK (status IN ('active','paused','completed','unsubscribed')),
  CONSTRAINT follow_up_day_check CHECK (current_day BETWEEN 1 AND 41)
);

CREATE UNIQUE INDEX follow_up_subscribers_email_lower_idx
  ON public.follow_up_subscribers (LOWER(email));
CREATE INDEX follow_up_subscribers_status_idx
  ON public.follow_up_subscribers (status, current_day);
CREATE UNIQUE INDEX follow_up_subscribers_token_idx
  ON public.follow_up_subscribers (unsubscribe_token);

GRANT ALL ON public.follow_up_subscribers TO service_role;

ALTER TABLE public.follow_up_subscribers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "no public access" ON public.follow_up_subscribers
  FOR SELECT TO anon, authenticated USING (false);

CREATE OR REPLACE FUNCTION public.tg_follow_up_touch()
RETURNS TRIGGER LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER follow_up_subscribers_touch
BEFORE UPDATE ON public.follow_up_subscribers
FOR EACH ROW EXECUTE FUNCTION public.tg_follow_up_touch();
