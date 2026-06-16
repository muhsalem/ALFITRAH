
CREATE TABLE public.donations (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  receipt_number text NOT NULL UNIQUE,
  donor_name text NOT NULL,
  donor_email text,
  amount numeric(12,2) NOT NULL CHECK (amount > 0),
  currency text NOT NULL DEFAULT 'USD',
  donation_type text NOT NULL CHECK (donation_type IN ('waqf','sadaqah_jariyah')),
  purpose text,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','paid','failed','cancelled')),
  lang text NOT NULL DEFAULT 'ar',
  receipt_sent_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT ON public.donations TO anon;
GRANT SELECT, INSERT ON public.donations TO authenticated;
GRANT ALL ON public.donations TO service_role;

ALTER TABLE public.donations ENABLE ROW LEVEL SECURITY;

-- No public read; inserts go through server function with service role only.
CREATE POLICY "no public read" ON public.donations FOR SELECT TO anon, authenticated USING (false);
