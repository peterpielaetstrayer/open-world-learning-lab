# Project Launch Lab · Final release checkpoint

November 27, 2026 · LDT 560 Module 6

## Launch Portfolio release candidate

The enrolled course reads the existing course-scoped release check and compares the live rubric before enabling final submission or scoring. Day 7 is a preparation milestone while held and a submission milestone when open. The Module 2 introduction directs learners to the Portfolio activity for its response box. Existing published reviews remain visible if a hold is restored. The public reviewer shows the same assignment and rubric in read-only mode and directs visitors to the enrolled course for current availability. It does not read enrollment or assessment state, so no database permissions or new public endpoint are needed.

### Approval and release

1. Freeze the verified Git SHA and record the currently assigned production deployment as the rollback target. Complete the designated learner and facilitator walkthrough. Obtain separate approvals for the application promotion, instructional SQL, and Portfolio opening.
2. Stage that SHA under production configuration with the production aliases unassigned. Confirm both stable routes on the existing release and smoke-test the staged reviewer. Test signed-in surfaces with designated accounts only. Keep Portfolio writes held during this stage.
3. After authorization, check the course ID, published activity count, exact prior copy, three holds and rubric. Run `reconcile_course_framing_and_module_one.sql` for Home and five Module 1 fields, and `reconcile_portfolio_instruction_copy.sql` for the Module 2 introduction and Portfolio. Confirm all eight fields and all three holds. These scripts are independent guarded transactions. If the second fails, keep the hold and reverse the first if the bundled release is abandoned.
4. Promote the staged candidate. Verify stable course and reviewer URLs and held behavior. Obtain or confirm explicit Portfolio opening approval after the held smoke test. Run `open_portfolio_grading.sql`. It checks the exact approved two-field copy, course, RLS, active score trigger, four 15-point criteria, three restrictive policies and zero existing Portfolio finals/scores. It drops only the three temporary policies in a single transaction.
5. Reload learner and facilitator sessions. Confirm Day 7 submit guidance, final submission, four permitted score levels (15/10/5/0), publication and learner-visible feedback. The reviewer remains read-only. Verify privacy and guards using synthetic accounts. Keep submitted evidence, scores and feedback.
6. If Portfolio opening must be reversed, run `restore_portfolio_holds.sql` first and verify new submission/scoring are blocked. Preserve existing records and keep the current application if its only issue was the opening. For a broader rollback, reassign the prior production deployment, then undo Module 2 copy with `rollback_portfolio_instruction_copy.sql` and Home/Module 1 with `rollback_course_framing_and_module_one.sql`. Exact prior values and holds are required. A subsequent reopening after any final or score exists requires separate reconciliation and cannot use the first-opening script.

## November 30 completion candidate

The production alias remains on November 27 deployment `dpl_3oWT46VyjeAepYQ2zFNctZQZYwxv`, release `e51014b7d02d9abc8fc473fbfbd0ae5327b50f3c`. Production readback found 18 published activities, ten quiz items, zero quiz attempts and zero evaluation responses. The controlled production onboarding and Direction Brief review round trip passed after the November 27 handoff. Earlier sections below preserve historical gates.

### Candidate scope

- Shared narrow navigation keeps Evaluation on a balanced row and gives focus rings space. The shorter course masthead and Home entry put the first activity sooner in the reading order. The existing module-outline control stays above the focused heading after narrow-screen lesson transitions.
- Reviewer already had the Jordan/Tessa distinction, optional Gauntlet with Devon's text case, and the expanded Direction Brief guidance. The enrolled database did not. The forward and rollback scripts under `supabase/release/` cover the Home description and five Module 1 instruction records, using exact course ID, activity IDs, prior text, published count and restrictive-hold preconditions. Review and enrolled copy preserve their role-specific actions. The Resources link survives moving the game inside the bridge. Course outcomes, rubric criteria, point scales, quiz stems and keys are unchanged.
- Reviewer and enrolled evaluation already had the same revised ten statements. Both now import one instrument, preserving wording and order. Evaluation remains ungraded and account-associated, with facilitator access to submitted comments and a single response per account per course.
- The content transaction has its own approval and rollback, separate from both application promotion and any future Portfolio decision. Freeze and review the exact candidate. After authorization, apply the content script, compare all six delivered fields against the candidate and verify both course modes. Restore the application and use its companion content rollback if the coordinated release fails. Stop on drift.

