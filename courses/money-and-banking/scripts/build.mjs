import {cp, mkdir, readFile, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {addReadings} from './textbook-outline.mjs';
import {readingHtml} from './manuscript-reading.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = path.join(root, 'dist');
await mkdir(dist, {recursive: true});
const core = JSON.parse(await readFile(path.join(root, 'content/financial-intermediation.json'), 'utf8'));
const extra = JSON.parse(await readFile(path.join(root, 'content/chapter2-units.json'), 'utf8'));
const chapter4 = JSON.parse(await readFile(path.join(root, 'content/chapter4-unit.json'), 'utf8'));
const chapter14 = JSON.parse(await readFile(path.join(root, 'content/chapter14-unit.json'), 'utf8'));
const marketPriority = JSON.parse(await readFile(path.join(root, 'content/market-priority-units.json'), 'utf8'));
const remaining = JSON.parse(await readFile(path.join(root, 'content/remaining-units.json'), 'utf8'));
const bookMap = JSON.parse(await readFile(path.join(root, 'content/book-map.json'), 'utf8'));
const manuscriptStatus = JSON.parse(await readFile(path.join(root, 'content/manuscript-status.json'), 'utf8'));
const reviews = JSON.parse(await readFile(path.join(root, 'content/manuscript-reviews.json')));
const math = JSON.parse(await readFile(path.join(root,'content/answer-math.json')));
const chartMath = JSON.parse(await readFile(path.join(root,'content/chart-math.json')));
const equations = lines => lines.map(line=>readingHtml('$$'+line+'$$')).join('');
const scenes = new Map((await readFile(path.join(root,'content/lesson-scenes.txt'),'utf8')).trim().split('\n').map(line => {
  const [id,title,given] = line.split('|');
  return [id,{title,given}];
}));
await addReadings(bookMap, reviews.reviewed);
const materials = JSON.parse(await readFile(path.join(root, 'content/materials.json')));
bookMap.materials = materials.map(({path,sha256,...material}) => material);
bookMap.textbook = bookMap.edition;
delete bookMap.teacherSlidesRoot;
const chapterNumber = unit => Number(unit.chapter.match(/\d+/)?.[0] || 999);
const reviewedUnitIds = new Set(manuscriptStatus.reviewedManuscript.unitIds);
const units = [core, ...extra, ...marketPriority, chapter4, chapter14, ...remaining]
  .map(unit => ({
    ...unit,
    practice:{...unit.practice, workings:Object.fromEntries(Object.entries(math[unit.id] || {}).map(([row,lines])=>[
      row,equations([lines].flat())
    ]))},
    steps: unit.steps.map(step => {
      const scene = scenes.get(step.chart);
      if (!scene?.given) throw Error('缺少本步题设 '+step.chart);
      return chartMath[step.chart] ? {...step,scene,equations:equations(chartMath[step.chart])} : {...step,scene};
    }),
    manuscript: reviewedUnitIds.has(unit.id)
      ? {status: 'reviewed', label: '讲稿已审·页面已接入', reviewedOn: manuscriptStatus.reviewedManuscript.reviewedOnByChapter[String(chapterNumber(unit))]}
      : {status: 'missing', label: '讲稿待补'}
  }))
  .sort((a,b) => chapterNumber(a) - chapterNumber(b));
const ids = new Set(units.map(unit => unit.id));
if (ids.size !== units.length || units.some(unit => !unit.source || !unit.steps?.length || !unit.review?.length || !unit.practice?.answer?.length)) {
  throw new Error('课程单元内容契约失败');
}
await cp(path.join(root, 'src'), dist, {recursive: true});
await cp(path.join(root, 'models'), path.join(dist, 'models'), {recursive: true});
await writeFile(path.join(dist, 'content.json'), JSON.stringify(core, null, 2));
await writeFile(path.join(dist, 'units.json'), JSON.stringify(units, null, 2));
await writeFile(path.join(dist, 'book-map.json'), JSON.stringify(bookMap, null, 2));
await writeFile(path.join(dist, 'manuscript-status.json'), JSON.stringify(manuscriptStatus, null, 2));
console.log('已生成货币金融学课程：' + units.length + ' 个可操作单元，' + units.reduce((sum, unit) => sum + unit.steps.length, 0) + ' 个理解步骤');
