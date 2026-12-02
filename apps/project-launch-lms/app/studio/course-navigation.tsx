"use client";

import { useId, useState, useSyncExternalStore } from "react";
import { CourseMedia } from "./course-media";
import { GAUNTLET_URL } from "./gauntlet-bridge";
import { LessonText, getResourceUrl } from "./lesson-text";
import type { CourseActivity, CriterionScore, LearnerSubmission, PublishedFeedback, RubricCriterion } from "@/lib/course-types";
import { activityExpectsResponse } from "./activity-order";
import { compareLaunchPortfolioRubric, portfolioAvailability, portfolioDaySeven } from "./launch-portfolio-rubric";

export type CourseSection = "home" | "modules" | "assignments" | "feedback" | "resources" | "discussions" | "quiz" | "evaluation" | "manage";
export type CourseModule = { id: string; title: string; module_number: number; is_published: boolean };

export function CourseHome({ description, modules, activities, submissions, feedback, instructor, criteria = [], onOpen, onModules, review = false, synthetic = false, portfolioOpen = false }: {
  description: string; modules: CourseModule[]; activities: CourseActivity[];
  submissions: LearnerSubmission[]; feedback: PublishedFeedback[]; instructor: boolean; criteria?: RubricCriterion[]; review?: boolean; synthetic?: boolean; portfolioOpen?: boolean;
  onOpen: (id: string) => void; onModules: () => void;
}) {
  const ordered = modules.flatMap(item => activities.filter(activity => activity.module_id === item.id));
  const submittedActivityIds = new Set(submissions.map(item => item.activity_id));
  const responseActivities = ordered.filter(item => activityExpectsResponse(item, criteria));
  const beginning = ordered[0];
  const hasOrientation = activities.some(activity => activity.slug === "module-one-introduction");
  const submittedCount = responseActivities.filter(item => submittedActivityIds.has(item.id)).length;
  const reviewedCount = submissions.filter(item => feedback.some(review => review.submission_id === item.id && review.published_at)).length;
  return (
    <section className="course-dashboard" aria-labelledby="course-home-heading">
      <div className="course-welcome">
        <p className="eyebrow course-welcome-label">Project Launch Lab · Your learning studio</p>
        <h2 id="course-home-heading">From curiosity to a first move</h2>
        <div className="studio-actions">
          {beginning && <button type="button" className="feedback-button" onClick={() => submittedCount ? onModules() : onOpen(beginning.id)}>
            {instructor ? "Open first activity" : submittedCount ? "Open module pathway" : "Begin Module 1"}
          </button>}
          {(!submittedCount || instructor) && <button type="button" className="secondary-button" onClick={onModules}>View the module map</button>}
        </div>
        <p className="course-home-lead">Bring a question you care about. Choose a direction and plan a safe first action.</p>
        <p className="course-small">This is a fully online course.</p>
        <p className="course-small"><strong>Getting started:</strong> Follow the module pathway in order. You can return to readings and examples whenever you need them. {synthetic ? " This sample shows four activities." : review ? " Find readings and worksheets in Resources." : " Use Resources for worksheets and Discussions for course questions."}</p>


      </div>


      {!instructor && ordered.length > 0 && (
        <div className="course-activity-status" aria-label="Your course work status">
          <p><strong>{submittedCount}</strong><span>of {responseActivities.length} requested responses shared</span></p>
          <p><strong>{reviewedCount}</strong><span>facilitator reviews published</span></p>
          <p className="course-status-caution">These counts track shared responses and feedback—not mastery or completion of reading lessons. Follow the module map in order so you encounter instruction before assessments.</p>
        </div>
      )}

      <section aria-labelledby="journey-heading" className="course-journey">
        <div className="course-section-heading">
          <p className="eyebrow">The learning journey</p>
          <h3 id="journey-heading">From curiosity to a project you can continue</h3>
          <p><strong>Before the Lab:</strong> Start with an interest or question. You do not need to have chosen a project yet.</p>
        </div>
        <ol className="course-journey-grid">
          {modules.map(item => {
            const items = ordered.filter(activity => activity.module_id === item.id);
            const completed = items.filter(activity => submittedActivityIds.has(activity.id)).length;
            const title = item.module_number === 1 ? "Discover & Define" : item.module_number === 2 ? "Plan & Launch" : item.title;
            const purpose = item.module_number === 1
              ? "Explore your curiosity, compare directions, and explain a focused choice."
              : item.module_number === 2
                ? "Plan a safe first test, examine evidence or a real barrier, and choose a next move."
                : "Practice the skills and decisions in this module.";
            const first = items[0];
            return <li className="course-journey-card" key={item.id}>
              <p className="course-module-counter">Module {item.module_number}</p>
              <h4>{title}</h4>
              <p>{purpose}</p>
              <p className="course-module-status">{items.length} {synthetic ? "sample activities" : "activities"}{!instructor ? ` · ${completed} responses shared` : ""}
                {!item.is_published && " · Draft"}</p>
              {first && <button type="button" className="text-button" onClick={() => onOpen(first.id)}>
                Explore this module <span aria-hidden="true">→</span>
              </button>}
            </li>;
          })}
        </ol>
        {modules.length === 0 && <p>The instructor has not published any modules yet.</p>}
        <p><strong>Beyond the Lab:</strong> Use your Direction Brief and Launch Portfolio to continue investigating, creating, testing or revising your project. You leave with a justified direction and next move, not a requirement to complete the entire project during this course.</p>
      </section>

      <section className="course-orientation-detail" aria-labelledby="course-orientation-heading">
        <h3 id="course-orientation-heading">Your guide to the course</h3>
        {description && <div className="course-description"><LessonText text={description} headingLevel={3} /></div>}
        {hasOrientation && <>
          <p><strong>Welcome to Project Launch Lab.</strong> Start with something you are curious about. I will guide you through examples and practice, but the project direction and decisions are yours. Read the module introduction first, and return to the examples whenever you need support.</p>
          <CourseMedia item="overview" review={review} />
          <section aria-labelledby="course-technology-heading">
            <h3 id="course-technology-heading">Technology and access</h3>
            <p>Use an internet-connected device and an up-to-date browser with JavaScript enabled. A larger screen may help when drafting or reviewing work. No webcam or microphone is required for the online activities. Enrolled learners sign in with the email address used for their course invitation.</p>
            <p>Save a draft before leaving a response. If a page fails to load, check your connection and try refreshing or using another current browser. If a video cannot play, use its transcript. The optional Gauntlet opens in a new tab and has a text alternative in the course.</p>
            <p>{review ? "Enrolled learners can ask for technical help in Course questions or contact the facilitator through their invitation contact channel if they cannot sign in." : "Ask for technical help in Course questions. If you cannot sign in, contact the facilitator through the channel you used to receive your invitation."}</p>
          </section>
          <section aria-labelledby="course-help-heading">
            <h3 id="course-help-heading">Meet your facilitator</h3>
            <p>Peter Pielaet-Strayer designed Project Launch Lab for his University of San Diego Learning Design and Technology capstone. His work focuses on helping learners explore interests, make decisions, and start projects they care about.</p>
            {review ? <p>Enrolled learners can ask general questions in Discussions and use their private course response for project-specific questions.</p> : <p>To contact your facilitator, open Discussions and choose Course questions for general help with directions, access, or the next step. Use your assignment response to ask project-specific questions and Feedback to read your facilitator’s published comments. Leave personal details out of discussion posts.</p>}
          </section>
        </>}
      </section>

      <section className="course-how" aria-labelledby="course-outcomes-heading">
        <h3 id="course-outcomes-heading">What you will learn</h3>
        <p className="course-small">These are the six course learning outcomes from the academic design. You will build toward them through examples, practice, feedback, and project work. No prior project-building experience or AI tools are required.</p>
        <ol>
          <li>Identify possible starting points for learner-directed projects and define relevance, feasibility, scope, milestones, constraints and feedback checkpoints.</li>
          <li>Evaluate possible project directions using personal relevance, feasibility and scope, explaining a meaningful tradeoff.</li>
          <li>Formulate a personally selected project direction that is specific, manageable and supported by a reasoned rationale.</li>
          <li>Assess a launch plan
            <ul>
              <li>Analyze how the purpose, milestones, resources, and constraints fit together in a proposed launch plan.</li>
              <li>Evaluate whether the proposed first action is feasible and what the resulting evidence or documented barrier supports.</li>
            </ul>
          </li>
          <li>Make and refine a launch plan
            <ul>
              <li>Develop a feasible launch plan for a project you choose.</li>
              <li>Carry out a safe, bounded first action when feasible, or document a genuine barrier that prevented it.</li>
              <li>Use facilitator feedback and available evidence to revise the plan or justify keeping it.</li>
            </ul>
          </li>
          <li>Explain why a personally chosen direction matters and identify a credible next step and support for continued effort.</li>
        </ol>
        <p className="course-small">For a first action that is not safe or feasible to attempt, you may document a genuine barrier, the preparation you completed, and a justified next move. Never invent an attempt to finish an assignment.</p>
      </section>

      {hasOrientation && <section aria-labelledby="course-assessment-heading" className="course-how">
        <h3 id="course-assessment-heading">What you will create and share</h3>
        <p>Use the examples and ungraded practice to prepare your own work. The two project assignments are separate records: your first choice in Module 1 becomes the starting point for planning in Module 2.</p>
        {[
          { slug: "project-direction-brief", detail: "Module 1 · Day 7. Explain two possibilities, your decision and one remaining question." },
          { slug: "launch-portfolio", detail: "Module 2 · Day 7. Show your plan, feedback, a genuine first attempt or documented barrier, and your next decision." },
        ].map(item => {
          const activity = activities.find(candidate => candidate.slug === item.slug);
          if (!activity) return null;
          const rubric = criteria.filter(criterion => criterion.activity_id === activity.id).sort((a, b) => a.position - b.position);
          const points = activity.slug === "launch-portfolio" && !compareLaunchPortfolioRubric(rubric).matchesAcademicDraft
            ? 0 : rubric.reduce((sum, criterion) => sum + Number(criterion.maximum_points), 0);
          const portfolioHeld = item.slug === "launch-portfolio" && isPortfolioHeld(activity, rubric, portfolioOpen);
          return <article key={item.slug} className="assignment-card">
            <h4>{activity.title}{points > 0 ? ` · ${points} points` : ""}</h4>
            <p>{item.detail}</p>
            {item.slug === "launch-portfolio" && <p className="form-note">{review ? portfolioAvailability.review : portfolioHeld ? portfolioAvailability.held : portfolioAvailability.open}</p>}
            <button type="button" className="text-button" aria-label={"Review directions and criteria: " + activity.title} onClick={() => onOpen(activity.id)}>Review directions and criteria</button>
          </article>;
        })}
        <p>{review
          ? "In the enrolled course, the comparison and First Move Card are shared for formative feedback by Day 3 of their respective modules. The course ends with a knowledge quiz and a separate ungraded evaluation."
          : "Share the comparison and First Move Card by Day 3 of their respective modules for formative feedback. Day 1 begins when the facilitator opens the module. At the end, complete the knowledge quiz and the separate ungraded course evaluation."}</p>
      </section>}

      <section aria-labelledby="how-heading" className="course-how">
        <h3 id="how-heading">How your work moves forward</h3>
        <ol>
          <li><strong>Learn and practice.</strong> Use examples and feedback to understand your options. It is fine to change your mind.</li>
          <li><strong>Save, then share.</strong> {review || synthetic ? "Enrolled learners revise private drafts and share a final response with the facilitator." : "Drafts can be revised. A final response goes to your facilitator and cannot be edited afterward."}</li>
          <li><strong>Act or document a barrier.</strong> A safe, informative attempt—or an honest explanation of what stopped it—both count as evidence.</li>
          <li><strong>Review and decide.</strong> {synthetic ? "Use Example with feedback to see a fictional review." : review ? "Enrolled learners read facilitator feedback alongside the activity. Review the graded assignment criteria in Assignments." : "Read published feedback alongside each activity. Graded assignments show their criteria before submission."}</li>
        </ol>
      </section>

      <aside aria-labelledby="safety-heading" className="course-safety">
        <h3 id="safety-heading">Your project, your pace, your privacy</h3>
        <p>You do not need to buy anything, travel, contact strangers, post publicly, share sensitive information, or use AI. If a first action needs permission or is unsafe, choose a smaller alternative or explain the obstacle. Ask a trusted adult or facilitator when you need support.</p>
        <p className="course-small">Practice activities are ungraded. Graded assignments include scoring criteria.{!review && !synthetic && " Work is shared with your facilitator when you choose to submit it."}</p>
      </aside>
    </section>
  );
}

