-- Restore prior enrolled Home and five Module 1 instructions.
-- Manual release only. Quiz, evaluation, assessment and member records are outside this transaction.
begin;
set local lock_timeout = '3s';
lock table public.pll_courses, public.pll_activities in share row exclusive mode;

do $release$
declare
  target constant uuid := '99dc9de5-bfbf-4891-8f5e-444212ec2073';
  expected_home constant text := $pll_copy$Welcome to Project Launch Lab. Bring a question or interest you want to explore. In two modules, you will compare two ideas, choose a direction and plan a small first action. Learn from what you observe, or document a genuine barrier if you cannot act safely.

### Discover & Define

Practice the three decision lenses in the guided lesson, then choose the optional Gauntlet or its text alternative. Apply relevance, feasibility and scope to two ideas of your own in the Project Direction Brief.

### Plan & Launch

Bring your chosen direction and open question into First Move Studio. Follow the examples to plan a safe first action, interpret evidence and use feedback to decide what to do next. The Launch Portfolio brings this work together.

### Finish the course

Review your facilitator’s comments in Feedback, take the ten-question knowledge quiz and complete the separate, ungraded course evaluation. For timing or access questions, open Course questions under Discussions.$pll_copy$;
  desired_home constant text := $pll_copy$Welcome to Project Launch Lab. Bring an interest or question you would like to explore. You will compare two possible directions, choose a feasible project, and learn something useful by trying a small first action.

### Discover & Define

Open Discover & Define and work through the available activities in order. Use the Gauntlet to see how relevance, feasibility, and scope affect a choice. Apply the same criteria to two ideas of your own and submit your Project Direction Brief.

### Plan & Launch

Bring your chosen direction into Plan & Launch. In First Move Studio, use Ari’s scenario to practice choosing a test and interpreting evidence. Share course questions in Discussions and read your facilitator’s comments under Feedback. Use the Launch Portfolio to document your plan, evidence, and next decision.

### Finish the course

Take the ten-question knowledge check. Review the feedback on your submissions and complete the course evaluation. Use Course questions in Discussions if you need help finding or completing a step.$pll_copy$;
  updated_count integer;
