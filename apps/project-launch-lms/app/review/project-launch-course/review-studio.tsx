"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ActivityPacing, LessonContext, AssignmentList, CourseHome, CourseOutline, CourseResources,
  type CourseSection
} from "@/app/studio/course-navigation";
import { CourseMedia } from "@/app/studio/course-media";
import { LessonText } from "@/app/studio/lesson-text";
import { LaunchPortfolioPreparation, LaunchPortfolioRubricReview } from "@/app/studio/launch-portfolio-rubric";
import { sortCourseActivities } from "@/app/studio/activity-order";
import { reviewCourseData } from "./review-course-data";
import type { CourseActivity, RubricCriterion } from "@/lib/course-types";

type ReviewSection = Extract<CourseSection, "home" | "modules" | "assignments" | "resources" | "discussions" | "quiz" | "evaluation">;
const modules = reviewCourseData.modules;
const activities: CourseActivity[] = reviewCourseData.activities;
const criteria: RubricCriterion[] = reviewCourseData.criteria;
const quiz = reviewCourseData.quiz;
const survey = [
  "The course explained what I would be able to do.",
  "I could find the next activity without help.",
  "The resources were readable and easy to use.",
  "The project-direction practice helped me compare possible projects (for example, the Gauntlet, text case or guided lesson).",
  "The Direction Brief helped me choose a focused project.",
  "First Move Studio helped me design a useful first test.",
  "Feedback helped me make or justify a change.",
  "The assignment criteria made expectations clear.",
  "The course helped me judge whether a project idea was feasible given my available time, resources, and support.",
  "I can apply the course’s project decision-making process (choosing a direction, planning a first action, and learning from evidence and feedback) to another project.",
  "What would make this course better? (Optional)"
];

const nav: { id: ReviewSection; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "modules", label: "Modules" },
  { id: "assignments", label: "Assignments" },
  { id: "resources", label: "Resources" },
  { id: "discussions", label: "Discussions" },
  { id: "quiz", label: "Quiz" },
  { id: "evaluation", label: "Evaluation" }
];

