CREATE TABLE public.admin_filename_templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  template text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, name)
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.admin_filename_templates TO authenticated;
GRANT ALL ON public.admin_filename_templates TO service_role;

ALTER TABLE public.admin_filename_templates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users manage their own filename templates"
  ON public.admin_filename_templates
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE TRIGGER tg_admin_filename_templates_touch
  BEFORE UPDATE ON public.admin_filename_templates
  FOR EACH ROW EXECUTE FUNCTION public.tg_follow_up_touch();

CREATE INDEX admin_filename_templates_user_created_idx
  ON public.admin_filename_templates (user_id, created_at DESC);