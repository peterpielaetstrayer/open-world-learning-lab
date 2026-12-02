-- Align Module 2 Day 7 and Portfolio copy while final submission and scoring remain held.
-- Changes two instruction fields only. Run manually after separate authorization.
begin;
set local lock_timeout = '3s';
lock table public.pll_activities in share row exclusive mode;
lock table public.pll_submissions, public.pll_rubric_scores in share mode;

do $copy$
declare
  target constant uuid := '99dc9de5-bfbf-4891-8f5e-444212ec2073';
  changed integer;
begin
  if not exists (select 1 from public.pll_courses where id = target and slug = 'project-launch-lab')
    or (select count(*) from pg_policies where schemaname = 'public'
      and permissive = 'RESTRICTIVE' and roles = array['authenticated']::name[]
      and (tablename, policyname, cmd) in (
        ('pll_submissions', 'pll_launch_portfolio_submission_hold', 'INSERT'),
        ('pll_rubric_scores', 'pll_launch_portfolio_score_insert_hold', 'INSERT'),
        ('pll_rubric_scores', 'pll_launch_portfolio_score_update_hold', 'UPDATE')
      )) <> 3
  then raise exception 'Portfolio copy preconditions failed.'; end if;

  update public.pll_activities a
  set instructions = candidate.desired
  from (values
    ('1fd8826c-50e2-4933-9b3d-d158f36836e5'::uuid, 'launch-portfolio', $portfolio_copy$### Launch Portfolio

Your Launch Portfolio brings together your project direction, a workable plan, your first action or an authentic obstacle, the evidence you gathered, and what you learned. You are not graded on having a perfect project or guaranteed success. You are graded on how clearly you reason, use evidence, consider feedback, and justify what to do next.

### Prepare your portfolio

1. State the project direction you chose in Module 1 and why it matters to you or a community you care about.

2. Present a launch plan with at least three ordered milestones, relevant resources, one meaningful constraint, and how you will address it.

3. Describe one safe, bounded first action and the evidence that would help you judge its value. Attempt it when safe and feasible. If you cannot attempt it, document the authentic obstacle, the preparation you completed, and a realistic alternative or next opportunity.

4. Provide inspectable evidence of your attempt or obstacle: for example, a brief observation log, dated draft, sketch, non-identifying photograph, or a dated account of a barrier. Respect others' privacy.

5. Explain how evidence and feedback from your First Move Card informed a revision—or why retaining your original plan is reasonable. Identify a credible next step and one remaining uncertainty.

6. Label the major planning components in your portfolio (purpose, milestones, resources, constraints, first action, and evidence) and include your completed first-action checklist. Explain at least one limit of what the available evidence or feedback can establish.

### Prepare your portfolio

Prepare one organized portfolio with the six labeled components, your evidence, and your feedback-based next-step reasoning. Final submission and scoring are on hold. Use the preparation template below while you work. Once submission is available, follow your facilitator’s instructions for the LMS response box or an equivalent accessible private format. Keep personal information and evidence out of course discussions.$portfolio_copy$, $portfolio_copy$Your Launch Portfolio brings together your project direction, a workable plan, your first action or an authentic obstacle, the evidence you gathered, and what you learned. You are not graded on having a perfect project or guaranteed success. You are graded on how clearly you reason, use evidence, consider feedback, and justify what to do next.

### Prepare your portfolio

1. State the project direction you chose in Module 1 and why it matters to you or a community you care about.

2. Present a launch plan with at least three ordered milestones, relevant resources, one meaningful constraint, and how you will address it.

3. Describe one safe, bounded first action and the evidence that would help you judge its value. Attempt it when safe and feasible. If you cannot attempt it, document the authentic obstacle, the preparation you completed, and a realistic alternative or next opportunity.

4. Provide inspectable evidence of your attempt or obstacle: for example, a brief observation log, dated draft, sketch, non-identifying photograph, or a dated account of a barrier. Respect others' privacy.

5. Explain how evidence and feedback from your First Move Card informed a revision—or why retaining your original plan is reasonable. Identify a credible next step and one remaining uncertainty.

6. Label the major planning components in your portfolio (purpose, milestones, resources, constraints, first action, and evidence) and include your completed first-action checklist. Explain at least one limit of what the available evidence or feedback can establish.

### Portfolio format

Organize your response under the six labels above. Include inspectable evidence, feedback and your evidence-based next decision. Use the editable template and the 60-point rubric to check your work. Leave out identifying details and keep your portfolio out of course discussions.$portfolio_copy$),
    ('a54fd4fb-c51b-41ca-b15b-b4ffd74061aa'::uuid, 'module-two-introduction', $portfolio_copy$# Welcome to Module 2: Plan & Launch

You chose a direction. Now you'll turn it into a manageable first move. You'll learn planning concepts, study Maya's school-garden example, practice recognizing safe actions and useful evidence, and enter First Move Studio to apply the same ideas to a new situation. You'll create a First Move Card, receive feedback, and decide whether to revise or retain your plan. The Launch Portfolio will show what you tried—or the honest barrier you encountered—and the next decision you can justify.

## Assigned reading — An Informative First Move

A first action does not need to complete a project. Its job is to help you learn something useful while staying safe and realistic.

Begin with your **purpose**: what are you trying to improve, create or understand? Next, identify **milestones**—at least three ordered stages that take you from preparation toward a possible outcome. A milestone tells you what progress could look like, not what must happen no matter what.

Then list **resources** and **constraints**. Resources might include time, information, a workspace or permission from a responsible adult. Constraints are things that may limit your action: a busy schedule, unavailable materials, privacy concerns or school rules. A thoughtful plan includes what you would do if a constraint matters.

Choose one **bounded action**. It should be small enough to do safely and informative enough to help you decide what comes next. For a school garden, the bounded action may be to ask a staff sponsor what permission is needed and sketch a possible single bed, not to start digging without permission.

Finally, distinguish **prediction** from **evidence**. “I think students will like my idea” is a prediction. “Three people I asked could explain the draft clearly” is an observation, though the observation still cannot prove that everyone will like it. Be specific about what you actually learned and what remains uncertain.

When feedback arrives, you do not have to agree automatically. Consider the comment, ask whether evidence supports it, and either revise your decision or explain why you are keeping it.

**Try this:** For a project you care about, write one safe first action, one thing that could stop it, one possible observation and one thing that observation would **not** prove.

Read this before Maya's worked example and the guided checks. Your actions must be safe, bounded and honest.

### By the end of this module

- Analyze how a purpose, ordered milestones, and constraints shape a plan.
- Develop and revise a safe first move using facilitator feedback and actual evidence or an honest account of a barrier.
- Explain what you learned, what remains uncertain, and one justified next move in your Launch Portfolio.

Follow the module in order. Share the First Move Card with your facilitator. Return for the feedback before completing Respond to Feedback and acting on your plan.

### Plan your week

Day 1 is when your facilitator opens this module. Share your First Move Card by Day 3. Review the facilitator’s feedback and complete your revision or retention note by Day 5. Day 7 is the Launch Portfolio preparation milestone. Prepare it after documenting a safe attempt or a genuine barrier. Final submission and scoring are on hold. If feedback is late, save your draft and ask the facilitator how to proceed.$portfolio_copy$, $portfolio_copy$# Welcome to Module 2: Plan & Launch

You chose a direction. Now you'll turn it into a manageable first move. You'll learn planning concepts, study Maya's school-garden example, practice recognizing safe actions and useful evidence, and enter First Move Studio to apply the same ideas to a new situation. You'll create a First Move Card, receive feedback, and decide whether to revise or retain your plan. The Launch Portfolio will show what you tried—or the honest barrier you encountered—and the next decision you can justify.

## Assigned reading — An Informative First Move

A first action does not need to complete a project. Its job is to help you learn something useful while staying safe and realistic.

Begin with your **purpose**: what are you trying to improve, create or understand? Next, identify **milestones**—at least three ordered stages that take you from preparation toward a possible outcome. A milestone tells you what progress could look like, not what must happen no matter what.

Then list **resources** and **constraints**. Resources might include time, information, a workspace or permission from a responsible adult. Constraints are things that may limit your action: a busy schedule, unavailable materials, privacy concerns or school rules. A thoughtful plan includes what you would do if a constraint matters.

Choose one **bounded action**. It should be small enough to do safely and informative enough to help you decide what comes next. For a school garden, the bounded action may be to ask a staff sponsor what permission is needed and sketch a possible single bed, not to start digging without permission.

Finally, distinguish **prediction** from **evidence**. “I think students will like my idea” is a prediction. “Three people I asked could explain the draft clearly” is an observation, though the observation still cannot prove that everyone will like it. Be specific about what you actually learned and what remains uncertain.

When feedback arrives, you do not have to agree automatically. Consider the comment, ask whether evidence supports it, and either revise your decision or explain why you are keeping it.

**Try this:** For a project you care about, write one safe first action, one thing that could stop it, one possible observation and one thing that observation would **not** prove.

Read this before Maya's worked example and the guided checks. Your actions must be safe, bounded and honest.

### By the end of this module

- Analyze how a purpose, ordered milestones, and constraints shape a plan.
- Develop and revise a safe first move using facilitator feedback and actual evidence or an honest account of a barrier.
- Explain what you learned, what remains uncertain, and one justified next move in your Launch Portfolio.

Follow the module in order. Share the First Move Card with your facilitator. Return for the feedback before completing Respond to Feedback and acting on your plan.

### Plan your week

Day 1 begins when the facilitator opens Module 2. The First Move Card milestone is Day 3. The feedback-based revision or retention note is due by Day 5. If feedback is pending, keep a draft and ask the facilitator how to proceed. Use the Portfolio pacing guidance here for the Day 7 milestone.$portfolio_copy$)
  ) as candidate(id, slug, expected, desired)
  where a.course_id = target and a.id = candidate.id and a.slug = candidate.slug
    and a.is_published and a.instructions = candidate.expected;
  get diagnostics changed = row_count;
  if changed <> 2 then
    raise exception 'Portfolio copy expected two exact activity baselines; matched %.', changed;
  end if;
end
$copy$;

commit;
