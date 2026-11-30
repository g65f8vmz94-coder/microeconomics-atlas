import {access, readFile, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const contentRoot = path.join(root, 'content');
const map = JSON.parse(await readFile(path.join(contentRoot, 'book-map.json'), 'utf8'));
const reviews = JSON.parse(await readFile(path.join(contentRoot, 'manuscript-reviews.json'), 'utf8'));
const contentFiles = ['financial-intermediation.json','chapter2-units.json','chapter4-unit.json','chapter14-unit.json','market-priority-units.json','remaining-units.json'];
const groups = await Promise.all(contentFiles.map(async file => JSON.parse(await readFile(path.join(contentRoot, file), 'utf8'))));
const units = groups.flatMap(group => Array.isArray(group) ? group : [group]);
const chapterNumber = unit => Number(unit.chapter.match(/\d+/)?.[0]);
const reviewed = [...reviews.reviewed].sort((a,b) => a.chapter - b.chapter);
const reviewedChapters = reviewed.map(item => item.chapter);

if (reviews.schemaVersion !== 1 || new Set(reviewedChapters).size !== reviewedChapters.length) throw new Error('讲稿审核登记格式或章号重复');
for (const item of reviewed) {
  if (!map.chapters.some(chapter => chapter.no === item.chapter)) throw new Error('审核登记引用未知章节：' + item.chapter);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(item.reviewedOn)) throw new Error('审核登记缺少日期：第 ' + item.chapter + ' 章');
  await access(path.join(root, item.source));
}

const allChapters = map.chapters.map(chapter => chapter.no);
const missingChapters = allChapters.filter(chapter => !reviewedChapters.includes(chapter));
const reviewedUnitIds = units.filter(unit => reviewedChapters.includes(chapterNumber(unit))).map(unit => unit.id);
const reviewedOnByChapter = Object.fromEntries(reviewed.map(item => [String(item.chapter), item.reviewedOn]));
const chapterSources = Object.fromEntries(reviewed.map(item => [String(item.chapter), item.source]));
const latestReviewDate = reviewed.map(item => item.reviewedOn).sort().at(-1) || null;

const status = {
  reviewedManuscript: {
    source: 'content/manuscript-reviews.json',
    reviewedOn: latestReviewDate,
    reviewedOnByChapter,
    chapterSources,
    chapters: reviewedChapters,
    unitIds: reviewedUnitIds
  },
  missingChapters
};
await writeFile(path.join(contentRoot, 'manuscript-status.json'), JSON.stringify(status, null, 2) + '\n');
console.log(`已由审核登记生成讲稿状态：已审第 ${reviewedChapters.join('、')} 章，待审 ${missingChapters.length} 章`);
