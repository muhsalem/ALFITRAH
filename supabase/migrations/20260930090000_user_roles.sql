-- Role-based access for admin / editorial tooling.
-- Server functions call public.has_role() (or read user_roles via service_role)
-- to gate every admin endpoint. Grant the first admin manually:
--   INSERT INTO public.user_roles (user_id, role) VALUES ('<auth.users.id>', 'admin');

DO $$ BEGIN
  CREATE TYPE public.app_role AS ENUM ('admin', 'translator');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

CREATE TABLE IF NOT EXISTS public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);

GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Users may see their own roles; nobody can write through the API.
DROP POLICY IF EXISTS "users read own roles" ON public.user_roles;
CREATE POLICY "users read own roles" ON public.user_roles
  FOR SELECT TO authenticated USING (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role
  );
$$;

REVOKE ALL ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;

-- A/B stats aggregate is SECURITY DEFINER; keep it server-only.
DO $$ BEGIN
  EXECUTE (
    SELECT string_agg(format('REVOKE ALL ON FUNCTION %s FROM PUBLIC, anon, authenticated;', p.oid::regprocedure), ' ')
    FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
    WHERE n.nspname = 'public' AND p.proname = 'get_ab_stats_v2'
  );
EXCEPTION WHEN others THEN NULL;
END $$;
