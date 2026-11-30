import {readdir, readFile} from 'node:fs/promises';
import path from 'node:path';
import scenes from '../charts/investment-scenes.js';

const plans = [
  {id:'investment-cash-flows', source:'纸业工作簿 · 题库 1、5、6', summary:'从自有仓库的租金算起，再追踪首年税盾和末年回收。', refs:[[[2,0],[2,1]],[[2,2],[2,0]]]},
  {id:'investment-value', source:'题库 6 第 27 题 · 题库 1 第 34 题', summary:'把五笔收入折回今天，观察项目回本与创造价值的时间。', refs:[[[1,0],[1,1],[1,2],[1,3]],[[2,0],[2,1]]]},
  {id:'investment-choice', source:'题库 5 第 41 题 · 题库 6 第 27 题', summary:'沿净现值曲线找过零点，在规模和预算约束下选项目。', refs:[[[2,0],[2,1],[2,2]],[[3,0],[3,1],[3,2],[3,3]]]},
  {id:'investment-paper', source:'纸业工作簿 · 资本成本与现金流', summary:'用市值权重求贴现率，重建 2007—2013 年的七笔现金流。', refs:[[[1,0],[2,0],[2,1]],[[1,0],[1,2]]]},
  {id:'investment-inflation', source:'纸业工作簿 · 基础表与通胀表', summary:'逐项拆开两张表的估值差，再用实际购买力复算。', refs:[[[1,0],[1,1],[1,2]],[[2,0],[2,1]]]},
  {id:'investment-risk', source:'纸业工作簿 · 题库 1、5、6', summary:'找出节约额可以少多少，再比较三种经营情境的可能结果。', refs:[[[1,0],[1,1]],[[2,0],[2,1],[2,2]]]},
];
const byChart = new Map(scenes.map(scene => [scene.id, scene]));
const chartId = scene => 'investment-' + scene.id.replace('/', '-');
const stripRule = text => text.replace(/^---\s*$/gm,'').trim();

function entries(section, heading) {
  const matches = [...section.matchAll(heading)];
  return matches.map((match,i) => ({
    title: match[1], body: stripRule(section.slice(match.index + match[0].length, matches[i+1]?.index))
  }));
}

export async function investmentUnits(root) {
  const dir = path.join(root,'content','investment-manuscripts');
  const files = (await readdir(dir)).filter(f => f.endsWith('.md')).sort();
  if (files.length !== plans.length) throw Error('投资讲稿数量与目录不符');
  const units = [];
  const used = new Set();
  for (const [index, filename] of files.entries()) {
    const plan = plans[index];
    const md = await readFile(path.join(dir,filename),'utf8');
    if (!md.includes('`'+plan.id+'`')) throw Error('投资单元标识不符 '+filename);
    const title = /^# .+?｜(.+)$/m.exec(md)[1];
    const sections = Object.fromEntries(entries(md,/^## (.+)$/gm).map(s => [s.title,s.body]));
    const lessons = entries(sections['理解课'],/^### (.+)$/gm);
    const figures = lessons.map(s => {
      const key = /`#([^\x60]+)`/.exec(s.title)?.[1];
      const scene = byChart.get(key);
      if (!scene || used.has(key)) throw Error('投资稿图表与模型不符 '+key);
      used.add(key);
      return scene;
    });
    function readingLinks(text,from) {
      return text.replace(/`#([a-z-]+\/[a-z-]+)`/g,(_,key)=>{
        const step = figures.findIndex(scene => scene.id === key);
        if (step < 0) throw Error('投资稿回看图表未注册 '+key);
        const scene = figures[step];
        const params = new URLSearchParams({step:step+1,chart:chartId(scene),tab:'p0'});
        if (from) params.set('from',from);
        return '['+scene.title.replace(/[？?]$/,'')+'](#/lesson/'+plan.id+'?'+params+')';
      }).replace(/\n(?=（[1234]）)/g,'\n\n');
    }
    const steps = lessons.map((s,i)=>{
      const scene = figures[i];
      return {title:s.title.replace(/^\d+\.\s*/,'').replace(/（`#.+$/,'') + (s.title.includes('选做')?'（选做）':''),
        chart:chartId(scene),question:scene.question,body:readingLinks(s.body),
        tab:'p0',variants:scene.presets.map((_,j)=>'p'+j),practiceNumber:plan.refs.findIndex(refs=>refs.some(([step])=>step===i+1))+1 || 1};
    });
    const review = entries(sections['同节复习'],/^\d+\. \*\*(.+?)\*\*[：:]?[ \t]*/gm).map(s=>({
      title:s.title,body:readingLinks(s.body.replace(/^ {3}/gm,''))
    }));
    const practice = entries(sections['独立练习'],/^### 练习 \d+｜(.+)$/gm).map((s,q)=>{
      const folds = [...s.body.matchAll(/<details>\s*<summary>(.*?)<\/summary>([\s\S]*?)<\/details>/g)];
      if (folds.length !== 2 || folds[0][1]!=='提示' || folds[1][1]!=='完整答案') throw Error('投资习题缺少答案或提示 '+s.title);
      const question = s.body.slice(0,folds[0].index).trim();
      const source = /^\*\*题目\*\*（来源：(.+)）：/m.exec(question);
      if (!source) throw Error('投资习题缺少来源 '+s.title);
      const refs = plan.refs[q].map(([step,preset])=>({step,tab:'p'+preset,label:figures[step-1].presets[preset].label}));
      return {title:s.title.replace(/（原创条件辨析）|（基于原案例的原创扩展）|（基于原表 2008 年的条件迁移）/g,''),
        source:source[1].replace(/[`$]/g,'').replaceAll('\\%','%'),question:readingLinks(question.slice(source[0].length).trim()),
        hint:readingLinks(folds[0][2].trim()),answer:readingLinks(folds[1][2].trim(),plan.id+'.'+(q+1)),refs};
    });
    if (review.length !== 3 || practice.length !== 2 || !sections['来源与待核事项']) throw Error('投资单元结构有误 '+plan.id);
    units.push({id:plan.id,title,steps,review,practice,conditions:sections['来源与待核事项'],
      catalog:{chapter:'下半学期 · 企业投资决策',section:'第'+'一二三四五六'[index]+'节',source:plan.source,summary:plan.summary}});
  }
  if (used.size !== byChart.size) throw Error('尚有投资图表未接入');
  return units;
}