### Cross-experience release reconciliation

The enrolled learner and facilitator use the same Studio shell and Supabase content. The read-only route shares CourseHome, CourseOutline, LessonContext, ActivityPacing, AssignmentList, CourseResources, LessonText, CourseMedia, and the academic rubric. It uses a curated snapshot for course copy and public quiz data. Submission, grading, feedback, and permissions belong to the enrolled workflow. Retain prior rendered reviewer evidence separately from real authenticated walkthroughs. The exact six-field release and its inverse, approved quiz public projection, and eight duplicated media and resource files are covered by automated parity checks.

The current held release may be accepted independently. Before any Portfolio opening, ship and accept matching Module 2 Day 7, assignment instructions, and reviewer status wording. The current reviewer hardcodes the hold and the enrolled Module 2 pacing text describes Day 7 preparation. Opening SQL alone would create a discrepancy. First accept the approved live submission milestone and role wording in an isolated release rehearsal, then authorize the exact application, copy change and hold removal. Confirm the permanent score trigger and row security after releasing only the three named restrictive policies. Reapply the existing guarded restoration if needed, preserving existing work and scores. The opening script now also requires RLS, the expected restrictive policies, and no target finals or scores before it can run.

### Original course requirements checklist

Evidence is mapped to the two-page USD Capstone LMS Course Requirements checklist, distinct from the Assignment 6.1 design scorecard and QA attestation.

| Original checklist requirement | Disposition |
| --- | --- |
| Course title | Present in published studio and public reviewer. |
| Course dates, where applicable | Relative course pacing: Module 1 days 3 and 7, Module 2 days 3, 5 and 7 for preparation. No cohort calendar is set. If a cohort is scheduled, the facilitator supplies calendar dates. |
| Prerequisites, where applicable | Home says no prior project-building experience or AI tools are required. |
| Facilitator bio and contact | Home names Peter and describes his role. It directs enrolled learners to Course questions for general help and private course responses for project-specific help. Check whether the assigned scorecard additionally expects an email channel. |
| Text welcome announcement | Facilitator's written welcome appears on course Home. A separately posted announcement was not verified. The welcome is visible without navigating to another page. |
| Course overview video | Home contains the course overview, caption track and text transcript. Previous production playback evidence applies. |
| Home description | Present in both modes. Candidate reconciles the sequence and optional practice while retaining role-specific actions. |
| Course learning outcomes | Six outcomes visible on Home. The candidate preserves their wording. |
| Q&A and peer-to-peer forums | Course questions and Peer feedback are present; prior role rehearsal covered posts/replies. Fresh separate-account browser forum acceptance remains open. |
| At least two content modules, including LDT 555 module | Discover & Define (7) and Plan & Launch (11), all published. |
| Module introductions and conclusions in both modules | Both intros and readings open the module. Both conclusions recap and hand off to the next stage. |
| MLOs mapped to CLOs in both modules | The existing `WHOLE_COURSE_ALIGNMENT_CROSSWALK_2026-11-24.md` records the instructional mapping. Confirm the faculty disposition of the foundational MLO versus independent graded-transfer distinction before attesting direct alignment. |
| Assigned readings in both modules | Three Lenses, One Decision and An Informative First Move; present within module intros and linked from Resources. |
| One original multimedia product in each module | Decision lenses film and interactive lesson in Module 1; First Move film and authored scenario in Module 2. Captions/transcripts available. Full sound-to-caption comparison remains open. |
| Other media, where applicable | Optional Gauntlet and NC State topic-narrowing resource. Devon's alternative provides in-course text practice when the game is unavailable. |
| At least one eligible activity per module with intro, directions, resources as applicable and due date | M1 Compare Two Directions by Day 3. M2 First Move Card by Day 3 with feedback/revision by Day 5. Both are individual artifacts. Peer discussion is available as optional practice. |
| One rubric-graded, MLO-aligned assignment per module, with intro, directions, format, submission requirements and due date | M1 Direction Brief with embedded 30-point rubric; production scored workflow verified. Candidate supplies preparation and format guidance. M2 Launch Portfolio with 60-point embedded rubric, preparation template and Day 7 preparation milestone. Production final submission/scoring remain held, so operational graded M2 delivery is unresolved. Direct MLO alignment disposition remains as noted above. |
| Additional formative or instructional experiences, as chosen | Entry reflection, case practice, worked examples, formative reviews, revision and exit reflection. |
| One LMS-graded ten-question quiz with correct and incorrect feedback | Present, aligned across reviewer and enrolled modes. Server-only grading, protected keys and one attempt per learner. Current authenticated browser receipt for a fresh attempt remains open. |
| Clearly identified summative assessment | Launch Portfolio. Design, rubric and preparation are visible. Functional production grading requires the explicit gate below. |
| Embedded resources | Two readings, project worksheets, first-action checklist, editable Portfolio template, media and transcripts in modules/Resources. |
| Course evaluation survey | Ten Level 1 items and optional comment. Design and single-response/privacy controls verified. Fresh full authenticated browser submission/receipt remains open. |

