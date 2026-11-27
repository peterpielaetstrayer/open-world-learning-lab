-- Project Launch Lab final release candidate. Review and rehearse before running.
-- Deliberately placed in supabase/release, outside automatic migrations.
-- Changes only ten public quiz prompts/options and two activity instructions.
-- Academic source: LA 5.1 instructor packet and Nov 26 faculty feedback reconciliation.
begin;
set local lock_timeout = '5s';
set local statement_timeout = '30s';

lock table public.pll_quiz_attempts, public.pll_quiz_questions, public.pll_activities
  in share row exclusive mode;

do $release$
declare
  target constant uuid := '99dc9de5-bfbf-4891-8f5e-444212ec2073';
  quiz constant jsonb := $quiz_public$
[
  {
    "position": 1,
    "prior_prompt": "Ari has 20 minutes and wants to know whether they can enter on beat one. Which first action fits that question?",
    "prior_options": [
      "Record the entire tutorial series",
      "Record and play back just the count-in and first beat",
      "Ask whether the track sounds professional"
    ],
    "prompt": "Ari has 20 minutes and wants to know whether they can enter on beat one. Which first action fits that question?",
    "options": [
      "Record a short section from the middle of the track and listen for steady timing.",
      "Record and play back just the count-in and first beat.",
      "Read through the timing guide and mark where the first beat should fall."
    ]
  },
  {
    "position": 2,
    "prior_prompt": "What does personal relevance help you decide?",
    "prior_options": [
      "Whether the direction matters enough to pursue",
      "Whether you already have all the resources",
      "Whether the project fits on one page"
    ],
    "prompt": "What does personal relevance help you decide?",
    "options": [
      "Whether the direction connects to an interest or question that matters to you.",
      "Whether you can start with the time and materials you have.",
      "Whether the first version has a clear audience and boundary."
    ]
  },
  {
    "position": 3,
    "prior_prompt": "Which is the clearest example of narrowing scope?",
    "prior_options": [
      "Try every kind of rhythm tutorial",
      "Create one short track for a beginner learning to enter on beat one",
      "Buy equipment before defining the project"
    ],
    "prompt": "Which is the clearest example of narrowing scope?",
    "options": [
      "Make a collection of short rhythm tracks covering several skills for beginners.",
      "Create one short track for a beginner learning to enter on beat one.",
      "Keep the original tutorial plan but reduce the recording time."
    ]
  },
  {
    "position": 4,
    "prior_prompt": "Which question most directly checks feasibility?",
    "prior_options": [
      "Will it impress other people?",
      "What resources, time, and support do I actually have?",
      "Can I make the goal bigger?"
    ],
    "prompt": "Which question most directly checks feasibility?",
    "options": [
      "What question about the project matters most to me?",
      "What resources, time, and support do I actually have?",
      "What audience and deliverable will define the first version?"
    ]
  },
  {
    "position": 5,
    "prior_prompt": "A peer says your test is too broad. What is the most useful response?",
    "prior_options": [
      "Ask what part of the test could answer your immediate question",
      "Remove the feedback from your plan",
      "Complete the whole project before testing"
    ],
    "prompt": "A peer says your test is too broad. What is the most useful response?",
    "options": [
      "Ask which smaller part of the test could answer your immediate question.",
      "Keep the test as planned and ask for general feedback afterward.",
      "Shorten the test duration while keeping every original objective."
    ]
  },
  {
    "position": 6,
    "prior_prompt": "Ari misses beat one in two playbacks. What can they conclude?",
    "prior_options": [
      "The guide will fail for all beginners",
      "The cue needs revision in the current test setup",
      "The whole project should be abandoned"
    ],
    "prompt": "Ari misses beat one in two playbacks. What can they conclude?",
    "options": [
      "The cue is difficult for beginners in general.",
      "The result suggests revisiting the cue in this test setup.",
      "The result shows that a slower tempo will solve the problem."
    ]
  },
  {
    "position": 7,
    "prior_prompt": "Noise makes your recording unusable. What should your evidence record include?",
    "prior_options": [
      "A successful result you expected to see",
      "Only the date of the test",
      "What you tried, what blocked the observation, and what you will do next"
    ],
    "prompt": "Noise makes your recording unusable. What should your evidence record include?",
    "options": [
      "The original plan and the result you predicted before recording.",
      "The recording date and a description of the equipment used.",
      "What you tried, what blocked the observation, and what you will do next."
    ]
  },
  {
    "position": 8,
    "prior_prompt": "Which evidence would best show whether a revised cue helped Ari?",
    "prior_options": [
      "The size of the audio file",
      "A repeat of the same playback check after changing the cue",
      "A list of favorite songs"
    ],
    "prompt": "Which evidence would best show whether a revised cue helped Ari?",
    "options": [
      "A comparison of the two cues based on how polished they sound.",
      "A repeat of the same playback check after changing the cue.",
      "A recording using the revised cue and a different tempo."
    ]
  },
  {
    "position": 9,
    "prior_prompt": "What belongs in a Project Direction Brief?",
    "prior_options": [
      "A choice between ideas and the tradeoff behind it",
      "A completed final project",
      "A score with no explanation"
    ],
    "prompt": "Which response best demonstrates the purpose of a Project Direction Brief?",
    "options": [
      "A choice between ideas and the tradeoff behind it.",
      "A detailed schedule for carrying out a direction already chosen.",
      "A report of observations from testing a first action."
    ]
  },
  {
    "position": 10,
    "prior_prompt": "Which Launch Portfolio response makes the strongest case for a next move?",
    "prior_options": [
      "I will keep going because I like the idea",
      "My peer suggested a change, so I copied it",
      "I observed this result, considered this feedback, and chose this next step for this reason"
    ],
    "prompt": "Which Launch Portfolio response makes the strongest case for a next move?",
    "options": [
      "My direction matters to me, so I will continue with the current plan.",
      "My peer suggested a change, so I will try that change next.",
      "My observation and feedback support this next step, for these reasons."
    ]
  }
]
$quiz_public$::jsonb;
  activities constant jsonb := $portfolio_copy$
