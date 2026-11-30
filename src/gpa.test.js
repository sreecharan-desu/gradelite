const { test } = require("node:test");
const assert = require("node:assert/strict");
const { GRADE_POINTS, pointsToLetter, calculateGpa } = require("./gpa");

test("grade points match the UI select options", () => {
  assert.equal(GRADE_POINTS.Ex, 10);
  assert.equal(GRADE_POINTS.A, 9);
  assert.equal(GRADE_POINTS.B, 8);
  assert.equal(GRADE_POINTS.C, 7);
  assert.equal(GRADE_POINTS.D, 6);
  assert.equal(GRADE_POINTS.E, 5);
});

test("pointsToLetter mirrors calc_gpa letter mapping", () => {
  assert.equal(pointsToLetter(10), "Ex");
  assert.equal(pointsToLetter(9), "A");
  assert.equal(pointsToLetter(8), "B");
  assert.equal(pointsToLetter(7), "C");
  assert.equal(pointsToLetter(6), "D");
  assert.equal(pointsToLetter(5), "E");
  assert.equal(pointsToLetter(0), "F");
  assert.equal(pointsToLetter(4), "F");
});

test("calculateGpa is credit-weighted average", () => {
  // 10*4 + 9*3 + 8*1.5 = 40 + 27 + 12 = 79; credits 8.5 → 9.294...
  const gpa = calculateGpa([
    { gradePoints: 10, credits: 4 },
    { gradePoints: 9, credits: 3 },
    { gradePoints: 8, credits: 1.5 },
  ]);
  assert.equal(Number(gpa.toFixed(2)), 9.29);
});

test("all Ex grades yield 10.00", () => {
  const gpa = calculateGpa([
    { gradePoints: 10, credits: 4 },
    { gradePoints: 10, credits: 1.5 },
  ]);
  assert.equal(gpa, 10);
});
