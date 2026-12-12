-- Back up weekly planner tasks and research notebook entries with the rest of a user's study data.
ALTER TABLE public.user_study_data
  ADD COLUMN IF NOT EXISTS planner_tasks jsonb NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS research_notes jsonb NOT NULL DEFAULT '[]'::jsonb;
