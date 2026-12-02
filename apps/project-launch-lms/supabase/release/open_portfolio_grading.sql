-- Manual release: obtain explicit Portfolio approval after authenticated acceptance.
-- This project orders the publication and Portfolio decisions independently.
begin;
set local lock_timeout = '3s';
lock table public.pll_rubric_criteria, public.pll_activities in share row exclusive mode;
lock table public.pll_submissions, public.pll_rubric_scores in access exclusive mode;
do $grading$
declare target_course uuid;
begin
  select id into strict target_course from public.pll_courses where slug='project-launch-lab';
  if target_course <> '99dc9de5-bfbf-4891-8f5e-444212ec2073'::uuid
    or (select count(*) from pg_class where relrowsecurity and oid in
      ('public.pll_submissions'::regclass, 'public.pll_rubric_scores'::regclass)) <> 2
    or (select count(*) from pg_policies where schemaname = 'public'
      and permissive = 'RESTRICTIVE' and roles = array['authenticated']::name[]
      and (tablename, policyname, cmd) in (
        ('pll_submissions', 'pll_launch_portfolio_submission_hold', 'INSERT'),
        ('pll_rubric_scores', 'pll_launch_portfolio_score_insert_hold', 'INSERT'),
        ('pll_rubric_scores', 'pll_launch_portfolio_score_update_hold', 'UPDATE')
      )) <> 3
    or exists (
      select 1 from public.pll_submissions s join public.pll_activities a on a.id = s.activity_id
      where a.course_id = target_course and a.slug = 'launch-portfolio'
    )
    or exists (
      select 1 from public.pll_rubric_scores s join public.pll_activities a on a.id = s.activity_id
      where a.course_id = target_course and a.slug = 'launch-portfolio'
    )
    or (select count(*) from public.pll_activities a join (values
        ('1fd8826c-50e2-4933-9b3d-d158f36836e5'::uuid, 'launch-portfolio', '376b5ff0324b0ad905203fdc351b5fc7'),
        ('a54fd4fb-c51b-41ca-b15b-b4ffd74061aa'::uuid, 'module-two-introduction', '09a6e3ffb5695f3c107c7dfbf0532ffa')
      ) as expected(id, slug, copy_digest) on expected.id = a.id and expected.slug = a.slug
      where a.course_id = target_course and a.is_published
        and md5(convert_to(a.instructions, 'UTF8')) = expected.copy_digest) <> 2
    or (select count(*) from public.pll_activities where slug='launch-portfolio')<>1
    or (select count(*) from public.pll_activities where course_id=target_course and is_published)<>18
    or not exists (
      select 1 from public.pll_activities a
      join public.pll_rubric_criteria c on c.activity_id=a.id and c.course_id=a.course_id
      where a.course_id=target_course and a.slug='launch-portfolio' and a.is_published
      group by a.id having count(*)=4 and bool_and(c.maximum_points=15)
        and array_agg(c.title::text order by c.position)=array[
          'Purpose and planning coherence','Resources, constraints, and feasibility',
          'First action and evidence interpretation','Feedback, revision, and next decision'
        ]::text[]
    )
    or not exists (
      select 1 from pg_catalog.pg_trigger
      where tgrelid='public.pll_rubric_scores'::pg_catalog.regclass
        and tgname='pll_portfolio_score_band' and tgenabled='O'
    )
  then raise exception 'Portfolio release preconditions failed.'; end if;
end
$grading$;
drop policy pll_launch_portfolio_submission_hold on public.pll_submissions;
drop policy pll_launch_portfolio_score_insert_hold on public.pll_rubric_scores;
drop policy pll_launch_portfolio_score_update_hold on public.pll_rubric_scores;
commit;