[
  {
    "slug": "launch-portfolio",
    "prior": "### Launch Portfolio\n\nYour Launch Portfolio brings together your project direction, a workable plan, your first action or an authentic obstacle, the evidence you gathered, and what you learned. You are not graded on having a perfect project or guaranteed success. You are graded on how clearly you reason, use evidence, consider feedback, and justify what to do next.\n\n### Prepare your portfolio\n\n1. State the project direction you chose in Module 1 and why it matters to you or a community you care about.\n\n2. Present a launch plan with at least three ordered milestones, relevant resources, one meaningful constraint, and how you will address it.\n\n3. Describe one safe, bounded first action and the evidence that would help you judge its value. Attempt it when safe and feasible. If you cannot attempt it, document the authentic obstacle, the preparation you completed, and a realistic alternative or next opportunity.\n\n4. Provide inspectable evidence of your attempt or obstacle: for example, a brief observation log, dated draft, sketch, non-identifying photograph, or a dated account of a barrier. Respect others' privacy.\n\n5. Explain how evidence and feedback from your First Move Card informed a revision—or why retaining your original plan is reasonable. Identify a credible next step and one remaining uncertainty.\n\n6. Label the major planning components in your portfolio (purpose, milestones, resources, constraints, first action, and evidence) and include your completed first-action checklist. Explain at least one limit of what the available evidence or feedback can establish.\n\n### Submission\n\nPaste one organized portfolio into the LMS response box. Include the six labeled components above, your evidence, and your feedback-based next-step reasoning. If you want to submit an accessible document, sketch, or non-identifying photo, arrange a private submission route with your facilitator before submitting. Keep personal information and evidence out of course discussions.",
    "instructions": "### Launch Portfolio\n\nYour Launch Portfolio brings together your project direction, a workable plan, your first action or an authentic obstacle, the evidence you gathered, and what you learned. You are not graded on having a perfect project or guaranteed success. You are graded on how clearly you reason, use evidence, consider feedback, and justify what to do next.\n\n### Prepare your portfolio\n\n1. State the project direction you chose in Module 1 and why it matters to you or a community you care about.\n\n2. Present a launch plan with at least three ordered milestones, relevant resources, one meaningful constraint, and how you will address it.\n\n3. Describe one safe, bounded first action and the evidence that would help you judge its value. Attempt it when safe and feasible. If you cannot attempt it, document the authentic obstacle, the preparation you completed, and a realistic alternative or next opportunity.\n\n4. Provide inspectable evidence of your attempt or obstacle: for example, a brief observation log, dated draft, sketch, non-identifying photograph, or a dated account of a barrier. Respect others' privacy.\n\n5. Explain how evidence and feedback from your First Move Card informed a revision—or why retaining your original plan is reasonable. Identify a credible next step and one remaining uncertainty.\n\n6. Label the major planning components in your portfolio (purpose, milestones, resources, constraints, first action, and evidence) and include your completed first-action checklist. Explain at least one limit of what the available evidence or feedback can establish.\n\n### Prepare your portfolio\n\nPrepare one organized portfolio with the six labeled components, your evidence, and your feedback-based next-step reasoning. Final submission and scoring are on hold. Use the preparation template below while you work. Once submission is available, follow your facilitator’s instructions for the LMS response box or an equivalent accessible private format. Keep personal information and evidence out of course discussions."
  },
  {
    "slug": "module-two-introduction",
    "prior": "# Welcome to Module 2: Plan & Launch\n\nYou chose a direction. Now you'll turn it into a manageable first move. You'll learn planning concepts, study Maya's school-garden example, practice recognizing safe actions and useful evidence, and enter First Move Studio to apply the same ideas to a new situation. You'll create a First Move Card, receive feedback, and decide whether to revise or retain your plan. The Launch Portfolio will show what you tried—or the honest barrier you encountered—and the next decision you can justify.\n\n## Assigned reading — An Informative First Move\n\nA first action does not need to complete a project. Its job is to help you learn something useful while staying safe and realistic.\n\nBegin with your **purpose**: what are you trying to improve, create or understand? Next, identify **milestones**—at least three ordered stages that take you from preparation toward a possible outcome. A milestone tells you what progress could look like, not what must happen no matter what.\n\nThen list **resources** and **constraints**. Resources might include time, information, a workspace or permission from a responsible adult. Constraints are things that may limit your action: a busy schedule, unavailable materials, privacy concerns or school rules. A thoughtful plan includes what you would do if a constraint matters.\n\nChoose one **bounded action**. It should be small enough to do safely and informative enough to help you decide what comes next. For a school garden, the bounded action may be to ask a staff sponsor what permission is needed and sketch a possible single bed, not to start digging without permission.\n\nFinally, distinguish **prediction** from **evidence**. “I think students will like my idea” is a prediction. “Three people I asked could explain the draft clearly” is an observation, though the observation still cannot prove that everyone will like it. Be specific about what you actually learned and what remains uncertain.\n\nWhen feedback arrives, you do not have to agree automatically. Consider the comment, ask whether evidence supports it, and either revise your decision or explain why you are keeping it.\n\n**Try this:** For a project you care about, write one safe first action, one thing that could stop it, one possible observation and one thing that observation would **not** prove.\n\nRead this before Maya's worked example and the guided checks. Your actions must be safe, bounded and honest.\n\n### By the end of this module\n\n- Analyze how a purpose, ordered milestones, and constraints shape a plan.\n- Develop and revise a safe first move using facilitator feedback and actual evidence or an honest account of a barrier.\n- Explain what you learned, what remains uncertain, and one justified next move in your Launch Portfolio.\n\nFollow the module in order. Share the First Move Card with your facilitator. Return for the feedback before completing Respond to Feedback and acting on your plan.\n\n### Plan your week\n\nDay 1 is when your facilitator opens this module. Share your First Move Card by Day 3. Review the facilitator’s feedback and complete your revision or retention note by Day 5. Submit your Launch Portfolio by Day 7 after documenting a safe attempt or a genuine barrier. If feedback is late, save your draft and ask the facilitator how to proceed.",
    "instructions": "# Welcome to Module 2: Plan & Launch\n\nYou chose a direction. Now you'll turn it into a manageable first move. You'll learn planning concepts, study Maya's school-garden example, practice recognizing safe actions and useful evidence, and enter First Move Studio to apply the same ideas to a new situation. You'll create a First Move Card, receive feedback, and decide whether to revise or retain your plan. The Launch Portfolio will show what you tried—or the honest barrier you encountered—and the next decision you can justify.\n\n## Assigned reading — An Informative First Move\n\nA first action does not need to complete a project. Its job is to help you learn something useful while staying safe and realistic.\n\nBegin with your **purpose**: what are you trying to improve, create or understand? Next, identify **milestones**—at least three ordered stages that take you from preparation toward a possible outcome. A milestone tells you what progress could look like, not what must happen no matter what.\n\nThen list **resources** and **constraints**. Resources might include time, information, a workspace or permission from a responsible adult. Constraints are things that may limit your action: a busy schedule, unavailable materials, privacy concerns or school rules. A thoughtful plan includes what you would do if a constraint matters.\n\nChoose one **bounded action**. It should be small enough to do safely and informative enough to help you decide what comes next. For a school garden, the bounded action may be to ask a staff sponsor what permission is needed and sketch a possible single bed, not to start digging without permission.\n\nFinally, distinguish **prediction** from **evidence**. “I think students will like my idea” is a prediction. “Three people I asked could explain the draft clearly” is an observation, though the observation still cannot prove that everyone will like it. Be specific about what you actually learned and what remains uncertain.\n\nWhen feedback arrives, you do not have to agree automatically. Consider the comment, ask whether evidence supports it, and either revise your decision or explain why you are keeping it.\n\n**Try this:** For a project you care about, write one safe first action, one thing that could stop it, one possible observation and one thing that observation would **not** prove.\n\nRead this before Maya's worked example and the guided checks. Your actions must be safe, bounded and honest.\n\n### By the end of this module\n\n- Analyze how a purpose, ordered milestones, and constraints shape a plan.\n- Develop and revise a safe first move using facilitator feedback and actual evidence or an honest account of a barrier.\n- Explain what you learned, what remains uncertain, and one justified next move in your Launch Portfolio.\n\nFollow the module in order. Share the First Move Card with your facilitator. Return for the feedback before completing Respond to Feedback and acting on your plan.\n\n### Plan your week\n\nDay 1 is when your facilitator opens this module. Share your First Move Card by Day 3. Review the facilitator’s feedback and complete your revision or retention note by Day 5. Day 7 is the Launch Portfolio preparation milestone. Prepare it after documenting a safe attempt or a genuine barrier. Final submission and scoring are on hold. If feedback is late, save your draft and ask the facilitator how to proceed."
  }
]
$portfolio_copy$::jsonb;
  expected_grading constant text := '2ea0e285ac97cefada08173c894e470fd5b51cd0ef0f75afc3a62dd44f007491';
  grading text;
  updated_count integer;