function isPortfolioHeld(activity: CourseActivity, criteria: RubricCriterion[], portfolioOpen: boolean) {
  return activity.slug === "launch-portfolio" && (!portfolioOpen || !compareLaunchPortfolioRubric(
    criteria.filter(item => item.activity_id === activity.id),
  ).matchesAcademicDraft);
}

function activityLabel(activity: CourseActivity, criteria: RubricCriterion[], portfolioOpen: boolean, review: boolean) {
  if (review && activity.slug === "launch-portfolio") return "Read-only assessment preview";
  if (isPortfolioHeld(activity, criteria, portfolioOpen)) return "Assessment on hold";
  if (criteria.some(item => item.activity_id === activity.id)) return "Graded assignment";
  if (activity.slug === "gauntlet-practice" || activity.slug === "gauntlet-bridge") return "Optional practice";
  if (activity.slug === "first-move-studio") return "Guided practice";
  if (activityExpectsResponse(activity, criteria)) return review ? "Ungraded practice" : "Ungraded response";
  return "Lesson";
}

/** Orientation only: sequence position is not completion or mastery. */
export function LessonContext({ modules, activities, activity, criteria, portfolioOpen = false, review = false }: {
  modules: CourseModule[]; activities: CourseActivity[]; activity: CourseActivity; criteria: RubricCriterion[];
  portfolioOpen?: boolean; review?: boolean;
}) {
  const currentModule = modules.find(item => item.id === activity.module_id);
  const lessons = activities.filter(item => item.module_id === activity.module_id);
  const position = lessons.findIndex(item => item.id === activity.id);
  if (!currentModule || position < 0) return null;
  const kind = activityLabel(activity, criteria, portfolioOpen, review);
  return <div className="lesson-context">
    <p className="eyebrow">Module {currentModule.module_number} · {currentModule.title}</p>
    <p className="course-small">Activity {position + 1} of {lessons.length} in this module · {kind}</p>
    <div className="lesson-sequence" aria-hidden="true">{lessons.map((item, index) => <span key={item.id} data-current={index === position ? "true" : "false"} />)}</div>
  </div>;
}

