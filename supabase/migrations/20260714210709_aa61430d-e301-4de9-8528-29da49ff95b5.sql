CREATE TABLE public.ab_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  visitor_id text NOT NULL,
  experiment text NOT NULL,
  variant text NOT NULL,
  event text NOT NULL,
  meta jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX ab_events_experiment_variant_event_idx
  ON public.ab_events (experiment, variant, event);
CREATE INDEX ab_events_created_at_idx
  ON public.ab_events (created_at DESC);

GRANT ALL ON public.ab_events TO service_role;

ALTER TABLE public.ab_events ENABLE ROW LEVEL SECURITY;

-- Deny-all: no anon or authenticated access. Server functions use service_role.
CREATE POLICY "ab_events_no_public_access"
  ON public.ab_events FOR ALL
  USING (false) WITH CHECK (false);