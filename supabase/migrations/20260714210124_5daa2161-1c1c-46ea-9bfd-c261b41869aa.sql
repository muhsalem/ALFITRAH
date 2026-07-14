
CREATE TABLE public.gift_invites (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  token text NOT NULL UNIQUE,
  sender_name text NOT NULL,
  sender_email text,
  recipient_name text,
  recipient_email text,
  message text NOT NULL,
  journey_path text NOT NULL DEFAULT '/journey',
  lang text NOT NULL DEFAULT 'ar',
  opened_at timestamp with time zone,
  last_visited_at timestamp with time zone,
  visit_count integer NOT NULL DEFAULT 0,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);
GRANT ALL ON public.gift_invites TO service_role;
ALTER TABLE public.gift_invites ENABLE ROW LEVEL SECURITY;
CREATE POLICY "deny all gift_invites" ON public.gift_invites AS RESTRICTIVE FOR ALL TO anon, authenticated USING (false) WITH CHECK (false);
CREATE INDEX gift_invites_token_idx ON public.gift_invites(token);
