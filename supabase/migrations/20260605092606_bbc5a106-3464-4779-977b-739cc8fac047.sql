CREATE TABLE public.contact_messages (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL CHECK (char_length(name) BETWEEN 1 AND 100),
  email TEXT CHECK (email IS NULL OR char_length(email) <= 255),
  message TEXT NOT NULL CHECK (char_length(message) BETWEEN 1 AND 2000),
  lang TEXT NOT NULL DEFAULT 'ar' CHECK (lang IN ('ar','en')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT INSERT ON public.contact_messages TO anon, authenticated;
GRANT ALL ON public.contact_messages TO service_role;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "anyone can submit a message" ON public.contact_messages FOR INSERT TO anon, authenticated WITH CHECK (true);