### Launch Portfolio decision

The original LMS rubric was three 10-point criteria. The submitted LA 4.1 design calls for four 15-point criteria, with 0/5/10/15 performance levels and a legitimate documented-barrier pathway. The submission hold initially closed a server-side gap while scoring was misaligned. Separate score insert/update holds prevented a final grade under the wrong rubric. The rubric and score-band trigger are now installed. Production readback found zero Portfolio finals and scores, all three restrictive policies and an active trigger.

The course checklist expects a rubric-graded assignment in each module. A visible summative rubric and an editable draft do not complete the Module 2 grading workflow. Resolve this explicitly with Dr. Evans or approve a separately staged, accepted Portfolio release. Day 7 stays a preparation milestone while held. Before considering release, document the applicable academic rubric and MLO disposition, and preserve the safe attempt or genuine barrier as equivalent evidence. Verify the four descriptions and 0/5/10/15 trigger, all three holds and zero target finals/scores immediately before any operation. If finals or scores exist, stop for a record-preserving decision. Use the existing `open_portfolio_grading.sql` only after separately reviewing its preconditions and approval scope. The candidate copy update does not open the Portfolio.

In controlled acceptance, prove learner A draft and final, facilitator four-level scoring with an invalid score refused, published feedback and receipt visible to A, learner B/nonmember denied, and valid assistive/reflow interaction. Reconcile Home, pacing and held reviewer labels before an approved opening. For rollback, use the separately reviewed restore_portfolio_holds.sql with the three original policy bodies. The first-install migration refuses when historical Portfolio records exist. Confirm the open RPC returns false, and restore app/copy together. Do not delete work or grades created during an approved window.

### Verification evidence from the November 30 candidate

- Actual application source matched the approved Git HEAD for each modified existing path. Guarded patch preflight exercised application and reversal on the verified bytes, with Windows line endings normalized for comparison.
- Lint, TypeScript, and 86 lesson, formative, activity-order, assessment, quiz-parity and synthetic accessibility/contrast tests passed. The Windows sandbox required a temporary Webpack output-directory workaround for the production-format build. The workaround and QA fixtures never enter the release patch.
- PostgreSQL 17 isolated rehearsal applied the six content corrections, rejected repeat application, restored the exact baseline and rejected stale text atomically. Simulated learner/facilitator roles exercised correct and incorrect quiz feedback, duplicate quiz and evaluation rejection, private draft and review access, a nonmember denial, the held Portfolio denial, and isolated Portfolio submission and four-band scoring. The separate restoration transaction restored all three policies, refused repeat application and retained the published feedback. This verifies database behavior on synthetic records. It does not exercise the production authenticated browser.
- The narrow-screen rendered review uncovered two overflowing radio groups in Module 2 revision and evidence. The shared radio rule keeps both controls and wrapping labels inside the card. It also exposed an override in the reviewer outline's original scroll offset, corrected in the reviewer stylesheet.
- Chrome candidate review covered Home at 1280, 768, 390 and 320 CSS pixels, and a 640 CSS pixel reflow simulation at device scale 2. At 320, the first activity button now ends at 569 pixels from the top (811 before the final compaction), and Quiz and Evaluation share a row. All 18 reviewer lessons advanced in order without document overflow while the selected heading had focus and the outline control remained visible. The local sign-in form and synthetic learner Home/Feedback rendered. No application console errors were recorded. Media requests in this browser harness were bypassed; preserve the earlier playback evidence. A real authenticated candidate walkthrough, true browser zoom and assistive-technology audio remain pending.
- The external NC State enrichment page and transcript resolved. Live Gauntlet availability was not confirmed from this browser environment. Both viewer roles keep Devon's in-course alternative and the optional game destination.

