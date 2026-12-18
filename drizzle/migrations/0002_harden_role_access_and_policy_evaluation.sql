DO $$ BEGIN IF EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND roles && ARRAY['public','anon']::name[] AND concat(qual,' ',with_check) ~ '(^|[^A-Za-z0-9_.]|public\.)has_role\(') THEN RAISE EXCEPTION 'has_role policies must target authenticated'; END IF; END $$;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;
ALTER POLICY "users manage own journey progress" ON public.journey_progress USING ((SELECT auth.uid()) = user_id) WITH CHECK ((SELECT auth.uid()) = user_id);
ALTER POLICY "Users manage their own filename templates" ON public.admin_filename_templates USING ((SELECT auth.uid()) = user_id) WITH CHECK ((SELECT auth.uid()) = user_id);
ALTER POLICY "Users manage own template history" ON public.admin_filename_template_history USING ((SELECT auth.uid()) = user_id) WITH CHECK ((SELECT auth.uid()) = user_id);
ALTER POLICY "Users read own roles" ON public.user_roles USING ((SELECT auth.uid()) = user_id);
DROP POLICY "deny_all_notify_templates_select" ON public.notify_templates;