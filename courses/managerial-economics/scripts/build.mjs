import {readFile, writeFile, mkdir, cp, copyFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {createHash} from 'node:crypto';
import katex from 'katex';
import {investmentUnits} from './investment-units.mjs';
import {Marked} from 'marked';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = path.join(root, 'dist');
const sources = {
  'finance-time-value': ['finance-time-compound', 'finance-time-discount', 'finance-time-annuity', 'finance-time-rates'],
  'finance-debt': ['finance-debt-price', 'finance-debt-yield'],
  'finance-equity-value': ['finance-equity-growth', 'finance-equity-stages'],
  'finance-capital-cost': ['finance-cost-equity', 'finance-cost-wacc', 'finance-cost-marginal'],
  'finance-leverage': ['finance-leverage-replicate', 'finance-leverage-mm', 'finance-leverage-buyback'],
  'finance-structure': ['finance-structure-tradeoff', 'finance-structure-order'],
  'game-foundations': ['game-rules','game-matrix'],
  'game-best-responses': ['game-matrix','game-matrix','game-matrix','game-repeat','game-matrix','game-cournot'],
  'game-risk-mixing': ['game-matrix','game-matrix','game-mix'],
  'game-commitment': ['game-matrix','game-timing','game-matrix','game-timing'],
  'game-applications': ['game-beach','game-matrix','game-matrix','game-transfer'],
  'pricing-decisions': ['single-price','airline-segments','market-exit','peak-tariff','markup-bases'],
  'pricing-products': ['channel-bundles','pack-sizes','joint-output'],
  'pricing-interdependence': ['price-game'],
  'competition-characteristics': ['class-tabs', 'class-tabs', 'case-tabs'],
  'competition-forces': ['force-tabs', 'market-tabs'],
  'competition-methods': ['method-tabs', 'method-tabs'],
  'competition-cases': ['case-tabs', 'case-tabs'],
  'production-goals': ['wheat-output', 'isoquant', 'profit-input', 'business-goals'],
  'agency-governance': ['agency-models', 'agency-conflicts', 'governance-map'],
  'enterprise-location': ['historical-wages', 'freight-location', 'location-evidence'],
};

const escapeText = text => text.replace(/[&<>"]/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;'}[c]));
const markdown = new Marked({gfm: true, renderer: {
  html({text}) { return escapeText(text); },
  image({text}) { return escapeText(text); },
  link({href,tokens}) {
    const label = this.parser.parseInline(tokens);
    return /^(https:\/\/|#\/)/i.test(href) ? '<a href="' + escapeText(href) + '">' + label + '</a>' : label;
  },
}});

function render(text, context, inline = false) {
  if (typeof text !== 'string' || !text.trim()) throw Error('内容为空：' + context);
  const equations = [];
  // Protect literal Excel references such as $B$3 inside Markdown code spans.
  const codeSpans = [];
  const prose = text.replace(/`([^`\n]+)`/g, code => 'MECODE' + (codeSpans.push(code) - 1) + 'END');
  const protectedText = prose.replace(/\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g, (_, block, span) => {
    try {
      const html = katex.renderToString((block ?? span).trim(), {
        displayMode: block !== undefined, output: 'mathml', throwOnError: true, trust: false,
        strict: (code) => code === 'unicodeTextInMathMode' ? 'ignore' : 'warn',
      });
      return 'MEQUATION' + (equations.push(html) - 1) + 'END';
    } catch (e) { throw Error(context + '：' + e.message); }
  });
  if (protectedText.includes('$')) throw Error('公式分隔符不完整：' + context);
  const withCode = protectedText.replace(/MECODE(\d+)END/g, (_, i) => codeSpans[i]);
  const html = inline ? markdown.parseInline(withCode) : markdown.parse(withCode);
  return html.replace(/MEQUATION(\d+)END/g, (_, i) => equations[i]);
}

const result = [];
const investments = await investmentUnits(root);
const units = Object.fromEntries(investments.map(u => [u.id,u]));
for (const u of investments) {
  sources[u.id] = u.steps.map(step => step.chart);
  // Keep the same editable Markdown fields as other units for the shared course reader.
  await writeFile(path.join(root,'content',u.id+'.json'), JSON.stringify(u,null,2)+'\n');
}
for (const [id, charts] of Object.entries(sources)) {
  const data = units[id] ?? JSON.parse(await readFile(path.join(root, 'content', id + '.json'), 'utf8'));
  if (data.id !== id || !data.title || data.steps.length !== charts.length ||
      !data.practice.length || !data.review.length) throw Error('单元结构有误：' + id);
  const field = (text, part, inline) => render(text, id + ' / ' + part, inline);
  result.push({
    id, catalog: data.catalog, title: data.title, conditions: field(data.conditions, '完整条件'),
    steps: data.steps.map(({title,question,body,chart,tab,variants,practiceNumber}, i) => {
      if (chart !== charts[i]) throw Error('错误的步骤图表：' + chart);
      if (tab && (!Number.isInteger(practiceNumber) || !data.practice[practiceNumber-1])) throw Error('练习入口有误：' + title);
      if (variants && (!variants.includes(tab) || new Set(variants).size !== variants.length)) throw Error('图表初始案例有误：' + title);
      return {title, chart, tab, variants, practiceNumber, question: field(question, chart, true), body: field(body, chart)};
    }),
    review: data.review.map(({title,body}) => ({title,body:field(body,title)})),
    practice: data.practice.map(({title,source,question,hint,answer,refs}) => ({
      title,source,refs,question:field(question,title),hint:field(hint,title),answer:field(answer,title),
    })),
  });
}
for (const unit of result) {
  for (const item of unit.practice) {
    for (const ref of item.refs ?? []) {
      const step = result.find(u => u.id === (ref.unit ?? unit.id))?.steps[ref.step-1];
      if (!ref.label || !ref.tab || !step || (step.variants && !step.variants.includes(ref.tab))) throw Error('习题回看入口有误：' + item.title);
    }
  }
}

const materials = JSON.parse(await readFile(path.join(root,'content/materials.json'),'utf8'));
for (const item of materials) {
  const bytes = await readFile(path.join(root,item.file));
  if (bytes.length !== item.bytes || createHash('sha256').update(bytes).digest('hex') !== item.sha256)
    throw Error('资料与核对的原件不一致 '+item.original);
}
const bundle = '// Generated from the reviewed manuscripts by scripts/build.mjs.\nwindow.studyCharts = [];\nconst readingUnits = ' + JSON.stringify(result, null, 2) + ';\nconst courseMaterials = '+JSON.stringify(materials)+';\n';
await writeFile(path.join(root, 'unit-pages.js'), bundle);
await mkdir(dist, {recursive: true});
for (const file of ['index.html','styles.css','reading.css','enterprise-content.js','unit-pages.js','reading.js','materials.js','app.js']) {
  await copyFile(path.join(root, file), path.join(dist, file));
}
await cp(path.join(root,'charts'), path.join(dist,'charts'), {recursive: true});
await cp(path.join(root,'assets/materials'), path.join(dist,'assets/materials'), {recursive: true});
console.log('已排版 ' + result.length + ' 份讲稿和 ' + new Set(Object.values(sources).flat()).size + ' 张交互图。');
