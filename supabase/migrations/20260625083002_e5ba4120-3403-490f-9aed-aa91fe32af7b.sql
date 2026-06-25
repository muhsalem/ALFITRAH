
CREATE TABLE public.journey_progress (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  step_id text NOT NULL,
  completed_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, step_id)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.journey_progress TO authenticated;
GRANT ALL ON public.journey_progress TO service_role;
ALTER TABLE public.journey_progress ENABLE ROW LEVEL SECURITY;
CREATE POLICY "users manage own journey progress"
  ON public.journey_progress FOR ALL
  TO authenticated
  USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE INDEX journey_progress_user_idx ON public.journey_progress(user_id);
