'use strict';

(function (scope) {
  function totals() {
    return {possible:0, checkedMax:0, earned:0, lost:0, steps:0, checked:0};
  }

  function addStep(total, max, value) {
    total.possible += max;
    total.steps++;
    // Zero is a recorded grade. In earlier attempts an ungraded step is absent.
    if (!Number.isInteger(value) || value < 0 || value > max) return false;
    total.checked++;
    total.checkedMax += max;
    total.earned += value;
    total.lost += max - value;
    return true;
  }

  function summarize(papers, records, points, notes, chapterCount) {
    const chapters = Array.from({length:chapterCount}, () => ({...totals(), byPaper:{}, misses:[], lockedLoss:0}));
    const methods = new Map();
    const cards = papers.map(paper => {
      const first = records[paper.id];
      const card = {...paper, first, ...totals(), pending:null};
      if (!first?.submittedAt) return card;

      points[paper.id].forEach((parts, qi) => parts.forEach((part, pi) => {
        part.steps.forEach(([max, number], i) => {
          const value = first.marks[part.id]?.[i];
          const chapter = chapters[number - 1];
          const graded = addStep(card, max, value);
          addStep(chapter, max, value);
          const chapterInPaper = chapter.byPaper[paper.id] ||= totals();
          addStep(chapterInPaper, max, value);
          if (!graded && !card.pending) card.pending = {q:qi + 1, part:part.id, step:i};
          if (!graded || value === max) return;
          if (first.retaking) { chapter.lockedLoss += max - value; return; }
          const detail = notes[paper.id][part.id];
          const step = detail.steps[i];
          const miss = {paper, attempt:first.id, q:qi+1, part:part.id, partNumber:pi+1, index:i,
            chapter:number, value, max, lost:max-value, label:step.label, links:detail.links};
          chapter.misses.push(miss);
          if (!methods.has(step.skill)) methods.set(step.skill, {id:step.skill, label:step.method,
            questions:new Set(), papers:new Set(), lost:0, misses:[]});
          const group = methods.get(step.skill);
          group.questions.add(paper.id + '/' + (qi+1));
          group.papers.add(paper.id);
          group.lost += miss.lost;
          group.misses.push(miss);
        });
      }));
      return card;
    });
    const repeated = [...methods.values()].filter(m => m.questions.size >= 2).sort((a,b) =>
      b.questions.size - a.questions.size || b.lost - a.lost || a.id.localeCompare(b.id));
    return {cards, chapters, repeated};
  }

  const api = {summarize};
  if (typeof module === 'object' && module.exports) module.exports = api;
  else scope.RecapModel = api;
})(globalThis);
