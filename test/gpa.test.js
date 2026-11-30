const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const {
  GRADE_POINTS,
  pointsToLetter,
  calculateGpa,
} = require('../src/gpa');

describe('GRADE_POINTS', () => {
  it('maps RGUKT letter grades to the values used in the UI', () => {
    assert.equal(GRADE_POINTS.Ex, 10);
    assert.equal(GRADE_POINTS.A, 9);
    assert.equal(GRADE_POINTS.B, 8);
    assert.equal(GRADE_POINTS.C, 7);
    assert.equal(GRADE_POINTS.D, 6);
    assert.equal(GRADE_POINTS.E, 5);
  });
});

describe('pointsToLetter', () => {
  it('round-trips the known point values', () => {
    assert.equal(pointsToLetter(10), 'Ex');
    assert.equal(pointsToLetter(9), 'A');
    assert.equal(pointsToLetter(8), 'B');
    assert.equal(pointsToLetter(7), 'C');
    assert.equal(pointsToLetter(6), 'D');
    assert.equal(pointsToLetter(5), 'E');
  });

  it('treats any other value as F', () => {
    assert.equal(pointsToLetter(0), 'F');
    assert.equal(pointsToLetter(4), 'F');
  });
});

describe('calculateGpa', () => {
  it('computes weighted GPA as sum(G×C) / sum(C)', () => {
    // Ex(10)×4 + A(9)×3 + B(8)×2 = 40 + 27 + 16 = 83; credits = 9
    const gpa = calculateGpa([
      { gradePoints: GRADE_POINTS.Ex, credits: 4 },
      { gradePoints: GRADE_POINTS.A, credits: 3 },
      { gradePoints: GRADE_POINTS.B, credits: 2 },
    ]);
    assert.equal(gpa, 83 / 9);
    assert.equal(Number(gpa.toFixed(2)), 9.22);
  });

  it('returns 10 when every subject is Ex', () => {
    const gpa = calculateGpa([
      { gradePoints: 10, credits: 4 },
      { gradePoints: 10, credits: 2.5 },
      { gradePoints: 10, credits: 1.5 },
    ]);
    assert.equal(gpa, 10);
  });

  it('weights higher-credit subjects more heavily', () => {
    const gpa = calculateGpa([
      { gradePoints: GRADE_POINTS.Ex, credits: 4 },
      { gradePoints: GRADE_POINTS.E, credits: 1 },
    ]);
    // (10*4 + 5*1) / 5 = 45/5 = 9
    assert.equal(gpa, 9);
  });
});
