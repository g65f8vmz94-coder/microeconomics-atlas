import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { runInNewContext } from 'node:vm';

const root = resolve(import.meta.dirname, '..');
test('course site has a verified outline, reviewed materials and accessible lesson routes', async () => {
  const read = path => readFile(resolve(root, path), 'utf8');
  const [html, app, courseSource, lesson, sectionLessons, manuscripts, draftStatusSource, packageText] =
    await Promise.all(['index.html','app.js','content/course.js','content/lesson.js','content/section-lessons.js',
      'content/antigravity-manuscripts.js','content/draft-status.js','package.json'].map(read));
  const packageJson = JSON.parse(packageText);
  const courseSandbox = { window: {} };
  const lessonSandbox = { window: {} };
  runInNewContext(courseSource, courseSandbox);
  runInNewContext(draftStatusSource, courseSandbox);
  runInNewContext(lesson, lessonSandbox);
  runInNewContext(sectionLessons, lessonSandbox);
  runInNewContext(manuscripts, lessonSandbox);
  const units = courseSandbox.window.mayuanCourse.units;
  const sectionCount = units.reduce((sum, unit) => sum + unit.sections.length, 0);
  const topicCount = units.reduce((sum, unit) => sum + (unit.sections.length ? unit.sections.reduce((count, section) => count + section.topics.length, 0) : unit.topics.length), 0);
  assert.match(html, /content\/lesson\.js/);
  assert.match(html, /content\/course\.js/);
  assert.match(html, /content\/section-lessons\.js/);
  assert.match(html, /favicon\.svg/);
  for (const script of ['course','lesson','section-lessons','draft-status','antigravity-manuscripts','sources','reading','sample-reading','reader-ui']) {
    assert.ok(html.includes('content/' + script + '.js?v=' + packageJson.version), script + ' cache version');
  }
  assert.match(app, /function practiceLabel\(\)/);
  assert.match(app, /题源定位/);
  assert.match(app, /#\/contents/);
  assert.match(app, /materialLabel/);
  assert.match(app, /bindShowAnswer/);
  assert.match(app, /sourcesPage/);
  assert.match(app, /manuscriptFold/);
  assert.match(app, /casePage/);
  assert.match(lesson, /矛盾的普遍性和特殊性/);
  assert.match(lesson, /实践为什么是检验真理的唯一标准/);
  assert.match(lesson, /社会存在与社会意识的辩证关系/);
  assert.match(lesson, /为什么说人民群众是历史的创造者/);
  assert.match(lesson, /商品二因素矛盾的三层根源/);
  assert.match(lesson, /剩余价值从哪里产生/);
  assert.match(lesson, /马克思主义四个基本特征如何统一/);
  assert.match(lesson, /科学社会主义的“科学”在哪里/);
  assert.match(lesson, /垄断为什么没有消除竞争/);
  assert.match(lesson, /历史必然、长期过程与人的努力/);
  assert.match(lesson, /原卷为纯论述题，无附带材料/);
  assert.match(lesson, /教学辅助材料（依据题源主题改写，非原卷逐字复刻）/);
  assert.equal(units.length, 8);
  assert.equal(courseSandbox.window.mayuanDraftStatus.unitCount, 8);
  assert.equal(courseSandbox.window.mayuanDraftStatus.targetLessonCount, 31);
  assert.equal(courseSandbox.window.mayuanDraftStatus.readyUnits, 8);
  assert.equal(courseSandbox.window.mayuanDraftStatus.missingUnits, 0);
  assert.equal(Object.keys(courseSandbox.window.mayuanDraftStatus.units).length, 8);
  assert.equal(sectionCount, 21);
  assert.equal(topicCount, 69);
  assert.equal(Object.keys(lessonSandbox.window.mayuanSectionLessons).length, 22);
  assert.equal(Object.keys(lessonSandbox.window.mayuanLessons).length, 32);
  assert.equal(Object.keys(lessonSandbox.window.mayuanAntigravityManuscripts).length, 31);
  assert.equal(Object.values(lessonSandbox.window.mayuanLessons).filter(item => item.reviewStatus?.includes('已审核')).length, 32);
  const coveredTopics = Object.values(lessonSandbox.window.mayuanSectionLessons).flatMap(item => item.coverageTopics);
  const expectedTopics = units.flatMap(unit => unit.sections.length ? unit.sections.flatMap(section => section.topics.map(([title, page]) => ({ title, page }))) : unit.topics.map(([title, page]) => ({ title, page })));
  assert.equal(coveredTopics.length, 69);
  assert.equal(new Set(coveredTopics.map(item => `${item.title}@${item.page}`)).size, 69);
  assert.equal(
    JSON.stringify(coveredTopics.map(item => `${item.title}@${item.page}`).sort()),
    JSON.stringify(expectedTopics.map(item => `${item.title}@${item.page}`).sort())
  );
  assert.ok(units.every(unit => unit.lessons.every(id => lessonSandbox.window.mayuanLessons[id])));
  assert.ok(Object.values(lessonSandbox.window.mayuanSectionLessons).every(item => item.stages.length === 3));
  assert.ok(Object.values(lessonSandbox.window.mayuanSectionLessons).every(item => item.answerOrder.length === 3));
  assert.ok(Object.values(lessonSandbox.window.mayuanSectionLessons).every(item => /不是整理真题/.test(item.examFormat)));
});
