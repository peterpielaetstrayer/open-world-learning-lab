# Project Launch Lab · Final release checkpoint

November 27, 2026 · LDT 560 Module 6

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
