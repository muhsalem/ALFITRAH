CREATE TABLE public.admin_filename_template_history (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid NOT NULL,
  name text NOT NULL,
  template text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, DELETE ON public.admin_filename_template_history TO authenticated;
GRANT ALL ON public.admin_filename_template_history TO service_role;

ALTER TABLE public.admin_filename_template_history ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users manage own template history"
  ON public.admin_filename_template_history
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE INDEX admin_filename_template_history_user_name_created_idx
  ON public.admin_filename_template_history (user_id, name, created_at DESC);