### Pending acceptance and delivery

The official Scorecard and QA Checklist require Peter's USD session. The controlled accounts still need candidate authenticated visual verification, true 200% browser zoom, Narrator/NVDA, and full caption-to-audio comparison. Do not assume screen-reader or whole-course WCAG acceptance from sampled checks. Named reviewers remain uninvited. Dr. Evans is intended as facilitator and Jenna as learner; verify Jenna's exact address. Do not submit to Canvas without Peter's approval. Use the unchanged authenticated course link and the two official completed USD Commenter documents for Assignment 6.1.

## Release approval package · November 27, 2026

**Status: Windows production build and installed parity check passed. Release remains on hold for manual and authenticated acceptance and explicit authorization.** Peter confirmed that Next.js 16.4.5 compiled, TypeScript passed, and all 12 static pages generated on the actual Windows checkout. The local build ID and route manifest corroborate the production build output, including `/review/project-launch-course` and `/studio`. The installed parity check passed, and `git diff --check` reported only line-ending warnings. The generated `next-env.d.ts` now matches HEAD. Verified build ID: `fY31hFQF49xGEh2cZHA_K`. The earlier sandbox compilation failures are historical. The proposed SQL remains unexecuted in production.

### Remaining acceptance gates

| Gate | Verified so far | Evidence required to close |
| --- | --- | --- |
| Fresh authenticated workflows | In the existing production student session, both assignments and the 30-option quiz opened. Portfolio final submission was disabled with the 60-point rubric and draft affordance present. The old Day 7 copy still directs submission. No forms were submitted. Earlier saved-draft and feedback evidence stays valid for that checkpoint. | Run the release candidate against isolated Supabase with synthetic learner A, learner B and instructor accounts. Verify fresh sign-in, correct course membership and role routing, protected media, draft save and reload, First Move Card and feedback, scored Direction Brief feedback, one quiz attempt and receipt, separate Level 1 evaluation, and Portfolio preparation with final submission and score writes denied. Confirm learner B cannot view learner A's records and a learner cannot use grading controls. Record role, environment, build or commit, result and sanitized evidence per step. |
| Manual accessibility | Prior candidate evidence covers responsive layouts, keyboard navigation and captions rendering. The candidate production server reported ready in the sandbox, but Chrome could not connect to it on loopback. | From the actual Windows terminal, serve the existing build and open it in Chrome. Check Home, representative lessons, the Portfolio hold, quiz and a transcript at 200% browser zoom for readable content, no clipped controls and visible keyboard focus. Use NVDA or Narrator to check headings, landmarks, controls, form labels, selected states and announced status/feedback. Play all three instructional films and compare captions against the entire spoken audio and meaningful sounds. Recheck any amended caption cues by seeking before and after them. |
| Faculty and peer access | A clean Chrome Incognito visit to the original submitted course alias redirected to the production reviewer and displayed the read-only, no-sign-in view. The same stable production alias supported the existing signed-in learner view. | Repeat guest access on the promoted candidate, ideally from a separate network or browser profile. Share the original submitted URL for faculty and peer observation. Confirm the read-only identity, both modules, worksheet/media access and hold message. If faculty or peers are expected to exercise enrollment, private work or grading, arrange named, role-specific access only after authorization. No new access grants or messages are part of this package. |

Docker's local Linux engine remained unavailable and the Supabase CLI was not on PATH. Use the isolated Supabase plan and synthetic baseline fixture in the handoff. Avoid the production-bound role script and live submissions. Authenticated candidate acceptance remains open. To serve the already-built candidate from the app directory in the actual Windows terminal without rebuilding:

```cmd
npm run start -- --hostname 127.0.0.1 --port 3000
```

### Exact commit scope

Local branch `feat/pll-final-qa-foundations-2026-11-24` is at `7698c37bfcf8a7a4734e69ec77671dac265b0ea9`, five commits ahead of PR #23's confirmed remote head `e2db7138a40f56efd445d90932139d8437ee65fb`. PR #23 is still a draft, targeting `feat/project-launch-lms-foundation-2026-11-03`. No candidate commit or staging has been performed. The expected new commit is exactly 18 paths under `apps/project-launch-lms`.

