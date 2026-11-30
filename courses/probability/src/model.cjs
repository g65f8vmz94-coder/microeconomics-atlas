'use strict';
function factoryCounts(inputs) {
  const { jiaGood, jiaBad, yiGood, yiBad } = inputs;
  if (![jiaGood,jiaBad,yiGood,yiBad].every(x => Number.isInteger(x) && x >= 0)) throw new Error('Counts must be nonnegative integers');
  const jia = jiaGood+jiaBad, yi = yiGood+yiBad, bad = jiaBad+yiBad, good = jiaGood+yiGood, total = jia+yi;
  if (!total || !jia) throw new Error('The total and conditioning group must be positive');
  return {jia,yi,bad,good,total,prior:bad/total,conditional:jiaBad/jia,joint:jiaBad/total};
}
function orderedDraws(total, firstClass) {
  if (!Number.isInteger(total) || !Number.isInteger(firstClass) || total < 2 || firstClass < 1 || firstClass > total) throw new Error('Invalid draw model');
  return Array.from({length:total},(_,i)=>Array.from({length:total},(_,j)=>({i,j,legal:i!==j,A:i<firstClass,B:j<firstClass}))).flat().filter(x=>x.legal);
}
module.exports={factoryCounts,orderedDraws};
