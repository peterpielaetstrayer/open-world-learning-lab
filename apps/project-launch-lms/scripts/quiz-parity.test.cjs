/* eslint-disable @typescript-eslint/no-require-imports -- Node test for release data. */
const assert = require("node:assert/strict");
const fs = require("node:fs");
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
