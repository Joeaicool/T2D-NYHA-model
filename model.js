// Final log-odds coefficients on the original input scales. Calibration is included.
"use strict";
function score(age, male, albumin, urea, nt) {
  if (![age,male,albumin,urea,nt].every(Number.isFinite) ||
      age < 18 || age > 120 || !Number.isInteger(age) || ![0,1].includes(male) ||
      albumin <= 0 || albumin > 100 || urea <= 0 || urea > 200 || nt <= 0 || nt > 1000000)
    throw new RangeError("Check all five entries and units.");
  const z = Math.log1p(nt);
  const five = -2.3438033853998843 + 0.024131263804297774 * age
             - 0.04319666247658837 * male - 0.054534513471647415 * albumin
             + 0.05199067587305557 * urea + 0.3319146294913562 * z;
  const single = -3.9315590144497885 + 0.6154283865598607 * z;
  const expit = l => 1 / (1 + Math.exp(-l));
  return [[expit(five), 0.5878585378597189], [expit(single), 0.6826985642165618]];
}
if (typeof module !== "undefined" && module.exports) module.exports = score;
