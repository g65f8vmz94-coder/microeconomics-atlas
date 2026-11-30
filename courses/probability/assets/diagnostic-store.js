'use strict';

(function (scope) {
  const empty = () => ({attempts:[]});
  const last = items => items[items.length - 1];

  function sealExpired(record, now) {
    const current = last(record.attempts);
    if (current && !current.submittedAt && now >= current.deadline) {
      current.submittedAt = current.deadline;
      current.reason = 'timeout';
      return true;
    }
    return false;
  }

  // The transaction first enforces the deadline, even if its caller woke from sleep.
  function change(record, command, now, config) {
    const changed = sealExpired(record, now);
    const current = last(record.attempts);
    if (command.type === 'start' && (!current || current.submittedAt) &&
        (current?.id || '') === command.previous && !record.attempts.some(a => a.id === command.id)) {
      record.attempts.push({id:command.id, startedAt:now, deadline:now + config.duration,
        submittedAt:null, reason:null, answers:{}, paper:{}, marks:{}});
      return true;
    }
    const a = record.attempts.find(attempt => attempt.id === command.id);
    if (!a) return changed;
    if (!a.submittedAt && config.parts.has(command.part)) {
      if (command.type === 'answer' && typeof command.value === 'string' && a.answers[command.part] !== command.value) {
        a.answers[command.part] = command.value;
        return true;
      }
      if (command.type === 'paper' && a.paper[command.part] !== Boolean(command.value)) {
        a.paper[command.part] = Boolean(command.value);
        return true;
      }
    }
    if (command.type === 'submit' && !a.submittedAt) {
      a.submittedAt = now;
      a.reason = 'manual';
      return true;
    }
    if (command.type === 'grade' && a.submittedAt && current?.submittedAt && config.parts.has(command.part)) {
      const limits = config.steps(command.part);
      const grades = command.grades;
      if (!limits || !Array.isArray(grades) || !grades.length || !grades.every(([i, value]) =>
        Number.isInteger(i) && i >= 0 && i < limits.length &&
        (value === null || (Number.isInteger(value) && value >= 0 && value <= limits[i])))) return changed;
      const row = a.marks[command.part] || (a.marks[command.part] = {});
      for (const [i, value] of grades) {
        if (value === null) delete row[i];
        else row[i] = value;
      }
      return true;
    }
    return changed;
  }

  function openDb() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open('probability-between-diagnostic-v1', 1);
      request.onupgradeneeded = () => request.result.createObjectStore('papers');
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
      request.onblocked = () => reject(new Error('database busy'));
    });
  }
  // Read the three papers in one snapshot. A recap may also be the first page
  // opened after a closed tab's deadline. Seal that attempt in the same transaction.
  async function readPapers(ids, project, enforceDeadline = false) {
    const db = await openDb();
    try {
      return await new Promise((resolve, reject) => {
        const result = {};
        const tx = db.transaction('papers',enforceDeadline ? 'readwrite' : 'readonly');
        const table = tx.objectStore('papers');
        for (const id of ids) {
          const read = table.get(id);
          read.onsuccess = () => {
            const record = read.result;
            if (!record?.attempts.length) return;
            if (enforceDeadline && sealExpired(record, Date.now())) table.put(record, id);
            result[id] = project(record.attempts);
          };
        }
        tx.oncomplete = () => resolve(result);
        tx.onabort = tx.onerror = () => reject(tx.error || new Error('storage unavailable'));
      });
    } finally { db.close(); }
  }
  function latestByPaper(ids) {
    return readPapers(ids, attempts => {
      const a = last(attempts);
      return {deadline:a.deadline, submitted:Boolean(a.submittedAt)};
    });
  }
  function firstByPaper(ids) {
    return readPapers(ids, attempts => {
      const first = attempts[0], latest = last(attempts);
      return {id:first.id, startedAt:first.startedAt, submittedAt:first.submittedAt,
        marks:first.submittedAt ? first.marks || {} : {}, attempts:attempts.length,
        retaking:latest.id !== first.id && !latest.submittedAt,
        activeDeadline:latest.submittedAt ? null : latest.deadline};
    }, true);
  }
  async function open(config, warn) {
    let db;
    let latest = empty();
    try { db = await openDb(); } catch { warn(); }
    // Serialise local commands as well as using a read/write transaction across tabs.
    let queue = Promise.resolve();
    async function transact(command) {
      if (db) {
        try {
          return await new Promise((resolve, reject) => {
            const tx = db.transaction('papers','readwrite');
            const table = tx.objectStore('papers');
            const read = table.get(config.id);
            let next, changed;
            read.onsuccess = () => {
              next = read.result || empty();
              // Keep the last committed snapshot for a failed write (quota, private mode).
              latest = structuredClone(next);
              changed = change(next, command, Date.now(), config);
              if (changed) table.put(next, config.id);
            };
            tx.oncomplete = () => { latest = next; resolve({record:next, changed}); };
            tx.onabort = () => reject(tx.error || new Error('transaction aborted'));
            tx.onerror = () => reject(tx.error || new Error('storage unavailable'));
          });
        } catch { db.close(); db = null; warn(); }
      }
      return {changed:change(latest, command, Date.now(), config), record:structuredClone(latest)};
    }
    return {run(command) {
      const result = queue.then(() => transact(command));
      queue = result.catch(() => {});
      return result;
    }};
  }
  if (typeof module === 'object' && module.exports) module.exports = {empty, change};
  else scope.DiagnosticStore = {open,latestByPaper,firstByPaper};
})(globalThis);