| Area | Paths | Count |
| --- | --- | ---: |
| Course media component | `app/studio/course-media.tsx` | 1 |
| Authenticated and reviewer media | Both `public/media/` and `public/review-materials/` each contain the changed `direction.mp4`, `direction.vtt`, `firstmove.mp4`, `firstmove.vtt`, `overview.mp4`, and `overview.vtt`. | 12 |
| Parity and proposed content correction | `package.json`, `scripts/quiz-parity.test.cjs`, `supabase/release/reconcile_quiz_and_portfolio_instructions.sql` | 3 |
| Evidence and canonical handoff | `docs/LDT560_QUALITY_AND_SUBMISSION_EVIDENCE.md`, `docs/FINAL_RELEASE_HANDOFF_2026-11-27.md` | 2 |

Tracked app changes and the presence of all three new files were verified independently. A normal checkout-wide status, including any other untracked entries, remained unavailable in the sandbox. Use actual Windows Git to confirm it and stage only those exact paths. Exclude `next-env.d.ts`, `.next/`, environment files, test fixtures, and helper or report copies. Review the staged names and binary diff summary, then record the resulting commit SHA. Include the five existing local commits in the review of what a push would publish. [Draft PR #23](https://github.com/peterpielaetstrayer/open-world-learning-lab/pull/23).

### SQL review and prerequisites

- The installed script, SHA-256 `c4f7c2bece105693d4035112bb99fe21457b9a9a5c1e53e6202d4a1ef7c629c4`, is under `supabase/release/` outside automatic migrations. It updates ten quiz prompt/option rows and two instruction fields. It checks project course identity, expected baseline text, the three restrictive Portfolio policy names and modes, and an unchanged private grading fingerprint. It writes no learner, score or permission records.
- The isolated PostgreSQL rehearsal demonstrated parity, attempt refusal and atomic rollback when activity text drifted. The earlier production inspection found zero attempts at that time. With explicit SQL authorization, verify that count again, confirm no quiz session is in progress during the window, check the full hold policies and scoring safeguards, and capture exact prior text and the current deployment ID for recovery. Stop on any mismatch or existing attempt. The locked transaction repeats its own preconditions and aborts on drift or timeout.
- Treat the SQL approval and app promotion as separately authorized steps in one coordinated window. Keep the course alias and hold intact. Rehearse restoration against the preserved baseline. An app rollback does not reverse data changes. If an attempt has been recorded on the revised instrument, preserve its wording and scoring interpretation and obtain a new decision before any compensating SQL.

### Controlled release and post-deployment acceptance

1. Close the isolated authenticated and manual accessibility gates. Inventory and freeze the 18-path commit. Capture commit SHA, approved SQL hash and evidence. The verified local build needs no rerun for the documentation-only checkpoint, but the final preview must build the frozen commit.
2. Before any push, check the Vercel Git integration and whether the push would start a preview or promotion. Request explicit authorization for GitHub and the protected candidate build. Ensure no automatic production promotion is part of that action. Keep the currently mapped production deployment `dpl_nQ2pQWiqpxgmrQJb9XZo4ebbKfq5` (commit `0368ff8b27152f0893a7b92124f89d655b414abb`) as the verified recovery target.
3. In the approved window, run the guarded content transaction first. Confirm the corrected database projection against the candidate reviewer, inspect both pacing fields and verify the hold and quiz grading fingerprint. If a precondition refuses or any readback fails, stop promotion and investigate before inviting users.
4. Promote only the verified candidate and confirm the stable domain maps to its exact SHA. Test the submitted URL in a clean browser and the member/instructor paths in approved accounts. On production, use read-only smoke checks unless writes are separately authorized. Confirm all 18 activities, media playback and transcripts, worksheet links, the matching ten-item reviewer/enrolled quiz, no public answer key, and the disabled Portfolio submission with its unchanged 60-point rubric. Repeat a keyboard smoke check. Capture time, build/deployment, role, observed result and any blocking defect.
5. Stop handoff for broken access, mismatched content, leaked private material, writable held submissions or assessments, or unusable critical controls. Restore the prior app deployment if authorized and needed. If the correction already committed, pause assessment use while deciding on the data recovery path. Keep faculty and peer access on the original stable URL and confirm successful arrival before calling the release accepted.

[Submitted course URL](https://project-launch-lms.vercel.app/studio?course=99dc9de5-bfbf-4891-8f5e-444212ec2073) · [Direct faculty reviewer](https://project-launch-lms.vercel.app/review/project-launch-course).


## Assessment source and decision

The November 22 LA 5.1 instructor packet matches the current enrolled quiz item for item, including all stems, options, scoring positions and post-attempt explanations. The November 26 faculty reconciliation is the later source for substantive distractor revisions. Dr. Evans asked for more plausible incorrect responses, especially items 1–6. The release candidate carries that feedback forward with the reviewed option revisions and item 9 stem refinement already in the faculty snapshot. It preserves the ten-item order, construct, correct option position, and explanation for every item. The candidate remains subject to release acceptance.

The quiz measures Level 2 knowledge and scenario judgment. Authentic performance is evidenced separately by the Direction Brief and Launch Portfolio, confidence and willingness by the ungraded entry/exit reflections, and reactions by the Level 1 evaluation. The quiz cannot establish authentic performance or change in confidence.

Sources: [LA 5.1 instructor packet (private)](https://docs.google.com/document/d/166NEhBNpEVLU25iWDCrNWjzDf2_NXeukfD4FhyeK0VA/edit) · [Nov 26 faculty feedback reconciliation](https://github.com/peterpielaetstrayer/peter-os/blob/main/20_Projects/LDT560_Capstone/LA5_1_Faculty_Feedback_Reconciliation_2026-11-26.md).

## Quiz and Portfolio release procedure

- `supabase/release/reconcile_quiz_and_portfolio_instructions.sql` is a separately reviewable one-time content script. Keep it outside automatic migrations. It changes the public quiz question text and the two instructional fields only. It refuses to apply if any attempts exist for this course, if the baseline question text or activity copy changed, if the private grading fingerprint differs, or if any of the three restrictive Portfolio hold policies are absent.
- During the separately approved rollout, quiesce active quiz sessions, apply the script in a coordinated release, and compare the post-change public projection against the faculty snapshot. If attempts exist, stop and preserve the instrument behind those receipts. Any later quiz versioning requires a separately reviewed change.
- To validate against a candidate database, export the single JSON result below as UTF-8 without headers or the row-count footer. The regression test already runs with `npm run test:lesson` and compares the proposal to the snapshot. To include the actual database readback on Windows, set `PLL_QUIZ_PROJECTION_PATH` to the JSON file before running the test. Keep future changes to the active quiz projection and reviewer synchronized in the same reviewed release.

```sql
select json_agg(json_build_object('position', position, 'prompt', prompt, 'options', options)
  order by position)
from public.pll_quiz_questions
where course_id = '99dc9de5-bfbf-4891-8f5e-444212ec2073';
```

Day 3 remains the First Move Card milestone, Day 5 the feedback-informed revision or retention milestone, and Day 7 the Portfolio preparation milestone. Learners can prepare the six components, checklist, evidence or a genuine barrier, and next-step reasoning. Final submission and scoring stay held. Any future hold release must also update the instructional availability copy.

## Isolated authenticated acceptance

Use a separate local Supabase stack initialized in a new QA workspace. Start Docker Desktop and use the current Supabase CLI locally with a throwaway project name. Do not link the workspace to cloud production. Use synthetic course data and identities only. Existing migrations include historical content preconditions, so prepare a local academic-content baseline fixture before applying history that expects production-shaped data. Point a disposable app instance only at the localhost API with the local publishable key. Keep the current production-bound role script unused. Verify two test learners and one instructor, protected asset access, draft and cross-account isolation, formative and graded feedback, one quiz attempt and receipt, Level 1 evaluation and Portfolio submission/scoring denials. Confirm checkout build, caption-to-audio review, 200% zoom, screen reader, and production smoke evidence before requesting release authorization.

Reference: [Supabase local development](https://supabase.com/docs/guides/local-development/cli/getting-started).


## Rehearsal evidence

The guarded file plan passed against the actual checkout. All 85 existing regressions passed, as did the new parity test and lint check. A PostgreSQL 17 rehearsal in a disposable cluster validated exact public parity, both Portfolio copy changes, preservation of grading and the hold policies, refusal when an attempt already exists, and rollback when the instructional baseline differs. The public readback gate passed on the corrected projection and flagged the legacy projection. Docker's local Linux engine was unavailable, so full authenticated acceptance remains open.

[Final acceptance report and item-by-item rationale](https://chatgpt.com/library?file_id=libfile_fc99dfccc8708191976c2b86f8ca6a16&account_id=personal).