begin
  if not exists (select 1 from public.pll_courses where id = target and slug = 'project-launch-lab') then
    raise exception 'Release refused: Project Launch Lab course identity differs.';
  end if;
  if exists (select 1 from public.pll_quiz_attempts where course_id = target) then
    raise exception 'Release refused: quiz attempts exist; preserve their instrument and interpretation.';
  end if;
  if (select count(*) from public.pll_quiz_questions where course_id = target) <> 10 then
    raise exception 'Release refused: quiz does not have ten items.';
  end if;
  if (select count(*) from pg_policies
      where schemaname = 'public' and permissive = 'RESTRICTIVE'
        and (tablename, policyname, cmd) in (
          ('pll_submissions','pll_launch_portfolio_submission_hold','INSERT'),
          ('pll_rubric_scores','pll_launch_portfolio_score_insert_hold','INSERT'),
          ('pll_rubric_scores','pll_launch_portfolio_score_update_hold','UPDATE')
        )) <> 3 then
    raise exception 'Release refused: expected Portfolio hold policies are missing.';
  end if;

  select encode(sha256(convert_to(string_agg(correct_option::text || chr(10) || explanation,
      chr(10) order by position), 'UTF8')), 'hex') into grading
  from public.pll_quiz_questions where course_id = target;
  if grading is distinct from expected_grading then
    raise exception 'Release refused: current scoring or explanations differ from the LA 5.1 instrument.';
  end if;

  update public.pll_quiz_questions q
  set prompt = candidate.prompt, options = candidate.options
  from jsonb_to_recordset(quiz) as candidate(
    position smallint, prior_prompt text, prior_options text[], prompt text, options text[]
  )
  where q.course_id = target and q.position = candidate.position
    and q.prompt = candidate.prior_prompt and q.options = candidate.prior_options;
  get diagnostics updated_count = row_count;
  if updated_count <> 10 then
    raise exception 'Release refused: quiz content changed since review (% matching items).', updated_count;
  end if;

  update public.pll_activities a set instructions = candidate.instructions
  from jsonb_to_recordset(activities) as candidate(slug text, prior text, instructions text)
  where a.course_id = target and a.slug = candidate.slug and a.is_published
    and a.instructions = candidate.prior;
  get diagnostics updated_count = row_count;
  if updated_count <> 2 then
    raise exception 'Release refused: Portfolio or Module 2 instructions changed since review.';
  end if;

  select encode(sha256(convert_to(string_agg(correct_option::text || chr(10) || explanation,
      chr(10) order by position), 'UTF8')), 'hex') into grading
  from public.pll_quiz_questions where course_id = target;
  if grading is distinct from expected_grading then
    raise exception 'Release refused: grading fingerprint changed during the update.';
  end if;
end;
$release$;

commit;
