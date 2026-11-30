-- Manual rollback after a separately approved Portfolio opening.
-- Recreate the three original policy bodies. Preserve any assessment records.
begin;
set local lock_timeout = '3s';
lock table public.pll_submissions, public.pll_rubric_scores in access exclusive mode;

do $restore$
begin
  if not exists (
    select 1 from public.pll_courses
    where id = '99dc9de5-bfbf-4891-8f5e-444212ec2073' and slug = 'project-launch-lab'
  ) or (
    select count(*) from pg_class where relrowsecurity
      and oid in ('public.pll_submissions'::regclass, 'public.pll_rubric_scores'::regclass)
  ) <> 2 or exists (
    select 1 from pg_policies where schemaname = 'public'
      and (tablename, policyname) in (
        ('pll_submissions', 'pll_launch_portfolio_submission_hold'),
        ('pll_rubric_scores', 'pll_launch_portfolio_score_insert_hold'),
        ('pll_rubric_scores', 'pll_launch_portfolio_score_update_hold')
      )
  ) then
    raise exception 'Portfolio restore refused: course, RLS, or initial hold state differs.';
  end if;
end
$restore$;

CREATE POLICY pll_launch_portfolio_submission_hold
  ON public.pll_submissions
  AS RESTRICTIVE
  FOR INSERT
  TO authenticated
  WITH CHECK (
    NOT EXISTS (
      SELECT 1
      FROM public.pll_activities AS activity
      WHERE activity.id = pll_submissions.activity_id
        AND activity.course_id = pll_submissions.course_id
        AND activity.slug = 'launch-portfolio'
    )
  );

CREATE POLICY pll_launch_portfolio_score_insert_hold
  ON public.pll_rubric_scores AS RESTRICTIVE
  FOR INSERT TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.pll_activities a
      WHERE a.id=pll_rubric_scores.activity_id
        AND a.course_id=pll_rubric_scores.course_id
        AND a.slug <> 'launch-portfolio'
    )
  );

CREATE POLICY pll_launch_portfolio_score_update_hold
  ON public.pll_rubric_scores AS RESTRICTIVE
  FOR UPDATE TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.pll_activities a
      WHERE a.id=pll_rubric_scores.activity_id
        AND a.course_id=pll_rubric_scores.course_id
        AND a.slug <> 'launch-portfolio'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.pll_activities a
      WHERE a.id=pll_rubric_scores.activity_id
        AND a.course_id=pll_rubric_scores.course_id
        AND a.slug <> 'launch-portfolio'
    )
  );

commit;
