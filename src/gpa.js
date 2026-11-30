/**
 * GradeLite GPA helpers.
 * Grade → points come from the subject <select> options in public/index.html
 * and the letter display mapping in public/js/script.js (calc_gpa).
 */

/** Letter grades selectable in the UI and their point values. */
const GRADE_POINTS = Object.freeze({
  Ex: 10,
  A: 9,
  B: 8,
  C: 7,
  D: 6,
  E: 5,
});

/**
 * Map a numeric grade point back to a letter (same rules as calc_gpa).
 * Values other than 10/9/8/7/6/5 display as F.
 */
function pointsToLetter(points) {
  if (points === 10) return 'Ex';
  if (points === 9) return 'A';
  if (points === 8) return 'B';
  if (points === 7) return 'C';
  if (points === 6) return 'D';
  if (points === 5) return 'E';
  return 'F';
}

/**
 * GPA = sum(gradePoints × credits) / sum(credits)
 * Matches public/js/script.js calc_gpa().
 *
 * @param {{ gradePoints: number, credits: number }[]} subjects
 * @returns {number} raw GPA (caller may .toFixed(2) for display)
 */
function calculateGpa(subjects) {
  let totalPoints = 0;
  let totalCredits = 0;

  for (const { gradePoints, credits } of subjects) {
    totalPoints += gradePoints * credits;
    totalCredits += credits;
  }

  return totalPoints / totalCredits;
}

module.exports = {
  GRADE_POINTS,
  pointsToLetter,
  calculateGpa,
};
