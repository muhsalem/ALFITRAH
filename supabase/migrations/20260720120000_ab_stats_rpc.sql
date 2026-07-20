-- Create an optimized RPC for retrieving A/B stats with server-side aggregation and dynamic JSONB filters.
CREATE OR REPLACE FUNCTION public.get_ab_stats_v2(
  p_experiment text,
  p_primary_event text,
  p_from timestamp with time zone DEFAULT NULL,
  p_to timestamp with time zone DEFAULT NULL,
  p_meta_filters jsonb DEFAULT NULL
)
RETURNS jsonb AS $$
DECLARE
  v_totals jsonb;
  v_visitors jsonb;
  v_timeline jsonb;
  v_result jsonb;
BEGIN
  -- 1. Compute totals (variant -> event -> count)
  WITH filtered_events AS (
    SELECT 
      variant,
      event,
      visitor_id,
      created_at
    FROM public.ab_events
    WHERE experiment = p_experiment
      AND (p_from IS NULL OR created_at >= p_from)
      AND (p_to IS NULL OR created_at <= p_to)
      AND (
        p_meta_filters IS NULL OR 
        coalesce(
          (
            SELECT bool_and(
              (meta->>filter_key) = ANY(ARRAY(SELECT jsonb_array_elements_text(filter_vals)))
            )
            FROM jsonb_each(p_meta_filters) AS f(filter_key, filter_vals)
          ),
          true
        )
      )
  ),
  event_counts AS (
    SELECT 
      variant,
      event,
      count(*)::int as cnt
    FROM filtered_events
    GROUP BY variant, event
  ),
  totals_json AS (
    SELECT 
      variant,
      jsonb_object_agg(event, cnt) as events
    FROM event_counts
    GROUP BY variant
  )
  SELECT jsonb_object_agg(variant, events) INTO v_totals FROM totals_json;

  -- 2. Compute unique visitors (variant -> count)
  WITH filtered_events AS (
    SELECT 
      variant,
      visitor_id
    FROM public.ab_events
    WHERE experiment = p_experiment
      AND (p_from IS NULL OR created_at >= p_from)
      AND (p_to IS NULL OR created_at <= p_to)
      AND (
        p_meta_filters IS NULL OR 
        coalesce(
          (
            SELECT bool_and(
              (meta->>filter_key) = ANY(ARRAY(SELECT jsonb_array_elements_text(filter_vals)))
            )
            FROM jsonb_each(p_meta_filters) AS f(filter_key, filter_vals)
          ),
          true
        )
      )
  ),
  visitor_counts AS (
    SELECT 
      variant,
      count(DISTINCT visitor_id)::int as cnt
    FROM filtered_events
    GROUP BY variant
  )
  SELECT jsonb_object_agg(variant, cnt) INTO v_visitors FROM visitor_counts;

  -- 3. Compute hourly timeline
  WITH filtered_events AS (
    SELECT 
      event,
      date_trunc('hour', created_at AT TIME ZONE 'UTC') as bucket
    FROM public.ab_events
    WHERE experiment = p_experiment
      AND event IN ('assigned', 'impression', p_primary_event)
      AND (p_from IS NULL OR created_at >= p_from)
      AND (p_to IS NULL OR created_at <= p_to)
      AND (
        p_meta_filters IS NULL OR 
        coalesce(
          (
            SELECT bool_and(
              (meta->>filter_key) = ANY(ARRAY(SELECT jsonb_array_elements_text(filter_vals)))
            )
            FROM jsonb_each(p_meta_filters) AS f(filter_key, filter_vals)
          ),
          true
        )
      )
  ),
  hourly_counts AS (
    SELECT 
      bucket,
      event,
      count(*)::int as cnt
    FROM filtered_events
    GROUP BY bucket, event
  ),
  timeline_buckets AS (
    SELECT 
      to_char(bucket, 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"') as bucket_str,
      jsonb_object_agg(event, cnt) as counts
    FROM hourly_counts
    GROUP BY bucket
    ORDER BY bucket ASC
  )
  SELECT jsonb_agg(jsonb_build_object('bucket', bucket_str, 'counts', counts)) INTO v_timeline FROM timeline_buckets;

  -- Assemble final JSON
  v_result := jsonb_build_object(
    'totals', COALESCE(v_totals, '{}'::jsonb),
    'visitors', COALESCE(v_visitors, '{}'::jsonb),
    'timeline', COALESCE(v_timeline, '[]'::jsonb)
  );

  RETURN v_result;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
