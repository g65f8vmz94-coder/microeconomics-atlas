'use strict';

(function () {
  const cards = [...document.querySelectorAll('[data-exam-id]')];
  const ids = cards.map(card => card.dataset.examId);
  let timer, version = 0;
  async function refresh() {
    const request = ++version;
    clearTimeout(timer);
    if (document.hidden) return;
    try {
      const rows = await DiagnosticStore.latestByPaper(ids);
      if (request!==version) return;
      let soonest = Infinity;
      for (const card of cards) {
        const row = rows[card.dataset.examId];
        const left = row ? row.deadline-Date.now() : 0;
        const active = row && !row.submitted && left>0;
        const status = !row ? '未开考' : active ? '作答中' : row.submitted ? '已交卷' : '已到时';
        card.querySelector('[data-progress]').textContent = status;
        card.querySelector('[data-open]').textContent = !row ? '查看试卷' : active ? '继续作答' : '查看答卷';
        if (active) soonest = Math.min(soonest,left);
      }
      if (Number.isFinite(soonest)) timer = setTimeout(refresh,soonest+80);
    } catch {
      // The static links remain usable when persistent storage is unavailable.
    }
  }
  const channels = [];
  try {
    for (const id of ids) {
      const channel = new BroadcastChannel('probability-between-diagnostic-'+id);
      channel.onmessage = () => { clearTimeout(timer); timer = setTimeout(refresh,100); };
      channels.push(channel);
    }
  } catch {}
  window.addEventListener('pageshow',refresh);
  window.addEventListener('focus',refresh);
  document.addEventListener('visibilitychange',refresh);
  refresh();
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('./sw.js').catch(() => {});
})();
