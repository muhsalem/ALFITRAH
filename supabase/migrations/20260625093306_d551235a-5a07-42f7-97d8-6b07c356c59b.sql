CREATE TABLE public.gift_requests (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  reference_number TEXT NOT NULL UNIQUE,
  request_type TEXT NOT NULL CHECK (request_type IN ('gift_box','dawah_flash')),
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  country TEXT,
  address TEXT,
  language TEXT,
  size TEXT,
  note TEXT,
  status TEXT NOT NULL DEFAULT 'received' CHECK (status IN ('received','preparing','shipped','delivered','cancelled')),
  status_note TEXT,
  lang TEXT NOT NULL DEFAULT 'ar',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT ALL ON public.gift_requests TO service_role;
ALTER TABLE public.gift_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "no public access" ON public.gift_requests FOR SELECT TO anon, authenticated USING (false);

CREATE INDEX gift_requests_reference_idx ON public.gift_requests (reference_number);