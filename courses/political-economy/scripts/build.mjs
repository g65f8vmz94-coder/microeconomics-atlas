import { copyFile, mkdir } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const dist = new URL('dist/', root);
await mkdir(dist, { recursive: true });
for (const name of ['index.html', 'app.js', 'content.js', 'styles.css', 'mobile-fixes.css']) {
  await copyFile(new URL(name, root), new URL(name, dist));
}
