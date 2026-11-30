/* Reader views follow the three steps and directed relationships in the accepted manuscripts. */
(() => {
  function labeled(text) {
    return Object.fromEntries([...text.matchAll(/^\s*- \*\*([^*]+)\*\*[：:]\s*(.*)$/gm)]
      .map(([, label, value]) => [label, value.trim()]));
  }

  function nodeIds(group) {
    const expanded = group.replace(/N(\d+)[—–-]N(\d+)/g, (_, start, end) =>
      Array.from({ length: Number(end) - Number(start) + 1 }, (unused, i) => 'N' + (Number(start) + i)).join('、'));
    return expanded.match(/N\d+/g) || [];
  }

  function graph(text) {
    const fields = labeled(text);
    const labels = Object.entries(fields).find(([key]) => key.startsWith('节点（'))?.[1] || '';
    const definitions = Object.fromEntries([...text.matchAll(/^\s*- `(N\d+)`[：:]\s*(.+)$/gm)]
      .map(([, key, detail]) => [key, detail]));
    const nodes = [...labels.matchAll(/`(N\d+)`\s*([^`；]+?)(?:[；。]|$)/g)]
      .map(([, id, label]) => ({ id, label: label.trim(), detail: definitions[id] }));
    const edges = [...fields['有向边语义'].matchAll(/`([^`→]+)→([^`]+)`（(.+?)）(?=[；。]|$)/g)]
      .map(([, from, to, meaning]) => ({ from: nodeIds(from), to: nodeIds(to), meaning }));
    const highlights = [...fields['逐步高亮'].matchAll(/第\s*\d+\s*步\s*`([^`]+)`/g)].map(([, ids]) => nodeIds(ids));
    return { question: fields['中心问题'], nodes, edges, highlights };
  }

  function project(manuscript) {
    const [introduction, ...parts] = manuscript.understanding.split(/^\s*- \*\*第\s*\d+\s*步[：:]/m);
    const material = [...introduction.matchAll(/^\s*>\s*(.+)$/gm)].map(([, line]) => line.trim());
    const steps = parts.map(part => ({
      title: part.slice(0, part.indexOf('**')).trim(),
      ...labeled(part)
    }));
    const exercise = labeled(manuscript.exercise);
    return { material, steps, graph: graph(manuscript.map), question: exercise['题目'], source: exercise['题源'] || exercise['题源声明'] };
  }

  window.mayuanReadings = Object.fromEntries(Object.entries(window.mayuanAntigravityManuscripts).map(([id, manuscript]) => [id, project(manuscript)]));
})();
