import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';

const root = new URL('../', import.meta.url);
const sampleId = 'contradiction-universality-particularity';
const sampleFile = '首节样板-返回稿.md';
const plain = text => text.replaceAll('**','').replaceAll('`','').trim();

export async function exportReviewed() {
  const names = ['course', 'lesson', 'section-lessons', 'antigravity-manuscripts', 'sources', 'reading', 'sample-reading'];
  const code = await Promise.all(names.map(name => readFile(new URL('content/' + name + '.js', root), 'utf8')));
  const scope = { window: {} };
  for (const source of code) runInNewContext(source, scope);
  const { mayuanCourse: course, mayuanLessons: lessons, mayuanSources: sources, mayuanReadings: readings } = scope.window;
  const sampleAnswer = scope.window.mayuanSampleReading.answer;
  assert.equal(sampleAnswer.length, 3);

  const entries = [];
  for (const unit of course.units) for (const id of unit.lessons) {
    const lesson = lessons[id], reading = readings[id], sampleLesson = id === sampleId;
    assert.ok(lesson.reviewStatus?.includes('已审核'));
    const exam = sources.exams[id], bookQuestion = sources.bookQuestions[id];
    const source = exam ? {
      kind: '中山大学整理真题', yearOrTerm: exam[0], paperVariant: null, questionType: exam[1], scoreNote: exam[2],
      references: [['papers', exam[3]], ['answers', exam[4]]].filter(([,page]) => page).map(([key, page]) => ({
        file: sources.pdfs[key].file, materialId: 'marxist-principles-' + sources.pdfs[key].sha.slice(0,12), pdfPage: page
      }))
    } : bookQuestion ? {
      kind: '教材思考题', title: bookQuestion[1], printedPage: bookQuestion[0], pdfPage: sources.physicalPage(bookQuestion[0]), file: sources.pdfs.book.file
    } : { kind: '讲稿自编练习', scope: lesson.bookPages };
    const answer = sampleLesson ? sampleAnswer : lesson.manuscript.answer.split('\n').filter(line => line.trim()).map(line => {
      const parts = /^\d+\. \*\*(.+?)\*\*\s*[：:]?\s*(.+)$/.exec(line);
      assert.ok(parts, id + ' 有未解析答案段');
      return { heading: plain(parts[1]), body: plain(parts[2]) };
    });
    entries.push({
      id, chapter: unit.number, chapterTitle: unit.title, lessonTitle: lesson.title,
      question: plain(sampleLesson ? lesson.question : reading.question), source, answer,
      textbookPages: lesson.bookPages, manuscriptFile: sampleLesson ? sampleFile : lesson.manuscript.sourceFile,
      practiceRoute: '#/practice/' + id + (sampleLesson ? '' : '?q=case')
    });
  }
  assert.equal(entries.length,32);
  const collection = { schemaVersion: 1, courseId: 'marxist-principles', title: '马克思主义基本原理 · 已审讲稿配题与参考答案', isbn: course.textbook.isbn, entries };
  await mkdir(new URL('docs/generated/', root), { recursive: true });
  await writeFile(new URL('docs/generated/已审核题解.json', root), JSON.stringify(collection,null,2) + '\n');
}
