'use strict';

const {esc,rich,math}=require('./rich-text.cjs');
const names={
 'f-exact-one':'恰有一个事件发生','f-at-least-one':'至少一个事件发生','f-demorgan-1':'并集的补集','f-demorgan-2':'交集的补集',
 'f-normalize':'归一性','f-complement':'补事件概率','f-addition-2':'两事件加法公式','f-only-one-news':'恰好订阅一种报纸',
 'f-classical':'古典概型','f-fair-lot':'抽签的机会','f-geometric':'几何概型','f-meeting-area':'相遇区域的面积比',
 'f-multiplication':'乘法公式','f-total-prob':'全概率公式','f-bayes':'贝叶斯公式','f-indep-def':'两事件独立',
 'f-case1':'第一组骰子事件','f-case2':'第二组骰子事件','f-bernoulli':'独立重复试验的计数',
 'f-pmf-table':'离散分布律','f-cdf-piecewise':'分段分布函数','f-jump-property':'跳跃与点概率','f-density-integral':'密度在区间上的积分',
 'f-expectation-sum':'离散期望','f-function-exp':'函数的期望','f-variance-formula':'方差的计算','f-chebyshev':'切比雪夫不等式'
};
function heading(title) {
  const match=/^(.*?)（((?:教材|课件|郭昕|定理\s*\d|定义\s*\d|例\s*\d|补充来源)[\s\S]*)）$/.exec(title);
  return match ? {title:match[1],source:match[2]} : {title,source:''};
}
function formulaReference(u){
  const records=u.formulas.map(f=>{
    const conditions=f.conditionRefs.map(id=>u.conditions.find(c=>c.id===id));
    return '<article class="formula-ref-card" id="formula-'+esc(f.id)+'"><h3>'+rich(f.label||names[f.id]||'公式')+'</h3>'+math(f.tex,true)+
      (conditions.length?'<details><summary>适用条件</summary><ul>'+conditions.map(c=>'<li><strong>'+esc(c.label)+'</strong> '+rich(c.text)+'</li>').join('')+'</ul></details>':'')+'</article>';
  });
  return records.length?'<section id="formula-reference"><h2>本节公式与条件</h2>'+records.join('')+'</section>':'';
}
module.exports={heading,formulaReference,names};