begin
  if not exists (
    select 1 from public.pll_courses
    where id = target and slug = 'project-launch-lab' and description = expected_home
  ) or (
    select count(*) from public.pll_activities where course_id = target and is_published
  ) <> 18 then
    raise exception 'Release refused: course identity, Home baseline or published count differs.';
  end if;
  if (
    select count(*) from pg_policies where schemaname = 'public'
    and permissive = 'RESTRICTIVE'
    and (tablename, policyname, cmd) in (
      ('pll_submissions', 'pll_launch_portfolio_submission_hold', 'INSERT'),
      ('pll_rubric_scores', 'pll_launch_portfolio_score_insert_hold', 'INSERT'),
      ('pll_rubric_scores', 'pll_launch_portfolio_score_update_hold', 'UPDATE')
    )
  ) <> 3 then
    raise exception 'Release refused: expected Portfolio hold policies are missing.';
  end if;

  update public.pll_activities a
  set instructions = candidate.desired
  from (values
    ('c99366c6-2d96-44ec-aeee-a00f4de50e82'::uuid, 'module-one-introduction', $pll_copy$# Welcome to Module 1: Discover & Define

You may have several interests and questions worth exploring. This module will help you narrow those possibilities without losing the reasons they matter to you. You will learn three lenses—relevance, feasibility and scope—then observe an example, try guided decisions, and compare two possibilities for your own project. After feedback, you'll submit a Project Direction Brief. The goal is a reasoned choice, not a perfect answer.

## Assigned reading — Three Lenses, One Decision

An interest is a starting point, not yet a project plan. “I like art,” for example, can lead to many directions: learning a drawing technique, making illustrations to explain a topic, or designing a small display for a school club. Your task is not to prove that one of these is objectively the best idea. It is to make a choice you can explain.

**Relevance:** Why does this direction matter to you or to a community you care about? Personal relevance can come from curiosity, usefulness, creativity, or a question you'd like to answer. A meaningful reason doesn't need to be dramatic.

**Feasibility:** What would it take to begin? Consider time, supplies, permissions, information and support. A project can matter a great deal and still be difficult to start right now. That doesn't make the idea bad; it may suggest a smaller first step.

**Scope:** How big is the idea? “Improve school lunches” is broad. “Compare the information available on two existing lunch menus and identify one detail that would make them easier to understand” is narrower and creates a specific question. Focus lets you gather evidence without claiming to solve the whole problem at once.

A **tradeoff** is something you accept when choosing one option over another. Maybe an idea is personally exciting but requires materials you don't have. Another idea may be less ambitious but easier to test. A strong decision recognizes both strengths and limitations.

**Try this:** Write two possible directions. For each, name one reason it matters, one constraint, and one way to narrow it. Which direction would you investigate first, and what could make you reconsider?

Use this reading to revisit the three decision lenses. The interactive lesson and your choice of Gauntlet or text-based practice will give you practice, and the Project Direction Brief will show how you use the lenses for your own idea.

Continue to Your Starting Point. Return to this reading whenever you need support.

### By the end of this module

- Identify at least two interests or questions that could become a project.
- Explain how relevance, feasibility, and scope apply to a supplied project example.
- Distinguish a broad project idea from a focused direction in a supplied example.

After the worked lesson, try the Gauntlet or use the included text case in Compare Two Directions. Carry a specific question from your Direction Brief into Module 2.

### Plan your week

Day 1 is when your facilitator opens this module. Share Compare Two Directions for formative feedback by Day 3. Submit the Project Direction Brief by Day 7 after considering any feedback. Check Course questions in Discussions for help with timing.$pll_copy$, $pll_copy$# Welcome to Module 1: Discover & Define

You may have several interests and questions worth exploring. This module will help you narrow those possibilities without losing the reasons they matter to you. You will learn three lenses—relevance, feasibility and scope—then observe an example, try guided decisions, and compare two possibilities for your own project. After feedback, you'll submit a Project Direction Brief. The goal is a reasoned choice, not a perfect answer.

## Assigned reading — Three Lenses, One Decision

An interest is a starting point, not yet a project plan. “I like art,” for example, can lead to many directions: learning a drawing technique, making illustrations to explain a topic, or designing a small display for a school club. Your task is not to prove that one of these is objectively the best idea. It is to make a choice you can explain.

**Relevance:** Why does this direction matter to you or to a community you care about? Personal relevance can come from curiosity, usefulness, creativity, or a question you'd like to answer. A meaningful reason doesn't need to be dramatic.

**Feasibility:** What would it take to begin? Consider time, supplies, permissions, information and support. A project can matter a great deal and still be difficult to start right now. That doesn't make the idea bad; it may suggest a smaller first step.

**Scope:** How big is the idea? “Improve school lunches” is broad. “Ask five willing students which lunch menu information is hardest to find, without collecting sensitive personal details” is narrower and creates a specific question. Focus lets you gather evidence without claiming to solve the whole problem at once.

A **tradeoff** is something you accept when choosing one option over another. Maybe an idea is personally exciting but requires materials you don't have. Another idea may be less ambitious but easier to test. A strong decision recognizes both strengths and limitations.

**Try this:** Write two possible directions. For each, name one reason it matters, one constraint, and one way to narrow it. Which direction would you investigate first, and what could make you reconsider?

Use this reading to revisit the three decision lenses. The interactive lesson and Gauntlet will give you practice, and the Project Direction Brief will show how you use the lenses for your own idea.

Continue to Your Starting Point. Return to this reading whenever you need support.

### By the end of this module

- Identify at least two interests or questions that could become a project.
- Apply relevance, feasibility, and scope to compare two possible directions.
- Justify a focused direction and explain a tradeoff in your Project Direction Brief.

After the worked lesson, try the Gauntlet or use the included text case in Compare Two Directions. Carry a specific question from your Direction Brief into Module 2.

### Plan your week

Day 1 is when your facilitator opens this module. Share Compare Two Directions for formative feedback by Day 3. Submit the Project Direction Brief by Day 7 after considering any feedback. Check Course questions in Discussions for help with timing.$pll_copy$),
    ('95b6a50a-a2e0-4648-9112-63122d7d28ca'::uuid, 'project-direction-lesson', $pll_copy$# Learn: Relevance, Feasibility and Scope

Watch Jordan use relevance, feasibility and scope to compare school-guide ideas. Then apply the same lenses in Tessa’s drawing scenario, the guided examples and your own working draft. Read the transcript if you prefer not to watch.

[[direction-video]]

[[project-direction-lesson]]

Use Save my lesson work to retain interactive progress. This teaching lesson does not require a final shared response.$pll_copy$, $pll_copy$# Learn: Relevance, Feasibility and Scope

Follow Tessa as she narrows an ambitious art idea. Learn the three decision lenses, try the guided choices, and read the explanatory feedback.

[[direction-video]]

[[project-direction-lesson]]

Use Save my lesson work to retain interactive progress. This teaching lesson does not require a final shared response.$pll_copy$),
    ('37b13f7b-9ba9-437d-9393-6a1be306093e'::uuid, 'gauntlet-practice', $pll_copy$Choose the optional game or the text example. Both routes let you consider a project choice, explore a tradeoff and prepare for your personal comparison. No game score is required.

[[gauntlet-bridge]]

Continue to Compare Two Directions to use the three lenses with your own project ideas. Keep a practice insight in your notes if useful.$pll_copy$, $pll_copy$### Practice choosing a project direction

In this module, identify interests or questions you care about, evaluate two project ideas, and choose a focused direction. The Gauntlet lets you practice with other learners' situations before applying the criteria to your own project.

### Before you play

Meaning asks why a project matters. Doability asks whether the learner can pursue it with the resources and time available. Focus asks whether its scope is clear enough to begin.

Watch for one choice that sounds promising but runs into a constraint. Think about what you would change to make the next step more useful.

### Choose the game or text case

If the game works for you, open it in a new tab, try a case, read the explanatory feedback, and return here. If you prefer text or cannot use the game, go to Compare Two Directions and use Devon’s park case. Either route prepares you for the same comparison.

https://project-launch-gauntlet.vercel.app/

### Carry one idea forward

Notice one constraint or tradeoff that changed the decision. You can jot it down here or keep it in your own notes. Complete your personal comparison in Compare Two Directions.$pll_copy$),
    ('de21596d-f136-4230-a1d4-bd38eca42387'::uuid, 'direction-comparison', $pll_copy$Use relevance, feasibility and scope to compare two possible projects. Explain their tradeoffs, choose a provisional direction, and identify what evidence or feedback might change your mind.

### Bring one decision into your comparison

If you used the Gauntlet or Devon’s text case in the previous activity, recall one constraint that changed what the learner could realistically do. You may also proceed directly to your own ideas. The optional practice insight is not a score or a required response. Compare two directions of your own.

[[direction-comparison]]

This practice is ungraded. Prepare your response, choose Save draft to keep working, then share with your facilitator when ready. Your shared version stays as a record of your original choice; you can explain later changes in another activity.$pll_copy$, $pll_copy$# Compare Two Directions

Use relevance, feasibility and scope to compare two possible projects. Explain their tradeoffs, choose a provisional direction, and identify what evidence or feedback might change your mind.

### Bring one decision into your comparison

If you completed the Project Launch Gauntlet, recall one choice where a constraint changed what the learner could realistically do. You can use the practice case below if you prefer to stay in this course.

Devon wants to share stories about a neighborhood park. Devon could interview strangers and publish photos immediately, or create a one-page draft from public information or original sketches and ask a trusted adult about permissions before reaching out. The draft keeps the project moving while Devon checks what permission is needed. What would Devon learn from the draft, and what would still be unknown?

With that tradeoff in mind, compare two directions of your own.

[[direction-comparison]]

This practice is ungraded. Prepare your response, choose Save draft to keep working, then share with your facilitator when ready. Your shared version stays as a record of your original choice; you can explain later changes in another activity.$pll_copy$),
    ('712ecb6a-00aa-4b40-82a4-43d60563760e'::uuid, 'project-direction-brief', $pll_copy$### Choose a project direction

Compare two ideas connected to an interest or question you care about. Explain why each matters to you, what you can do with the time and resources available, and how you would narrow its scope.

### Before you begin

Return to the Module 1 pacing guide and your Compare Two Directions notes. Check how much time you have before Day 7 and how much time you could realistically spend on your project. Identify the materials, information, workspace, permissions and trusted support you can actually access. If unsure, ask your facilitator or a trusted adult. Name a constraint or smaller alternative rather than assuming resources are available.

### Prepare your brief

1. Name the interest and describe both possible projects.
2. Compare the two using personal relevance, feasibility, and scope.
3. State the direction you chose and one tradeoff you accepted. If you received feedback, say what you used or why you set it aside. If feedback is still pending, name what you would ask the facilitator to review.
4. Name one question you still need to answer. Bring that question into Plan & Launch.

Submit one written brief in the course response box by Module 1, Day 7. Use the four numbered directions above as headings or clearly labeled sections; short paragraphs or organized bullets are fine. No special formatting, purchase, public posting or actual first attempt is required in Module 1. Consider safety and permission when describing what is realistic. Use the rubric below to check your reasoning. Use Save draft to keep working privately. Submit your final response when it is ready. If feedback is pending, follow step 3 rather than inventing comments.$pll_copy$, $pll_copy$### Choose a project direction

Compare two ideas connected to an interest or question you care about. Explain why each matters to you, what you can do with the time and resources available, and how you would narrow its scope.

### Submit your brief

1. Name the interest and describe both possible projects.
2. Compare the two using personal relevance, feasibility, and scope.
3. State the direction you chose and one tradeoff you accepted. If you received feedback, say what you used or why you set it aside. If feedback is still pending, name what you would ask the facilitator to review.
4. Name one question you still need to answer. Bring that question into Plan & Launch.

Write your response in the submission box. Use the rubric below to check your reasoning before submitting.$pll_copy$)
  ) as candidate(id, slug, expected, desired)
  where a.course_id = target and a.id = candidate.id and a.slug = candidate.slug
    and a.is_published and a.instructions = candidate.expected;
  get diagnostics updated_count = row_count;
  if updated_count <> 5 then
    raise exception 'Release refused: expected five exact activity baselines, matched %.', updated_count;
  end if;

  update public.pll_courses set description = desired_home where id = target;
end
$release$;

commit;
