-- Experiments registry: manage A/B tests without touching code.
CREATE TABLE public.ab_experiments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text NOT NULL UNIQUE,
  name text NOT NULL,
  description text,
  variants text[] NOT NULL DEFAULT ARRAY['A','B']::text[],
  active boolean NOT NULL DEFAULT true,
  start_at timestamptz,
  end_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.ab_experiments TO authenticated;
GRANT ALL ON public.ab_experiments TO service_role;

ALTER TABLE public.ab_experiments ENABLE ROW LEVEL SECURITY;

-- Authenticated users can read; writes go through service_role via server fns.
CREATE POLICY "ab_experiments_read_authed"
  ON public.ab_experiments FOR SELECT
  TO authenticated
  USING (true);

-- Reuse the follow-up touch trigger for updated_at.
CREATE TRIGGER tg_ab_experiments_touch
  BEFORE UPDATE ON public.ab_experiments
  FOR EACH ROW EXECUTE FUNCTION public.tg_follow_up_touch();

-- Seed the first experiment so the existing FirstImpression test appears in the admin UI.
INSERT INTO public.ab_experiments (key, name, description, variants, active)
VALUES (
  'first_impression_v1',
  'الانطباع الأول',
  'A: الشهادات أوّلًا · B: الفاتحة أوّلًا',
  ARRAY['A','B']::text[],
  true
) ON CONFLICT (key) DO NOTHING;