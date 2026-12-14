const assert = require("node:assert/strict");
const score = require("./model.js");
const demo = [70,0,32,12,1500];
const [[p,pc],[m,mc]]=score(...demo);
assert(Math.abs(p-0.6574057934021802)<1e-13);
assert(Math.abs(m-0.6386742316221622)<1e-13);
assert(p>=pc && m<mc);
for (const [index,value] of [[0,17],[0,75.4],[1,2],[2,0],[3,-1],[4,NaN],[4,Infinity],[4,0]]) {
  const r=[...demo]; r[index]=value; assert.throws(()=>score(...r), RangeError);
}
assert.equal(score(60,1,37,8,1500)[1][0],m);
console.log("Synthetic example, boundary checks and comparator invariance passed.");
