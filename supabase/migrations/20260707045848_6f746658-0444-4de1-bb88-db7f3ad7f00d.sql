CREATE TABLE public.buddy_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_number text NOT NULL UNIQUE,
  name text NOT NULL,
  email text,
  lang text NOT NULL DEFAULT 'ar',
  country text,
  gender text,
  age_range text,
  timezone text,
  notes text,
  status text NOT NULL DEFAULT 'pending',
  status_note text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT ALL ON public.buddy_requests TO service_role;

ALTER TABLE public.buddy_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "no public access" ON public.buddy_requests FOR SELECT TO anon, authenticated USING (false);

CREATE TRIGGER buddy_requests_touch BEFORE UPDATE ON public.buddy_requests
  FOR EACH ROW EXECUTE FUNCTION public.tg_follow_up_touch();