export function ReviewStudio() {
  const orderedActivities = useMemo(
    () => modules.flatMap(module =>
      sortCourseActivities(activities.filter(activity => activity.module_id === module.id), criteria)),
    []
  );
  const [section, setSection] = useState<ReviewSection>("home");
  const [selectedId, setSelectedId] = useState("");
  const selected = orderedActivities.find(activity => activity.id === selectedId);
  const selectedCriteria = criteria.filter(item => item.activity_id === selectedId);
  const portfolio = selected?.slug === "launch-portfolio";
  const selectedIndex = selected ? orderedActivities.findIndex(item => item.id === selectedId) : -1;

  const focusPending = useRef(false);
  const contentId = section === "modules" && selected ? "review-lesson-title" : "review-content";

  function focusContent(id: string) {
    const target = document.getElementById(id);
    target?.focus({ preventScroll: true });
    target?.scrollIntoView?.({ block: "start", behavior: "instant" });
  }

  useEffect(() => {
    if (!focusPending.current) return;
    focusPending.current = false;
    focusContent(contentId);
  }, [section, selectedId, contentId]);

  function openActivity(id: string) {
    if (section === "modules" && id === selectedId) {
      focusContent(contentId);
      return;
    }
    focusPending.current = true;
    setSelectedId(id);
    setSection("modules");
  }
  function openSection(id: ReviewSection) {
    if (id === section) {
      focusContent(contentId);
      return;
    }
    focusPending.current = true;
    setSection(id);
  }

  return (
    <main id="review-main" className="page-wrap studio-container faculty-review">
      <a className="skip" href={'#' + contentId} onClick={event => {
        event.preventDefault();
        focusContent(contentId);
      }}>Skip to course content</a>
      <header className="review-masthead">
        <p className="eyebrow">Open World Learning Lab · Faculty review</p>
        <h1>{reviewCourseData.title}</h1>
        <p className="review-intro">Explore the course and try guided practice. This review does not save, share or grade work.</p>
        <p className="review-access">No sign-in required for review. <a className="back-link" href="/login">Sign in to the enrolled course</a></p>
      </header>
      <div className="course-layout">
        <nav className="course-navigation" aria-label="Course navigation">
          {nav.map(item =>
            <button key={item.id} type="button" aria-current={section === item.id ? "page" : undefined}
              onClick={() => openSection(item.id)}>{item.label}</button>
          )}
        </nav>
        <div className="course-content" id="review-content" tabIndex={-1} role="region"
          aria-label={nav.find(item => item.id === section)?.label}>
          {section === "home" && <CourseHome
            description={reviewCourseData.description} modules={modules}
            activities={orderedActivities} submissions={[]} feedback={[]}
            instructor={true} review={true} criteria={criteria}
            onOpen={openActivity} onModules={() => {
              setSelectedId("");
              openSection("modules");
            }} />}
          {section === "modules" && <div className="module-reader">
            <CourseOutline modules={modules} activities={orderedActivities} criteria={criteria}
              selectedId={selectedId} review onOpen={openActivity} />
            <section className="studio-work" aria-label="Lesson content">
              {!selected && <div className="studio-panel"><h2>Choose a lesson</h2>
                <p>Begin with Module 1 or select any activity from the module pathway to review its instructional content.</p>
                <button type="button" className="feedback-button" onClick={() => openActivity(orderedActivities[0].id)}>Begin Module 1</button>
              </div>}
              {selected && <div className="studio-panel">
                <header className="lesson-reader-heading">
                  <h2 id="review-lesson-title" tabIndex={-1}>{selected.title}</h2>
                  <LessonContext modules={modules} activities={orderedActivities} activity={selected} criteria={criteria} review />
                </header>
                {portfolio && <p className="preview-banner review-hold">
                  <strong>Final submission and scoring are on hold.</strong> The preparation template and 60-point academic rubric are available below.
                </p>}
                <ActivityPacing slug={selected.slug} review portfolioOnHold={portfolio} />
                {(selected.slug === "module-two-introduction" || portfolio) && <LaunchPortfolioPreparation review />}
                <div className="lesson-instruction-body">
                  <LessonText key={selected.id} text={selected.instructions} review headingLevel={3} />
                </div>
                {portfolio && <LaunchPortfolioRubricReview onHold={true} />}
                {!portfolio && selectedCriteria.length > 0 && <section aria-label="Assignment rubric">
                  <h3>How your work will be evaluated</h3>
                  <ul>{selectedCriteria.map(item =>
                    <li key={item.id}><strong>{item.title} ({item.maximum_points} points)</strong> — {item.description}</li>)}
                  </ul>
                  <p className="form-note">Scoring and submissions are unavailable in faculty review mode.</p>
                </section>}
              </div>}
              {selectedIndex >= 0 && <nav className="studio-actions review-lesson-controls" aria-label="Lesson navigation">
                <button type="button" className="secondary-button" disabled={selectedIndex === 0}
                  onClick={() => openActivity(orderedActivities[selectedIndex - 1].id)}>Previous lesson</button>
                <button type="button" className="feedback-button"
                  onClick={() => selectedIndex < orderedActivities.length - 1
                    ? openActivity(orderedActivities[selectedIndex + 1].id)
                    : openSection("assignments")}>
                  {selectedIndex < orderedActivities.length - 1 ? "Next lesson" : "Review assignments"}
                </button>
              </nav>}
            </section>
          </div>}
          {section === "assignments" && <section aria-label="Assignment and rubric review">
            <AssignmentList activities={orderedActivities} criteria={criteria} submissions={[]}
              feedback={[]} scores={[]} portfolioOpen={false} onOpen={openActivity} showFeedback={false}  catalog={true} />
            <LaunchPortfolioRubricReview onHold={true} />
          </section>}
          {section === "resources" && <>
            <CourseResources activities={orderedActivities} onOpen={openActivity} review />
            <section aria-labelledby="review-media-heading">
              <h3 id="review-media-heading">Course videos and transcripts</h3>
              <CourseMedia item="overview" review />
              <CourseMedia item="direction" review />
              <CourseMedia item="firstmove" review />
            </section>
          </>}
          {section === "discussions" && <section aria-labelledby="review-discussions-heading">
            <h2 id="review-discussions-heading">Facilitated discussions</h2>
            <p>The enrolled course includes Course questions and peer exchange spaces. Their purpose is to support learner
              questions, feedback and reflection. Actual discussion posts and participant identities are private and not shown here.</p>
          </section>}
          {section === "quiz" && <section aria-labelledby="review-quiz-heading">
            <h2 id="review-quiz-heading">Learning assessment · Kirkpatrick Level 2</h2>
            <p>Knowledge is checked through ten authored questions. Skills are assessed through the Direction Brief, First Move practice, and Launch Portfolio. Attitudes, confidence, willingness to revise, and commitment are explored in Your Next Move.</p>
            <h3>Knowledge check · 10 questions</h3>
            <p>Choose the answer that best reflects the learning in Project Launch Lab. These are read-only assessment previews; correct answers, response data and scoring are not exposed.</p>
            <ol className="review-questions">
              {quiz.map(question => <li key={question.position}>
                <strong>{question.prompt}</strong>
                <ol type="A">{question.options.map((option, index) => <li key={index}>{option}</li>)}</ol>
              </li>)}
            </ol>
            <h3>Attitudes, confidence & commitment · Your Next Move</h3>
            <p>Ungraded reflection following the Level 2 knowledge and performance assessments.</p>
            <ol>
              <li>How confident are you that you could narrow a big idea to one first action that fits your time and resources? Rate 1–5 and explain your rating.</li>
              <li>If a small test gives an unexpected result, how willing would you be to revisit your plan? Rate 1–5 and identify a barrier to revision.</li>
              <li>Which next move feels realistic within the next week? Choose a safe first action, ask for feedback or permission, identify a resource or barrier, or reconsider your direction. Name a small step or explain a genuine barrier.</li>
              <li>A club wants to create a huge mural, has one hour, and lacks permission to paint a wall. What would you check first to find a relevant, feasible, focused way to learn something?</li>
            </ol>
            <button type="button" className="secondary-button" onClick={() => {
              const reflection = orderedActivities.find(item => item.slug === "your-next-move-reflection");
              if (reflection) openActivity(reflection.id);
            }}>Open the interactive reflection in Module 2</button>
          </section>}
          {section === "evaluation" && <section aria-labelledby="review-evaluation-heading">
            <h2 id="review-evaluation-heading">Course evaluation · Kirkpatrick Level 1</h2>
            <p>This end-of-course survey asks learners how useful, understandable, accessible and applicable their learning experience was.
              Rate questions 1–10 from 1 (strongly disagree) to 5 (strongly agree). The final question is optional and open-ended.</p>
            <ol className="review-questions">
              {survey.map(prompt => <li key={prompt}><strong>{prompt}</strong></li>)}
            </ol>
            <p className="form-note">Faculty review mode does not collect responses. The actual course evaluation is available to enrolled learners.</p>
          </section>}
        </div>
      </div>
    </main>
  );
}
