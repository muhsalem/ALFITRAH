-- user_roles / has_role() already exist (drizzle/migrations/0000_cms_and_roles.sql).
-- requireAdmin / requireEditor (src/integrations/supabase/admin-middleware.ts) read them
-- server-side. Grant the first admin manually:
--   INSERT INTO public.user_roles (user_id, role) VALUES ('<auth.users.id>', 'admin');

-- The A/B stats aggregate is SECURITY DEFINER and bypasses RLS; keep it server-only
-- (called through supabaseAdmin from the admin-gated getAbStats).
DO $$
DECLARE fn regprocedure;
BEGIN
  FOR fn IN
    SELECT p.oid::regprocedure FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
    WHERE n.nspname = 'public' AND p.proname = 'get_ab_stats_v2'
  LOOP
    EXECUTE format('REVOKE ALL ON FUNCTION %s FROM PUBLIC, anon, authenticated', fn);
    EXECUTE format('GRANT EXECUTE ON FUNCTION %s TO service_role', fn);
  END LOOP;
END $$;