const narrowOutlineQuery = "(max-width: 1050px)";
function subscribeToOutlineWidth(onChange: () => void) {
  if (typeof window.matchMedia !== "function") return () => {};
  const query = window.matchMedia(narrowOutlineQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
function getNarrowOutline() {
  return typeof window.matchMedia === "function" && window.matchMedia(narrowOutlineQuery).matches;
}

export function CourseOutline({ modules, activities, criteria, selectedId, portfolioOpen = false, onOpen, review = false }: {
  modules: CourseModule[]; activities: CourseActivity[]; criteria: RubricCriterion[];
  selectedId: string; portfolioOpen?: boolean; onOpen: (id: string) => void; review?: boolean;
}) {
  const narrow = useSyncExternalStore(subscribeToOutlineWidth, getNarrowOutline, () => false);
  const [outlineOverride, setOutlineOverride] = useState<{ activityId: string; expanded: boolean }>();
  const expanded = outlineOverride && (!narrow || outlineOverride.activityId === selectedId)
    ? outlineOverride.expanded : !narrow || !selectedId;
  const outlineId = useId();
  return (
    <nav aria-label="Module lessons" className={`course-outline${expanded ? "" : " outline-collapsed"}`}>
      <button type="button" className="outline-toggle" aria-expanded={expanded} aria-controls={outlineId}
        onClick={() => setOutlineOverride({ activityId: selectedId, expanded: !expanded })}>{expanded ? "Hide module outline" : "Show module outline"} <span aria-hidden="true">{expanded ? "−" : "+"}</span></button>
      <div id={outlineId} className="outline-modules" hidden={!expanded}>
      {modules.length === 0 && <p>No published modules are available yet.</p>}
      {modules.map(item => (
        <section key={item.id} className="module-outline" aria-labelledby={`${outlineId}-module-${item.id}`}>
          <div className="outline-module-heading"><span className="outline-module-number" aria-hidden="true">{String(item.module_number).padStart(2, "0")}</span><h2 id={`${outlineId}-module-${item.id}`}><span className="sr-only">Module {item.module_number}: </span>{item.title}</h2></div>
          {!item.is_published && <p className="form-note">Draft module</p>}
          <ul>
            {activities.filter(activity => activity.module_id === item.id).map((activity, index) => (
              <li key={activity.id}>
                <button type="button" aria-current={selectedId === activity.id ? "page" : undefined}
                  onClick={() => {
                    if (narrow) setOutlineOverride(undefined);
                    onOpen(activity.id);
                  }}>
                  <span className="outline-activity-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <span className="outline-activity-copy"><strong>{activity.title}</strong>
                  <span className="outline-activity-kind">{activityLabel(activity, criteria, portfolioOpen, review)}
                    {!activity.is_published && " · Draft"}</span></span>
                </button>
              </li>
            ))}
          </ul>
          {!activities.some(activity => activity.module_id === item.id) && <p className="form-note">Lessons will appear here when available.</p>}
        </section>
      ))}
      </div>
    </nav>
  );
}

export function AssignmentList({ activities, criteria, submissions, feedback, scores = [], portfolioOpen = false, onOpen, showFeedback, catalog = false, draftActivityIds = [], readOnly = false }: {
  activities: CourseActivity[]; criteria: RubricCriterion[]; submissions: LearnerSubmission[];
  feedback: PublishedFeedback[]; scores?: CriterionScore[]; portfolioOpen?: boolean; onOpen: (id: string) => void; showFeedback: boolean; catalog?: boolean; draftActivityIds?: readonly string[]; readOnly?: boolean;
}) {
  const assignments = activities.filter(activity => showFeedback
    ? activityExpectsResponse(activity, criteria)
    : activity.slug === "launch-portfolio" || criteria.some(item => item.activity_id === activity.id));
  const records = assignments.map(activity => {
    const submission = catalog ? undefined : submissions.find(item => item.activity_id === activity.id);
    const review = submission ? feedback.find(item => item.submission_id === submission.id && item.published_at) : undefined;
    const assignmentCriteria = criteria.filter(item => item.activity_id === activity.id).sort((a, b) => a.position - b.position);
    const maximum = assignmentCriteria.reduce((total, item) => total + Number(item.maximum_points), 0);
    const matchingScores = review ? assignmentCriteria.map(criterion =>
      scores.find(score => score.submission_id === review.submission_id && score.criterion_id === criterion.id)) : [];
    const completeScores = maximum > 0 && matchingScores.length > 0 && matchingScores.every(score => score !== undefined);
    const total = completeScores ? matchingScores.reduce((sum, score) => sum + Number(score?.awarded_points ?? 0), 0) : null;
    const portfolio = activity.slug === "launch-portfolio";
    const rubricUnreconciled = portfolio && !compareLaunchPortfolioRubric(assignmentCriteria).matchesAcademicDraft;
    const onHold = !readOnly && isPortfolioHeld(activity, assignmentCriteria, portfolioOpen);
    const hasDraft = !catalog && draftActivityIds.includes(activity.id);
    return { activity, submission, review, assignmentCriteria, maximum, matchingScores, total, onHold, rubricUnreconciled, hasDraft };
  });
  const groups = showFeedback && !catalog ? [
    { title: "Feedback available", items: records.filter(item => item.review) },
    { title: "Awaiting review", items: records.filter(item => item.submission && !item.review) },
    { title: "Not yet shared", items: records.filter(item => !item.submission) },
  ] : [{ title: "", items: records }];
  return (
    <section className="learning-records" aria-labelledby="assignment-list-heading">
      <header className="learning-records-intro">
        <p className="eyebrow">{catalog ? "Course assessments" : "My learning record"}</p>
        <h2 id="assignment-list-heading">{showFeedback ? "Your work and feedback" : "Assignments"}</h2>
        <p>{catalog ? "Explore the assignment directions and criteria." : showFeedback
          ? "Review feedback on your shared work and use it to decide what comes next. Private drafts are not submissions."
          : "Review the directions and criteria before sharing your final work."}</p>
      </header>
      {assignments.length === 0 && <p>No published assignments are available yet.</p>}
      {groups.filter(group => group.items.length > 0).map(group => (
        <section className="learning-record-group" key={group.title || "all"} aria-label={group.title || "Course assignments"}>
          {group.title && <h3 className="record-group-title">{group.title} <span>({group.items.length})</span></h3>}
          {group.items.map(({ activity, submission, review, assignmentCriteria, maximum, matchingScores, total, onHold, rubricUnreconciled, hasDraft }) => (
            <article key={activity.id} className="learning-record-card" data-reviewed={Boolean(review)}>
              <header className="learning-record-heading">
                <div>
                  <p className="record-state">{onHold ? "Assessment on hold" : review ? "Review published" : submission ? "Awaiting review" : catalog ? "Assignment overview" : hasDraft ? "Private draft saved" : "No final response shared"}</p>
                  {group.title ? <h4>{activity.title}</h4> : <h3>{activity.title}</h3>}
                  <p className="course-small">{rubricUnreconciled ? "Graded assessment · rubric under review" : maximum > 0 ? maximum + " possible points" : "Ungraded practice"}{!activity.is_published && " · Draft activity"}</p>
                  {submission && <p className="course-small">Submitted {new Date(submission.submitted_at).toLocaleString()}</p>}
                </div>
                {review && !rubricUnreconciled && total !== null && <div className="record-score">
                  <strong>{total} / {maximum} points</strong>
                  <span>{Math.round(total / maximum * 100)}% · points earned</span>
                </div>}
              </header>
              {onHold && <p className="form-note">{catalog ? "Preparation and criteria are available. Final submission and grading are not available until the assessment is approved." : "You may save a draft; final submission and grading are not available until the assessment is approved."}</p>}
              {review && !onHold && maximum > 0 && total === null && <p className="form-note">Criterion scores are not complete; a total is not available.</p>}
              {showFeedback && review && !rubricUnreconciled && total !== null && <ul className="record-criteria" aria-label="Rubric scores">
                {assignmentCriteria.map((criterion, index) => {
                  const score = matchingScores[index];
                  if (!score) return null;
                  return <li key={criterion.id}>
                    <div className="record-criterion-label"><span>{criterion.title}</span><strong>{score.awarded_points} / {criterion.maximum_points}</strong></div>
                    <meter min={0} max={Number(criterion.maximum_points)} value={Number(score.awarded_points)} aria-label={criterion.title + " score"} />
                    {score.criterion_note && <p>{score.criterion_note}</p>}
                  </li>;
                })}
              </ul>}
              {showFeedback && review && <section className="record-feedback" aria-label="Facilitator feedback">
                <p className="eyebrow">Facilitator feedback{maximum === 0 ? " · ungraded" : ""}</p>
                <p className="prewrap">{review.summary}</p>
              </section>}
              <button type="button" className="secondary-button" onClick={() => onOpen(activity.id)}>
                {submission ? "View submitted work" : catalog ? "Review directions and criteria" : hasDraft ? "Continue activity" : "Open activity"} <span aria-hidden="true">→</span>
                <span className="sr-only">: {activity.title}</span>
              </button>
            </article>
          ))}
        </section>
      ))}
    </section>
  );
}

const moduleTargets: Readonly<Record<string, string>> = {
  "direction-comparison": "Module 1, Day 3. Share your comparison for formative feedback.",
  "project-direction-brief": "Module 1, Day 7. Submit your brief after considering feedback on your comparison.",
  "first-move-card": "Module 2, Day 3. Share your card for facilitator feedback.",
  "first-move-revision": "Module 2, Day 5. Complete your response after facilitator feedback arrives.",
};

const reviewPacing: Readonly<Record<string, string>> = {
  "direction-comparison": "Module 1, Day 3. Enrolled learners share their comparison for formative feedback.",
  "project-direction-brief": "Module 1, Day 7. Enrolled learners submit the Brief after considering comparison feedback.",
  "first-move-card": "Module 2, Day 3. Enrolled learners share the card for facilitator feedback.",
  "first-move-revision": "Module 2, Day 5. Enrolled learners complete their revision or retention note after receiving feedback.",
};

export function ActivityPacing({ slug, review = false, facilitator = false, portfolioOnHold = true }: {
  slug: string; review?: boolean; facilitator?: boolean; portfolioOnHold?: boolean;
}) {
  const target = slug === "launch-portfolio" || slug === "module-two-introduction"
    ? portfolioDaySeven[review ? "review" : facilitator ? (portfolioOnHold ? "facilitatorHeld" : "facilitatorOpen") : portfolioOnHold ? "held" : "open"]
    : (review ? reviewPacing : moduleTargets)[slug];
  return target ? <p className="form-note"><strong>Module pacing:</strong> {target} Day 1 begins when the facilitator opens the module.{!review && " Follow any schedule your facilitator shares."}</p> : null;
}

export function CourseResources({ activities, onOpen, review = false }: { activities: CourseActivity[]; onOpen?: (id: string) => void; review?: boolean }) {
  const resources = activities.flatMap(activity => {
    const urls = new Set<string>();
    for (const line of activity.instructions.split(/\r?\n/)) {
      const block = line.trim();
      const url = block === "[[gauntlet-bridge]]" ? GAUNTLET_URL : getResourceUrl(block)?.href;
      if (url) urls.add(url);
    }
    return Array.from(urls, url => ({ activity, url }));
  });
  return (
    <section aria-labelledby="resources-heading">
      <h2 id="resources-heading">Resources</h2>
      <p>These resources support work in both modules. Return to the assigned readings before applying the decision lenses or planning your first move.</p>
      <section aria-labelledby="assigned-readings-heading">
        <h3 id="assigned-readings-heading">Assigned readings</h3>
        {[
          { slug: "module-one-introduction", title: "Three Lenses, One Decision", description: "Module 1 · Relevance, feasibility, scope, and tradeoffs." },
          { slug: "module-two-introduction", title: "An Informative First Move", description: "Module 2 · Purpose, milestones, constraints, and evidence." },
        ].map(reading => {
          const activity = activities.find(item => item.slug === reading.slug);
          if (!activity) return null;
          return <article className="assignment-card" key={reading.slug}>
            <h4>{reading.title}</h4><p>{reading.description}</p>
            {onOpen ? <button type="button" className="secondary-button" onClick={() => onOpen(activity.id)}>Read in module</button> : <p>Find this reading in {activity.title}.</p>}
          </article>;
        })}
      </section>
      <h3>Worksheets and templates</h3>
      {activities.some(activity => activity.slug === "module-one-introduction") && <ul>
        <li><a className="back-link" href={review ? "/review-materials/project-launch-worksheets.txt" : "/resources/project-launch-worksheets.txt"} download>Download the project worksheets and first-action checklist (plain text)</a></li>
        {activities.some(activity => activity.slug === "launch-portfolio") && <li><a className="back-link" href={review ? "/review-materials/launch-portfolio-template.txt" : "/resources/launch-portfolio-template.txt"} download>Download the Launch Portfolio template (editable plain text)</a></li>}
      </ul>}
      {activities.some(activity => activity.slug === "project-direction-lesson") && <section aria-labelledby="optional-resources-heading">
        <h3 id="optional-resources-heading">Optional enrichment</h3>
        <p>These resources are not required viewing or reading. Use them if they help you think about your own project.</p>
        <article className="assignment-card">
          <h4>Picking Your Topic Is Research!</h4>
          <p>NC State University Libraries · An example of narrowing an idea after checking available information. The publisher provides a transcript.</p>
          <p>Publisher license: Creative Commons Attribution-NonCommercial-ShareAlike 3.0 United States (CC BY-NC-SA 3.0 US). See the publisher page for credits and license details.</p>
          <a className="back-link" href="https://www.lib.ncsu.edu/videos/picking-your-topic-is-research" target="_blank" rel="noopener noreferrer">Video and transcript (opens in a new tab)</a>
        </article>
      </section>}
      <section aria-labelledby="resource-rights-heading">
        <h3 id="resource-rights-heading">Credits and permissions</h3>
        <p>Project Launch Lab readings, worksheets, templates and instructional media are provided for course participation. Ask the facilitator about permission before adapting or redistributing them outside the course. Linked resources remain subject to their publishers&apos; terms.</p>
      </section>
      {resources.map(({ activity, url }) => <article className="assignment-card" key={activity.id + url}>
        <h3>{activity.title}</h3>
        <a className="back-link" href={url} target="_blank" rel="noopener noreferrer">
          {new URL(url).hostname === "project-launch-gauntlet.vercel.app" ? "Open Project Launch Gauntlet" : `Open ${new URL(url).hostname}`} (opens in new tab)
        </a>
      </article>)}
    </section>
  );
}
