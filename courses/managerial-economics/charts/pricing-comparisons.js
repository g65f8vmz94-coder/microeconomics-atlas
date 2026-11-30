(() => {
  'use strict';
  const fmt = n => Number(n.toFixed(2)).toString();
  function controls(host, attribute, choose) {
    host.querySelectorAll('[' + attribute + ']').forEach(b =>
      b.addEventListener('click', () => choose(Number(b.getAttribute(attribute)))));
  }
  function row(name, value) { return '<tr><th scope="row">'+name+'</th><td>'+value+'</td></tr>'; }
  function outcome(price) {
    const first = Math.max(0,32 - .4 * price), second = Math.max(0,18 - .1 * price);
    const q = first + second, revenue = price*q, cost = 100+60*q;
    return {first,second,q,revenue,cost,profit:revenue-cost};
  }

  function marketExit(host) {
    const sx = p=>40+(p-60)*255/120, sy = v=>149-(v+100)*120/400;
    const points=Array.from({length:121},(_,i)=>
      sx(i+60).toFixed(2)+','+sy(outcome(i+60).profit).toFixed(2)).join(' ');
    const xTicks=[60,80,100,120,140,160,180].map(x=>'<text x="'+sx(x)+'" y="168">'+x+'</text>').join('');
    const yTicks=[-100,0,100,200,300].map(y=>'<line class="pc-grid" x1="40" y1="'+sy(y)+'" x2="295" y2="'+sy(y)+'"/><text x="33" y="'+(sy(y)+4)+'" text-anchor="end">'+y+'</text>').join('');
    host.innerHTML = `<div class="pc">
      <label class="pc-label">统一价格 P <output data-price></output>
        <input data-p aria-label="统一价格 P" type="range" min="60" max="180" step="1" value="80"></label>
      <div class="pc-presets" role="group" aria-label="选取检验价格">
        <button data-preset="60">成本价 60</button><button data-preset="80">退出点 80</button><button data-preset="120">检验 120</button><button data-preset="180">检验 180</button></div>
      <svg class="pc-curve" viewBox="0 0 320 194" role="img" aria-label="统一售价与利润的关系，横轴为价格，纵轴为利润，市场一在价格八十时退出">
        <text x="12" y="16" text-anchor="start">利润</text>${yTicks}${xTicks}
        <line class="pc-axis" x1="40" y1="149" x2="295" y2="149"/><line class="pc-axis" x1="40" y1="26" x2="40" y2="149"/>
        <line class="pc-break" x1="${sx(80)}" y1="26" x2="${sx(80)}" y2="149"/>
        <polyline class="pc-line" points="${points}"/><circle r="5" data-marker class="pc-dot"/><text x="293" y="188" text-anchor="end">统一价格 P</text>
      </svg>
      <div class="pc-quantities"><span>市场一销量 <strong data-q1></strong></span><span>市场二销量 <strong data-q2></strong></span></div>
      <p class="result" aria-live="polite" aria-atomic="true"><strong data-result></strong><br><span data-equation></span></p>
      <details class="pc-fold"><summary>核对两段需求、端点和分市场定价</summary>
      <p>题库 7「垄断市场」第 2 题。两组各自的购买量最低为零，统一价格下把这个价格对应的两组销量相加。</p>
      <ul><li>0 ≤ P ≤ 80 时，总销量 Q = 50 − 0.5P，利润 π = (P − 60)(50 − 0.5P) − 100。这一段在 P = 80 取最大值 100。</li>
      <li>80 ≤ P ≤ 180 时，仅第二组还可能购买。Q = 18 − 0.1P，π = (P − 60)(18 − 0.1P) − 100。这一段在 P = 120 取最大值 260。</li>
      <li>P ≥ 180 时销量为零，利润为 −100。0 ≤ P &lt; 60 时售价低于单位变动成本。图上展示的是需要比较的 60 至 180 区间。</li></ul>
      <table class="pc-table"><caption>同一总成本下比较候选方案</caption><thead><tr><th>方案</th><th>总销量</th><th>利润</th></tr></thead><tbody>
      <tr><th scope="row">统一价 80</th><td>10</td><td>100</td></tr><tr><th scope="row">统一价 120</th><td>6</td><td>260</td></tr><tr><th scope="row">分别定价 70、120</th><td>4 + 6</td><td>300</td></tr></tbody></table>
      <p>分市场时，分别解 80 − 5Q₁ = 60、180 − 20Q₂ = 60，得 Q₁ = 4、Q₂ = 6。总收入 1000，总成本 700。题库将第一段的 80 列作统一最优价；比较全域后，分价相对统一最优多得 40。</p></details></div>`;
    const input=host.querySelector('[data-p]'),marker=host.querySelector('[data-marker]');
    function show(p) {
      input.value=p; const v=outcome(p);
      host.querySelector('[data-price]').textContent=fmt(p);
      host.querySelector('[data-q1]').textContent=fmt(v.first);
      host.querySelector('[data-q2]').textContent=fmt(v.second);
      host.querySelector('[data-result]').textContent='总销量 '+fmt(v.q)+' · 利润 '+fmt(v.profit);
      host.querySelector('[data-equation]').textContent='收入 '+fmt(v.revenue)+' − 成本 '+fmt(v.cost)+' = '+fmt(v.profit)+'。'+(v.first>0?'两组均有购买。':v.second>0?'市场一销量为零，市场二仍有购买。':'两组销量均为零，仍有固定成本 100。');
      input.setAttribute('aria-valuetext','价格 '+p+'，利润 '+fmt(v.profit));
      marker.setAttribute('cx',sx(p));marker.setAttribute('cy',sy(v.profit));
    }
    input.addEventListener('input',()=>show(Number(input.value)));controls(host,'data-preset',show);show(80);
  }

  const plans = [
    {name:'动感地带音乐卡',page:20,cut:960,off:13,busy:23,range:'本地主叫本地',rent:null},
    {name:'神州行畅听卡',page:21,cut:660,off:29,busy:49,range:'本地主叫国内',rent:10},
  ];
  function clockTime(minute) {
    const h=Math.floor(minute/60),m=minute%60;
    return String(h).padStart(2,'0')+':'+String(m).padStart(2,'0');
  }
  function money(cents) {return (cents/100).toFixed(2);}
  function tariff(host) {
    host.innerHTML=`<div class="pc">
      <label class="pc-label">查哪张历史资费表<select data-plan>
      <option value="0">动感地带音乐卡 · 第 20 页</option><option value="1">神州行畅听卡 · 第 21 页</option></select></label>
      <p data-plan-note></p>
      <div class="pc-clock" aria-hidden="true"><div class="pc-band"><b data-off-band></b><b data-busy-band></b><i data-call-band></i></div>
      <div class="pc-axis-labels"><span>00:00</span><span data-switch></span><span>24:00</span></div></div>
      <p class="mini-note">浅色为闲时，深色为忙时。竖线标出通话开始时刻。</p>
      <label class="pc-label">拨号时间 <output data-time></output><input data-start aria-label="拨号时间" type="range" min="0" max="1430" step="1" value="955"></label>
      <div class="pc-presets" aria-label="通话开始时段" role="group"><button data-time-preset="0">全在闲时</button><button data-time-preset="1">跨分界</button><button data-time-preset="2">全在忙时</button></div>
      <p class="result" aria-live="polite"><strong data-charge></strong><br><span data-charge-steps></span></p>
      <details class="pc-fold"><summary>查看档位、月租与计算条件</summary><table class="pc-table"><caption data-rate-caption></caption><thead><tr><th>项目</th><th>原表计价</th></tr></thead><tbody data-rates></tbody></table>
      <p data-rent></p><p>此处固定同一人拨打 10 分钟本地号码。本页的跨时段演算假设按通话中每一个整分钟所在时段计价。课件未交代运营商真实跨档结算规则。</p>
      <p>资费表能证明分时收费。要用容量约束解释价格差，还需峰谷需求和增供一单位服务的成本等证据。</p></details></div>`;
    const select=host.querySelector('[data-plan]'),slider=host.querySelector('[data-start]');
    function show() {
      const plan=plans[Number(select.value)], start=Number(slider.value);
      const off=Math.min(10,Math.max(0,plan.cut-start)),busy=10-off;
      const fee=off*plan.off+busy*plan.busy;
      host.querySelector('[data-plan-note]').textContent='课件第 '+plan.page+' 页 · '+plan.range+' · 通话 10 分钟（原创用量）';
      host.querySelector('[data-switch]').textContent=clockTime(plan.cut)+' 分界';
      host.querySelector('[data-switch]').style.left=100*plan.cut/1440+'%';
      host.querySelector('[data-off-band]').style.width=100*plan.cut/1440+'%';
      host.querySelector('[data-call-band]').style.left=100*start/1440+'%';
      host.querySelector('[data-time]').textContent=clockTime(start)+'—'+clockTime(start+10);
      slider.setAttribute('aria-valuetext',clockTime(start)+' 拨号');
      host.querySelector('[data-charge]').textContent='本次通话费 '+money(fee)+' 元';
      host.querySelector('[data-charge-steps]').textContent='闲时 '+off+' 分钟 × '+money(plan.off)+' 元 + 忙时 '+busy+' 分钟 × '+money(plan.busy)+' 元。';
      host.querySelector('[data-rate-caption]').textContent=plan.name+' · '+plan.range;
      host.querySelector('[data-rates]').innerHTML=row('00:00—'+clockTime(plan.cut),money(plan.off)+' 元/分钟')+row(clockTime(plan.cut)+'—24:00',money(plan.busy)+' 元/分钟')+row('月租',plan.rent===null?'本页未列':plan.rent+' 元/月');
      host.querySelector('[data-rent]').textContent=plan.rent===null?'第 20 页未列月租，不能从这页推出完整月账单。':'第 21 页另列月租 10 元。假设当月仅有本次通话和这笔月租，两项合计 '+money(100*plan.rent+fee)+' 元。';
    }
    slider.addEventListener('input',show);select.addEventListener('change',show);
    controls(host,'data-time-preset',idx=>{slider.value=plans[Number(select.value)].cut+[-10,-5,0][idx];show();});
    show();
  }

  const games = [
    {name:'课件价格战', firms:['Staples','Office Max'], rows:['上行','下行'],cols:['左列','右列'],
      pay:[[[80,70],[100,40]],[[50,100],[90,80]]],
      note:'课件第 42 页原图每格先列 Office Max、再列 Staples。这里统一写为（行企业 Staples，列企业 Office Max）。原图没有标明高价或低价，也没有给收益单位。'},
    {name:'题库广告题',firms:['寡头一','寡头二'],rows:['低广告','高广告'],cols:['低广告','高广告'],
      pay:[[[600,600],[-400,900]],[[900,-400],[200,200]]],
      note:'题库 7「纳什均衡」第 1 题。每格先写寡头一的利润，再写寡头二的利润。此图检验题目的单期、同时行动情形。'},
  ];
  function best(game,r,c,k) {
    const other=k===0 ? game.pay[1-r][c][0] : game.pay[r][1-c][1];
    return game.pay[r][c][k]>=other;
  }
  function gameChart(host) {
    host.innerHTML=`<div class="pc">
    <div class="pc-picks"><label class="pc-label">收益来源<select data-game><option value="0">课件 · 两家办公用品商店</option><option value="1">题库 7 · 广告竞争</option></select></label>
    <label class="pc-label">看谁的最佳反应<select data-player><option value="0">行企业</option><option value="1">列企业</option><option value="2">双方交点</option></select></label></div>
    <label class="pc-label" data-rival-wrap>固定对手的行动<select data-rival></select></label>
    <p class="mini-note" data-orientation></p>
    <table class="pc-matrix"><caption data-caption></caption><thead></thead><tbody></tbody></table>
    <p class="mini-note">下划线标出所选企业的最佳反应；加框的格子同时满足双方的最佳反应。</p>
    <p class="result" data-response aria-live="polite"></p>
    <details class="pc-fold"><summary>查看四次比较与完整判断</summary><div data-proof></div></details>
    <details class="pc-fold"><summary>核对第 43—45 页三种调价机制</summary>
    <dl class="pc-terms"><div><dt>第 43 页 · 价格匹配</dt><dd>参照竞争者给顾客的报价。先问是否有人拿到对手的更低价，以及本店作了什么承诺。</dd></div>
    <div><dt>第 44 页 · 最惠消费者条款</dt><dd>参照本企业给其他顾客的优惠条件。适用时间、是否补差和覆盖对象取决于承诺本身。</dd></div>
    <div><dt>第 45 页 · 价格领导</dt><dd>观察谁先调整价格，其他企业是否跟随。课件只点出长虹与宝钢，没有给出年份、幅度或协议。</dd></div></dl></details></div>`;
    const dataset=host.querySelector('[data-game]'),player=host.querySelector('[data-player]'),rival=host.querySelector('[data-rival]');
    function populate() {
      const g=games[Number(dataset.value)], k=Number(player.value);
      host.querySelector('[data-rival-wrap]').hidden=k===2;
      const prev=rival.value;
      rival.replaceChildren(...(k===1?g.rows:g.cols).map((v,i)=>new Option(v,String(i))));
      rival.value=prev || '0';
      render();
    }
    function render() {
      const g=games[Number(dataset.value)], k=Number(player.value), opp=Number(rival.value);
      host.querySelector('[data-orientation]').textContent=g.note;
      host.querySelector('[data-caption]').textContent='收益顺序（'+g.firms.join('，')+'）';
      host.querySelector('thead').innerHTML='<tr><th scope="col">行 / 列</th>'+g.cols.map(v=>'<th scope="col">'+v+'</th>').join('')+'</tr>';
      let eq;
      const rows=g.rows.map((label,r)=>{
        const cells=g.cols.map((_,c)=>{
          const values=g.pay[r][c],both=best(g,r,c,0)&&best(g,r,c,1);
          if(both)eq=[r,c];
          const pair=values.map((n,j)=>{
            const mark=best(g,r,c,j) && (k===2 || (k===j && (j===0 ? c : r)===opp));
            return '<span'+(mark?' class="pc-best"':'')+'>'+n+'</span>';
          });
          return '<td'+(k===2&&both?' class="pc-ne"':'')+'>('+pair.join(', ')+')</td>';
        }).join('');
        return '<tr><th scope="row">'+label+'</th>'+cells+'</tr>';
      });
      host.querySelector('tbody').innerHTML=rows.join('');
      const checks=[0,1].map(j=>[0,1].map(i=>{
        const labels=j===0?g.rows:g.cols,other=j===0?g.cols:g.rows;
        const v=labels.map((_,a)=>j===0?g.pay[a][i][0]:g.pay[i][a][1]);
        const win=v[0]>v[1]?0:1;
        return '固定'+g.firms[1-j]+'的'+other[i]+'，'+g.firms[j]+'比较 '+v[0]+' 与 '+v[1]+'，选择'+labels[win]+'。';
      }));
      const [er,ec]=eq;
      const eqText='双方最佳反应相交于'+g.rows[er]+'、'+g.cols[ec]+'，收益为 ('+g.pay[er][ec].join(', ')+')。';
      host.querySelector('[data-response]').textContent=k===2?eqText:checks[k][opp];
      const comparison=Number(dataset.value)===0
        ?'右下格 (90, 80) 让双方都比左上格获益更多，但其中任何一方保持对手行动不变，都能单独改选以增加自己的收益。'
        :'低广告、低广告给双方各 600，但单方增加广告可得 900。若另按无限重复、偏离可观察、此后永久回到高广告的设定，比较始终合作的现值与一次偏离的现值：贴现因子至少为 3/7 时，偏离没有严格收益，等号时无差异。';
      host.querySelector('[data-proof]').innerHTML='<ul>'+checks.flat().map(v=>'<li>'+v+'</li>').join('')+'</ul><p>'+eqText+comparison+'</p>';
    }
    dataset.addEventListener('change',populate);player.addEventListener('change',populate);rival.addEventListener('change',render);populate();
  }
  window.studyCharts.push(
    {id:'market-exit',section:'3.1',title:'统一价与市场退出',question:'统一价超过 80 后，谁还买？原题的最优价要不要改？',pages:'13—16',origin:'题库 7 · 垄断市场第 2 题',
      source:'需求、成本和参考答案来自题库 7「垄断市场」第 2 题。课件第 13—16 页提供统一价与分市场定价的方法，图中数字取自题库。',
      conditions:['两个市场完全分割，需求 Q₁ = 32 − 0.4P₁、Q₂ = 18 − 0.1P₂；实际销量最低为零。','总成本 TC = 100 + 60Q，Q 为两组总销量。固定成本当期发生，价格非负。原题未列货币及销量单位。','统一定价时两组面对同一 P，差别定价时分别决定价格。本图价格轴取 60 至 180，低于 60 的销售及两组都退出的情形在验算中说明。'],mount:marketExit},
    {id:'peak-tariff',section:'3.1',title:'峰谷通话的分段账单',question:'同一次十分钟通话跨过忙时分界，要分别按哪档收费？',pages:'19—21',origin:'历史资费表 · 原创通话时刻',
      source:'第 20、21 页两张历史资费原表的本地拨出栏，两卡各用自己的时段、费率和月租资料。10 分钟与逐分钟跨档结算为网页演算条件。',
      conditions:['同一位用户在本地拨打本地号码，持续 10 个整分钟。音乐卡查“主叫本地”，畅听卡查包含本地号码的“主叫国内”。','闲时从当天 00:00 起，音乐卡至 16:00、畅听卡至 11:00；从分界时刻起按忙时价演算。','固定用量、地点与通话方向，按起始至结束之间的整分钟数累加。未计入其他套餐、优惠、通话、漫游或跨日。'],mount:tariff},
    {id:'price-game',section:'3.3',title:'价格战的最佳反应',question:'对手的选择固定时，本企业能靠单独换策略增加收益吗？',pages:'40—45',origin:'课件矩阵 · 题库广告迁移',
      source:'办公用品矩阵逐格对照课件第 42 页。广告矩阵单独取自题库 7「纳什均衡」第 1 题。两份材料的策略名称和收益顺序分别标明。',conditions:['两家企业同时选策略，各自追求本企业的收益。寻找最佳反应时只改本方的行动。','办公用品案例用原图的上／下行、左／右列表示行动。网页括号内统一先行企业、后列企业。','广告题来自另一份练习，原题明标低、高广告开支。重复博弈另有持续合作和偏离后反应的假设。'],mount:gameChart}
  );
})();
