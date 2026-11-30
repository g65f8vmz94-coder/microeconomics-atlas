import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { runInNewContext } from 'node:vm';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const reportDir = resolve(root, 'docs/generated');

function loadState(courseSource, lessonSource, sectionSource) {
  const sandbox = { window: {} };
  runInNewContext(courseSource, sandbox);
  runInNewContext(lessonSource, sandbox);
  runInNewContext(sectionSource, sandbox);
  return {
    course: sandbox.window.mayuanCourse,
    lessons: sandbox.window.mayuanLessons,
    sectionLessons: sandbox.window.mayuanSectionLessons
  };
}

function present(value) {
  return typeof value === 'string' ? value.trim().length > 0 : value !== undefined && value !== null;
}

function duplicateValues(items) {
  const seen = new Set();
  const duplicates = new Set();
  for (const item of items) {
    if (seen.has(item)) duplicates.add(item);
    seen.add(item);
  }
  return [...duplicates];
}

function auditLesson(key, lesson) {
  const issues = [];
  const requiredText = ['id', 'title', 'chapter', 'bookPages', 'exam', 'examShort', 'examFormat', 'question', 'materialTitle', 'materialLabel', 'practiceIntro', 'practiceHint', 'answerSourceNote'];
  for (const field of requiredText) {
    if (!present(lesson[field])) issues.push(`缺少文本字段：${field}`);
  }
  if (lesson.id !== key) issues.push(`对象键与 id 不一致：${key} / ${lesson.id}`);

  if (!Array.isArray(lesson.material) || lesson.material.length < 4) issues.push('材料标记少于 4 条');
  else {
    const materialIds = lesson.material.map(item => item.id);
    if (duplicateValues(materialIds).length) issues.push(`材料 id 重复：${duplicateValues(materialIds).join('、')}`);
    lesson.material.forEach((item, index) => {
      if (!present(item.id) || !present(item.text) || !present(item.tag)) issues.push(`材料第 ${index + 1} 条字段不完整`);
    });
  }
  if (!/教学辅助材料/.test(lesson.materialLabel || '')) issues.push('材料标签未明确“教学辅助材料”');

  if (!Array.isArray(lesson.stages) || lesson.stages.length !== 3) issues.push('理解线不是固定 3 步');
  else lesson.stages.forEach((stage, index) => {
    for (const field of ['title', 'prompt', 'explanation', 'note']) {
      if (!present(stage[field])) issues.push(`理解线第 ${index + 1} 步缺少 ${field}`);
    }
  });

  if (!Array.isArray(lesson.principles) || lesson.principles.length < 3) issues.push('原理选择少于 3 项');
  else {
    const principleIds = lesson.principles.map(item => item.id);
    if (principleIds.filter(id => id === 'correct').length !== 1) issues.push('原理选择必须且只能有一个 correct');
    if (duplicateValues(principleIds).length) issues.push(`原理 id 重复：${duplicateValues(principleIds).join('、')}`);
    lesson.principles.forEach((item, index) => {
      if (!present(item.name) || !present(item.why)) issues.push(`原理第 ${index + 1} 项缺少名称或依据`);
    });
  }
  if (!present(lesson.principleFeedback?.correct) || !present(lesson.principleFeedback?.wrong)) issues.push('原理正误反馈不完整');

  if (!Array.isArray(lesson.answerOrder) || lesson.answerOrder.length < 3) issues.push('完整答案少于 3 段');
  else {
    const answerIds = lesson.answerOrder.map(item => item.id);
    if (duplicateValues(answerIds).length) issues.push(`答案段 id 重复：${duplicateValues(answerIds).join('、')}`);
    lesson.answerOrder.forEach((item, index) => {
      if (!present(item.id) || !present(item.short) || !present(item.text)) issues.push(`完整答案第 ${index + 1} 段字段不完整`);
    });
  }
  if (!Array.isArray(lesson.practiceEvidence) || lesson.practiceEvidence.length < 2 || lesson.practiceEvidence.some(item => !present(item))) issues.push('练习证据少于 2 项或存在空项');

  const map = lesson.map;
  if (!map || !present(map.ariaLabel) || !present(map.path) || !Array.isArray(map.nodes) || map.nodes.length < 4) issues.push('论证图基础字段不完整');
  else {
    const nodeIds = map.nodes.map(node => node[0]);
    if (duplicateValues(nodeIds).length) issues.push(`论证图节点 id 重复：${duplicateValues(nodeIds).join('、')}`);
    if (!Array.isArray(map.activeByStage) || map.activeByStage.length !== 3) issues.push('论证图步骤高亮不是 3 项');
    else map.activeByStage.forEach(id => { if (!nodeIds.includes(id)) issues.push(`论证图高亮指向未知节点：${id}`); });
    nodeIds.forEach(id => { if (!present(map.copy?.[id])) issues.push(`论证图节点缺少解释：${id}`); });
  }

  const review = lesson.review;
  if (!review) issues.push('缺少复习线');
  else {
    for (const field of ['conceptHeading', 'methodHeading', 'methodText', 'sourceNote', 'examHeading']) {
      if (!present(review[field])) issues.push(`复习线缺少 ${field}`);
    }
    for (const [field, minimum] of [['rows', 2], ['mapNodes', 3], ['outline', 3], ['errors', 3]]) {
      if (!Array.isArray(review[field]) || review[field].length < minimum) issues.push(`复习线 ${field} 少于 ${minimum} 项`);
    }
  }

  if (!Array.isArray(lesson.sources) || lesson.sources.length < 3) issues.push('来源少于 3 项');
  else {
    lesson.sources.forEach((source, index) => {
      if (!present(source.kind) || !present(source.title) || !present(source.detail)) issues.push(`来源第 ${index + 1} 项字段不完整`);
    });
    if (!lesson.sources.some(source => source.kind === '教材')) issues.push('来源中缺少教材');
    if (!lesson.sources.some(source => source.kind === '范围')) issues.push('来源中缺少资料范围边界');
  }

  const isOrganizedExam = /整理真题/.test(lesson.exam || '');
  const isTextbookOrWebExercise = /教材.*练习|网页编制/.test(lesson.exam || '');
  if (isOrganizedExam && /不是整理真题/.test(lesson.examFormat || '')) issues.push('整理真题与 examFormat 标签冲突');
  if (isTextbookOrWebExercise && !/不是整理真题/.test(lesson.examFormat || '')) issues.push('教材题或网页编题未明确“不是整理真题”');
  if (/整理真题/.test(lesson.exam || '') && !/(无附带材料|无原附材料|材料正文未保留|未保留材料正文|原题无附带材料)/.test(lesson.examFormat || '')) issues.push('整理真题未说明原题材料边界');

  return { id: lesson.id || key, title: lesson.title || '', issueCount: issues.length, issues };
}

