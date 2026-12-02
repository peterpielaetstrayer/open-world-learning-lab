/* eslint-disable @typescript-eslint/no-require-imports -- Node test for release data. */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const { createHash } = require("node:crypto");
const path = require("node:path");
const { test } = require("node:test");

const app = path.resolve(__dirname, "..");
const read = relative => fs.readFileSync(path.join(app, relative), "utf8");
const reviewerSource = read("app/review/project-launch-course/review-course-data.ts");
const sql = read("supabase/release/reconcile_quiz_and_portfolio_instructions.sql");
const reviewer = JSON.parse(reviewerSource.slice(reviewerSource.indexOf("{"), reviewerSource.lastIndexOf("}") + 1));
const candidate = JSON.parse(sql.split("$quiz_public$")[1]);
const publicFields = ({ position, prompt, options }) => ({ position, prompt, options });

function checkPublicQuiz(items) {
  assert.equal(items.length, 10);
  items.forEach((item, index) => {
    assert.deepEqual(Object.keys(item).sort(), ["options", "position", "prompt"]);
    assert.equal(item.position, index + 1);
    assert.ok(typeof item.prompt === "string" && item.prompt.trim());
    assert.equal(item.options.length, 3);
    assert.ok(item.options.every(option => typeof option === "string" && option.trim()));
    assert.equal(new Set(item.options).size, 3);
  });
}

test("reviewer matches the proposed enrolled quiz exactly and includes only public fields", () => {
  checkPublicQuiz(reviewer.quiz);
  assert.deepEqual(candidate.map(publicFields), reviewer.quiz);
});

if (process.env.PLL_QUIZ_PROJECTION_PATH) {
  test("database quiz projection matches the reviewer exactly", () => {
    const actual = JSON.parse(fs.readFileSync(process.env.PLL_QUIZ_PROJECTION_PATH, "utf8").replace(/^\uFEFF/, ""));
    checkPublicQuiz(actual);
    assert.deepEqual(actual, reviewer.quiz);
  });
}

test("the six-field release and reviewer share their instructional copy", () => {
  const copy = read("supabase/release/reconcile_course_framing_and_module_one.sql");
  const rollback = read("supabase/release/rollback_course_framing_and_module_one.sql");
  const home = (source, field) => source.split(field + " constant text := $pll_copy$")[1].split("$pll_copy$")[0];
  const rows = source => [...source.matchAll(/\('([a-f0-9-]{36})'::uuid, '([a-z-]+)', \$pll_copy\$([\s\S]*?)\$pll_copy\$, \$pll_copy\$([\s\S]*?)\$pll_copy\$\)/g)]
    .map(([, id, slug, before, after]) => ({ id, slug, before, after }));
  const core = text => text.split("\n\n").slice(0, -1);
  const forward = rows(copy);

  assert.deepEqual(core(reviewer.description), core(home(copy, "desired_home")));
  assert.equal(home(rollback, "desired_home"), home(copy, "expected_home"));
  assert.equal(home(rollback, "expected_home"), home(copy, "desired_home"));
  assert.deepEqual(forward.map(row => row.slug), [
    "module-one-introduction", "project-direction-lesson", "gauntlet-practice",
    "direction-comparison", "project-direction-brief",
  ]);
  assert.deepEqual(rows(rollback), forward.map(({ id, slug, before, after }) => ({ id, slug, before: after, after: before })));
  for (const { id, slug, after } of forward) {
    const activity = reviewer.activities.find(item => item.id === id && item.slug === slug);
    assert.ok(activity?.is_published, slug);
    if (slug === "gauntlet-practice") {
      assert.equal(activity.instructions, after, slug);
    } else {
      // The final block describes different actions available to each audience.
      assert.deepEqual(core(activity.instructions), core(after), slug);
      if (slug === "module-one-introduction" || slug === "project-direction-brief") {
        const milestones = text => [...text.matchAll(/\bDay (\d+)\b/g)].map(match => match[1]).sort();
        assert.deepEqual(milestones(activity.instructions), milestones(after), slug);
      }
    }
  }
});

test("reviewer and enrolled course ship identical media and resources", () => {
  for (const asset of ["overview.mp4", "overview.vtt", "direction.mp4", "direction.vtt", "firstmove.mp4", "firstmove.vtt",
    "launch-portfolio-template.txt", "project-launch-worksheets.txt"]) {
    const folder = asset.endsWith(".txt") ? "resources" : "media";
    const enrolled = fs.readFileSync(path.join(app, "public", folder, asset));
    const reviewed = fs.readFileSync(path.join(app, "public", "review-materials", asset));
    assert.ok(enrolled.equals(reviewed), asset);
  }
});

test("Portfolio copy matches the reviewer and its exact rollback, and gates opening", () => {
  const parse = source => [...source.matchAll(/\('([a-f0-9-]{36})'::uuid, '([a-z-]+)', \$portfolio_copy\$([\s\S]*?)\$portfolio_copy\$, \$portfolio_copy\$([\s\S]*?)\$portfolio_copy\$\)/g)]
    .map(([, id, slug, before, after]) => ({ id, slug, before, after }));
  const forward = parse(read("supabase/release/reconcile_portfolio_instruction_copy.sql"));
  const rollback = parse(read("supabase/release/rollback_portfolio_instruction_copy.sql"));
  const opening = read("supabase/release/open_portfolio_grading.sql");
  assert.deepEqual(forward.map(record => record.slug), ["launch-portfolio", "module-two-introduction"]);
  assert.deepEqual(rollback, forward.map(({ id, slug, before, after }) => ({ id, slug, before: after, after: before })));
  for (const { id, slug, after } of forward) {
    const snapshot = reviewer.activities.find(activity => activity.id === id && activity.slug === slug);
    assert.ok(snapshot?.is_published, slug);
    const instructions = slug === "launch-portfolio" ? value => value : value => value.split("### Plan your week\n\n").at(-1);
    assert.equal(instructions(after), instructions(snapshot.instructions), slug);
    assert.match(after, /(?:Day 7 milestone|60-point rubric)/);
    assert.doesNotMatch(after, /Final submission and scoring are on hold|After release/);
    const digest = createHash("md5").update(after, "utf8").digest("hex");
    assert.ok(opening.includes(`('${id}'::uuid, '${slug}', '${digest}')`), slug);
  }
});
