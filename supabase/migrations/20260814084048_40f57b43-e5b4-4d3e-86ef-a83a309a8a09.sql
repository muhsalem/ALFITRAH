CREATE TABLE public.content_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_number text NOT NULL DEFAULT ('RPT-' || upper(substr(encode(extensions.gen_random_bytes(4),'hex'),1,8))),
  path text NOT NULL,
  page_title text,
  kind text NOT NULL DEFAULT 'other',
  message text NOT NULL,
  email text,
  lang text NOT NULL DEFAULT 'ar',
  status text NOT NULL DEFAULT 'received',
  status_note text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.content_reports TO service_role;
ALTER TABLE public.content_reports ENABLE ROW LEVEL SECURITY;
CREATE POLICY "content_reports_no_public_access" ON public.content_reports AS RESTRICTIVE FOR ALL TO anon, authenticated USING (false) WITH CHECK (false);
CREATE TRIGGER content_reports_touch BEFORE UPDATE ON public.content_reports FOR EACH ROW EXECUTE FUNCTION public.tg_follow_up_touch();

CREATE TABLE public.content_review_audit (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  path text NOT NULL,
  action text NOT NULL,
  actor text NOT NULL DEFAULT 'system',
  note text,
  meta jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.content_review_audit TO service_role;
ALTER TABLE public.content_review_audit ENABLE ROW LEVEL SECURITY;
CREATE POLICY "content_review_audit_no_public_access" ON public.content_review_audit AS RESTRICTIVE FOR ALL TO anon, authenticated USING (false) WITH CHECK (false);

CREATE TABLE public.translation_reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  path text NOT NULL,
  lang text NOT NULL,
  source text NOT NULL DEFAULT 'auto',
  status text NOT NULL DEFAULT 'pending',
  score integer,
  issues jsonb NOT NULL DEFAULT '[]'::jsonb,
  reviewer text,
  reviewer_note text,
  reviewed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.translation_reviews TO service_role;
ALTER TABLE public.translation_reviews ENABLE ROW LEVEL SECURITY;
CREATE POLICY "translation_reviews_no_public_access" ON public.translation_reviews AS RESTRICTIVE FOR ALL TO anon, authenticated USING (false) WITH CHECK (false);
CREATE TRIGGER translation_reviews_touch BEFORE UPDATE ON public.translation_reviews FOR EACH ROW EXECUTE FUNCTION public.tg_follow_up_touch();

CREATE INDEX idx_content_reports_created ON public.content_reports (created_at DESC);
CREATE INDEX idx_content_review_audit_path ON public.content_review_audit (path, created_at DESC);
CREATE INDEX idx_translation_reviews_path_lang ON public.translation_reviews (path, lang, created_at DESC);