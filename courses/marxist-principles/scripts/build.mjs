import { cp, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { exportReviewed } from './export-reviewed.mjs';
import { auditCourseContent } from './audit-course-content.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const contentReport = await auditCourseContent();
if (!contentReport.ok) throw new Error('全书课程内容合同未通过，请查看自动审计报告');
await exportReviewed();
await mkdir(dist, { recursive: true });
for (const item of ['index.html', 'favicon.svg', 'styles.css', 'app.js', 'content']) {
  await cp(resolve(root, item), resolve(dist, item), { recursive: true });
}
console.log(`built ${dist}`);
