import test from 'node:test';
import assert from 'node:assert/strict';
import { auditCourseContent } from '../scripts/audit-course-content.mjs';

test('all 32 lesson pages satisfy the operational content contract', async () => {
  const report = await auditCourseContent({ writeReport: false });
  assert.equal(report.ok, true);
  assert.equal(report.unitCount, 8);
  assert.equal(report.sectionCount, 21);
  assert.equal(report.topicCount, 69);
  assert.equal(report.lessonCount, 32);
  assert.equal(report.validLessonCount, 32);
  assert.equal(report.invalidLessonCount, 0);
  assert.deepEqual(Array.from(report.globalIssues), []);
  assert.ok(report.lessons.every(item => item.issueCount === 0));
});