function renderMarkdown(report) {
  const rows = report.lessons.map(item => `| \`${item.id}\` | ${item.title} | ${item.issueCount ? '未通过' : '通过'} | ${item.issues.length ? item.issues.join('；') : '—'} |`).join('\n');
  return `# 全书课程内容合同自动审计

- 教材单元：${report.unitCount}
- 编号节：${report.sectionCount}
- 一级正文条目：${report.topicCount}
- 程序单元：${report.lessonCount}
- 通过完整合同：${report.validLessonCount}
- 存在问题：${report.invalidLessonCount}
- 全局问题：${report.globalIssues.length ? report.globalIssues.join('；') : '无'}
- 总结论：${report.ok ? '通过' : '未通过'}

| unit id | 页面 | 合同 | 问题 |
| --- | --- | --- | --- |
${rows}

## 审计范围

逐页检查材料标记、三步理解线、原理选择与正误反馈、三段以上完整答案、练习证据、论证图节点与步骤高亮、复习线、来源边界和题源标签。该检查证明结构合同完整，不替代教材逐句内容审核、答案正确性和真实浏览器操作。
`;
}

export async function auditCourseContent({ writeReport = true } = {}) {
  const [courseSource, lessonSource, sectionSource] = await Promise.all([
    readFile(resolve(root, 'content/course.js'), 'utf8'),
    readFile(resolve(root, 'content/lesson.js'), 'utf8'),
    readFile(resolve(root, 'content/section-lessons.js'), 'utf8')
  ]);
  const { course, lessons, sectionLessons } = loadState(courseSource, lessonSource, sectionSource);
  const globalIssues = [];
  const lessonEntries = Object.entries(lessons);
  const lessonAudits = lessonEntries.map(([key, value]) => auditLesson(key, value));
  const sectionCount = course.units.reduce((sum, unit) => sum + unit.sections.length, 0);
  const expectedTopics = course.units.flatMap(unit => unit.sections.length
    ? unit.sections.flatMap(section => section.topics.map(([title, page]) => `${title}@${page}`))
    : unit.topics.map(([title, page]) => `${title}@${page}`));
  const coveredTopics = Object.values(sectionLessons).flatMap(item => item.coverageTopics.map(topic => `${topic.title}@${topic.page}`));
  const referencedLessonIds = course.units.flatMap(unit => Array.from(unit.lessons));
  const missingLessonIds = referencedLessonIds.filter(id => !lessons[id]);
  const unreferencedLessonIds = Object.keys(lessons).filter(id => !referencedLessonIds.includes(id));
  if (missingLessonIds.length) globalIssues.push(`课程目录引用不存在页面：${missingLessonIds.join('、')}`);
  if (unreferencedLessonIds.length) globalIssues.push(`存在未被课程目录引用页面：${unreferencedLessonIds.join('、')}`);
  if (duplicateValues(referencedLessonIds).length) globalIssues.push(`课程目录重复引用页面：${duplicateValues(referencedLessonIds).join('、')}`);
  if (duplicateValues(expectedTopics).length) globalIssues.push(`教材目录正文条目重复：${duplicateValues(expectedTopics).join('、')}`);
  if (duplicateValues(coveredTopics).length) globalIssues.push(`综合页重复覆盖正文条目：${duplicateValues(coveredTopics).join('、')}`);
  if (JSON.stringify([...expectedTopics].sort()) !== JSON.stringify([...coveredTopics].sort())) globalIssues.push('69 个正文条目与综合页 coverageTopics 不完全一致');

  const invalidLessonCount = lessonAudits.filter(item => item.issueCount).length;
  const report = {
    auditor: 'scripts/audit-course-content.mjs',
    unitCount: course.units.length,
    sectionCount,
    topicCount: expectedTopics.length,
    lessonCount: lessonEntries.length,
    validLessonCount: lessonEntries.length - invalidLessonCount,
    invalidLessonCount,
    globalIssues,
    ok: invalidLessonCount === 0 && globalIssues.length === 0,
    lessons: lessonAudits
  };
  if (writeReport) {
    await mkdir(reportDir, { recursive: true });
    await writeFile(resolve(reportDir, 'course-content-audit.json'), `${JSON.stringify(report, null, 2)}\n`, 'utf8');
    await writeFile(resolve(reportDir, '全书课程内容合同自动审计.md'), renderMarkdown(report), 'utf8');
  }
  return report;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const report = await auditCourseContent();
  console.log(`course content audit: ${report.validLessonCount}/${report.lessonCount} lessons valid, ${report.globalIssues.length} global issues`);
  if (!report.ok) process.exitCode = 1;
}
