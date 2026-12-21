ALTER TABLE public.gift_invites
  ADD COLUMN IF NOT EXISTS manage_token text NOT NULL DEFAULT encode(extensions.gen_random_bytes(24), 'hex');

CREATE UNIQUE INDEX IF NOT EXISTS gift_invites_manage_token_key ON public.gift_invites (manage_token);

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT coalesce(
    (_user_id = (SELECT auth.uid()) OR (SELECT auth.role()) = 'service_role')
    AND EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role),
    false
  )
$$;

REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;