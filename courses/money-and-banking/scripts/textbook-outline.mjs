import {readFile} from 'node:fs/promises';
import {readingHtml} from './manuscript-reading.mjs';

export async function loadOutline() {
  const source = await readFile(new URL('../content/textbook-readings.txt', import.meta.url), 'utf8');
  const chapters = new Map();
  let sections;
  for (const line of source.trim().split('\n')) {
    if (/^\d+$/.test(line)) {
      sections = [];
      chapters.set(Number(line), sections);
      continue;
    }
    const [,page,title,refs] = /^(\d+) (.+)\|(.+)$/.exec(line);
    sections.push({page:Number(page), title, refs:refs === '-' ? [] : refs.split(' ')});
  }
  return chapters;
}

const columns = {14:['参与者','变化','货币供给方向','机制'],15:['工具','操作','优点','局限'],17:['冲击','相对回报','本币需求','本币币值']};
function paragraphHtml(chapter, line) {
  if (!line.startsWith('|')) return '<p>' + readingHtml(line) + '</p>';
  const cells = line.split('|').slice(1,-1);
  if (cells.length !== columns[chapter]?.length) throw Error('回稿表格列数不符，第 '+chapter+' 章');
  return '<dl class="reading-row">' + cells.map((v,i)=>'<div><dt>'+columns[chapter][i]+'</dt><dd>'+readingHtml(v.trim())+'</dd></div>').join('') + '</dl>';
}

export async function addReadings(book, records) {
  const outline = await loadOutline();
  const reviewed = JSON.parse(await readFile(new URL('../content/reviewed-readings.json', import.meta.url)));
  for (const chapter of book.chapters) {
    const record = records.find(r => r.chapter === chapter.no);
    const paragraphs = record ? reviewed[chapter.no] : null;
    if (record && !paragraphs) throw Error('缺少已审核正文：第 ' + chapter.no + ' 章');
    chapter.readings = outline.get(chapter.no).map(({title,page,refs}, i) => {
      const html = paragraphs ? refs.map(ref=>{
        const line = paragraphs[ref];
        if (!line) throw Error('回稿段落不存在 '+chapter.no+' D'+ref);
        return paragraphHtml(chapter.no, line);
      }).join('') : '';
      return {id:'s'+(i+1), title, page, pdfPage:page+12, html};
    });
  }
}
