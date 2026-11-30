(function () {
  "use strict";
  function mountGame(root, initial, remember, step) {
    const byId = id => root.querySelector("#"+id);
    let active;
    root.classList.add("game-chart");
    root.innerHTML = '<div data-game-picker></div><p class="game-source"></p><h4 class="game-caption"></h4><p class="game-lead"></p><div class="game-figure"></div><aside class="game-note" hidden></aside><details class="game-check"><summary>核对图中判断</summary><p></p></details>';
    const figure = root.querySelector(".game-figure");
    root.querySelector(".game-lead").tabIndex = -1;
    const mark = value => { active=value; root.dataset.tab=value; remember(value); root.dispatchEvent(new Event("gamecasechange",{bubbles:true})); };
    function frame(source, title, lead, task, answer, note="") {
      root.querySelector(".game-source").textContent=source;
      root.querySelector(".game-caption").textContent=title;
      root.querySelector(".game-lead").textContent=lead;
      const aside=root.querySelector(".game-note"); aside.hidden=!note; aside.textContent=note;
      const check=root.querySelector(".game-check"); check.open=false;
      check.querySelector("summary").textContent=task===lead?"核对图中判断":task;
      check.querySelector("p").textContent=answer;
    }
    const num = value => Number(value.toFixed(2)).toLocaleString("zh-CN", {maximumFractionDigits:2}).replace(/^-/, "−");
    const pair = values => `（${values.map(num).join("，")}）`;
    const percent = fraction => `${num(fraction * 100)}%`;
    const button = (id, label) => `<button type="button" id="${id}">${label}</button>`;
    function panel(contents) { return `<div class="game-controls">${contents}</div>`; }
    function table(headers, rows, caption = "") {
      return `<table class="data-table">${caption ? '<caption>'+caption+'</caption>' : ''}<thead><tr>${headers.map(h=>'<th scope="col">'+h+'</th>').join("")}</tr></thead><tbody>${rows.map(row=>'<tr><th scope="row">'+row[0]+'</th>'+row.slice(1).map(c=>'<td>'+c+'</td>').join("")+'</tr>').join("")}</tbody></table>`;
    }
    function control(id, label, min, max, value, step = 1) {
      return `<div class="control"><label for="${id}">${label} <b id="${id}-value"></b></label><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${value}"></div>`;
    }
    function readControl(id, display) {
      byId(id+"-value").textContent = display;
      byId(id).setAttribute("aria-valuetext", display);
    }
    function bar(id, label) {
      return `<div class="bar-row"><div class="bar-label"><span>${label}</span><strong id="${id}-text"></strong></div><div class="bar-track" aria-hidden="true"><i id="${id}"></i></div></div>`;
    }
    function updateBar(id, value, limit, label) {
      byId(id).style.width = `${100 * value / limit}%`;
      byId(id+"-text").textContent = label;
    }
    function selectField(id, label, options, current) {
      return `<label class="field">${label}<select id="${id}">${options.map(([key,name])=>`<option value="${key}" ${key===current?"selected":""}>${name}</option>`).join("")}</select></label>`;
    }
    function listen(ids, event, handler) { ids.forEach(id=>byId(id).addEventListener(event, handler)); }

    function rules() {
      frame("课件第 2–12 页 · 题库 4 第 7 章第 1、2、6 题","哪一种博弈？",
        "两家咖啡店各自定价。先决定它们是否知道对手的成本，再决定后一家能否看见前一家的价格。",
        "两店先后提交密封报价，成本都是公开的。该选哪一格？",
        "依本章的分类，成本、偏好和可选策略已知，但后交者看不到先交者的报价，选完全信息、静态。另问双方的承诺能否通过有约束力的协议执行，才能按课件口径区分合作与非合作。",
        "");
      figure.innerHTML = panel(`<div class="controls-grid">${selectField("info","对方的类型、策略集合和收益规则",[["known","双方都知道"],["hidden","一方的成本类型是私有信息"]],"known")}${selectField("order","作决定时能否看到先行动作",[["sealed","同时决定或先后密封提交"],["seen","先后行动，后手可以看见"]],"sealed")}</div><div class="result" id="classification" aria-live="polite"></div>${table(["信息条件","静态","动态"],[["完全信息","纳什均衡","子博弈精炼纳什均衡"],["不完全信息","贝叶斯纳什均衡","精炼贝叶斯均衡"]])}`);
      const outcomes = [
        ["完全信息静态博弈","纳什均衡","各自对对方的行动作最佳反应。"],
        ["完全信息动态博弈","子博弈精炼纳什均衡","先看后手在每个后续情形会怎样选，再回到先手。"],
        ["不完全信息静态博弈","贝叶斯纳什均衡","每种成本类型按对对方类型的信念计算预期收益。"],
        ["不完全信息动态博弈","精炼贝叶斯均衡","看到行动后更新对类型的信念，并在后续决策处检验最优性。课件写作“精炼贝叶斯纳什均衡”。"]
      ];
      function update() {
        const i = (byId("info").value === "hidden" ? 2 : 0) + (byId("order").value === "seen" ? 1 : 0);
        const [kind, eq, why] = outcomes[i];
        byId("classification").innerHTML = `<strong>${kind} · ${eq}</strong><p>${why}</p>`;
        figure.querySelectorAll("tbody td").forEach((cell, index)=>{ cell.style.background = i === index ? "#d6eadb" : ""; });
      }
      listen(["info","order"],"change",update); update();
    }

    function matrix(key) {
      const model = gameMatrices[key];
      const {players,rows,cols,cells} = model;
      frame(model.source, model.title, model.task, model.task, model.answer, model.note);
      const modes = [["read","先读数"],["row","行方反应"],["col","列方反应"],["both","找交点"],["floor","各自保底"]];
      const labels = [model.minimize ? "刑期（年），越短越好" : "收益，越大越好","先行方、后列方"];
      const compare = model.minimize ? Math.min : Math.max;
      const worst = model.minimize ? Math.max : Math.min;
      const rBest = cells.map((v,i)=>v[0]===compare(cells[i%2][0],cells[2+i%2][0]));
      const cBest = cells.map((v,i)=>v[1]===compare(cells[i-i%2][1],cells[i-i%2+1][1]));
      const rowFloor = rows.map((_,i)=>worst(cells[2*i][0],cells[2*i+1][0]));
      const colFloor = cols.map((_,i)=>worst(cells[i][1],cells[i+2][1]));
      const bestRows = rowFloor.map(v=>v===compare(...rowFloor)), bestCols = colFloor.map(v=>v===compare(...colFloor));
      const coord = i => `（${rows[Math.floor(i/2)]}，${cols[i%2]}）`;
      let mode = "read", selected = null;
      const heading = `<tr><th scope="col">行 ＼ 列</th>${cols.map(s=>`<th scope="col">${s}</th>`).join("")}</tr>`;
      const body = rows.map((row,r)=>`<tr><th scope="row">${row}</th>${cols.map((_,c)=>`<td><button type="button" class="cell" data-cell="${2*r+c}"></button></td>`).join("")}</tr>`).join("");
      figure.innerHTML = panel(`<div class="toolbar" role="group" aria-label="比较方式">${modes.map(([id,s])=>`<button type="button" data-mode="${id}">${s}</button>`).join("")}</div><table class="matrix"><caption>行方为${players[0]}，列方为${players[1]}。${labels.join("，")}。</caption><thead>${heading}</thead><tbody>${body}</tbody></table><p class="readout" id="matrix-help" aria-live="polite"></p><p id="cell-detail" class="quiet" aria-live="polite"></p>`);
      function update() {
        figure.querySelectorAll("[data-mode]").forEach(el=>el.setAttribute("aria-pressed",el.dataset.mode===mode));
        figure.querySelectorAll("[data-cell]").forEach(el=>{
          const i = Number(el.dataset.cell), [r,c] = cells[i];
          const rm = rBest[i] && ["row","both"].includes(mode);
          const cm = cBest[i] && ["col","both"].includes(mode);
          const tag = mode==="both" && rm && cm ? "交点" : mode==="floor" && bestRows[Math.floor(i/2)] && bestCols[i%2] ? "保底选择" : "";
          el.setAttribute("aria-pressed",selected===i);
          el.setAttribute("aria-label",`${coord(i)}，${players[0]} ${num(r)}，${players[1]} ${num(c)}${rm?"，行方最佳反应":""}${cm?"，列方最佳反应":""} ${tag}`);
          el.innerHTML = `<span class="pay ${rm?"rmark":""}">${num(r)}</span><span>，</span><span class="pay ${cm?"cmark":""}">${num(c)}</span>${tag?'<span class="flag">'+tag+'</span>':""}`;
        });
        const picks = cells.map((_,i)=>rBest[i] && cBest[i] ? coord(i) : "").filter(Boolean);
        const pickNames = (names, condition) => names.filter((_,i)=>condition(i)).join("、");
        const rowReply = cols.map((c,j)=>`对${c}选${pickNames(rows,i=>rBest[2*i+j])}`).join("；");
        const colReply = rows.map((r,i)=>`对${r}选${pickNames(cols,j=>cBest[2*i+j])}`).join("；");
        const explanations = {
          read:"点任一格，读出两人的行动和各自的数。",
          row:`固定每一列，只比第一个数。单下划线标出${players[0]}的最佳反应。${rowReply}。`,
          col:`固定每一行，只比第二个数。双下划线标出${players[1]}的最佳反应。${colReply}。`,
          both:`两方的标记重合时，任何一方单独换招都不能改善。纯策略纳什均衡${picks.join("、") || "不存在"}。`,
          floor:`各行动最坏时的${model.minimize?"刑期":"收益"}：行方按行是 ${rowFloor.map(num).join("、")}，列方按列是 ${colFloor.map(num).join("、")}。各自可保证${model.minimize?"至多":"至少"} ${num(compare(...rowFloor))}、${num(compare(...colFloor))}。标出的是各自保底行动的组合。`
        };
        byId("matrix-help").textContent = explanations[mode];
        byId("cell-detail").textContent = selected===null ? "" : `所选${coord(selected)}。${players[0]}${model.minimize?"判":"得"} ${num(cells[selected][0])}${model.minimize?" 年":""}，${players[1]}${model.minimize?"判":"得"} ${num(cells[selected][1])}${model.minimize?" 年":""}。`;
      }
      figure.querySelectorAll("[data-mode]").forEach(el=>el.onclick=()=>{mode=el.dataset.mode; update();});
      figure.querySelectorAll("[data-cell]").forEach(el=>el.onclick=()=>{selected=Number(el.dataset.cell); update();});
      update();
    }

    function repeatAd() {
      frame("题库 7「纳什均衡」第 1 题 · 对读题库 4 第 7 章第 7 题","一次偏离值得吗？",
        "两家每期都选低广告。一旦观察到偏离，双方从下一期起永久改为高广告。拖动贴现因子，看看未来的损失何时抵消今天多赚的 300。",
        "ρ 恰好等于 3/7 时，双方能否维持合作？",
        "合作和偏离的现值同为 1050。双方都没有严格有利的偏离，合作可弱维持。ρ 大于 3/7 时才严格偏好遵守。惩罚阶段都选高广告本身是一次博弈的均衡。",
        "假定无限期重复、双方用同一贴现因子、每期结束都能看见对方的选择。若只模仿对手上一轮，后续路径会改变。");
      const discount = "<mrow><mn>1</mn><mo>−</mo><mi>ρ</mi></mrow>";
      const formulas = `<div class="equations"><p>合作现值 <math aria-label="600 除以 1 减 ρ"><mo>=</mo><mfrac><mn>600</mn>${discount}</mfrac></math></p><p>偏离现值 <math aria-label="900 加 200ρ 除以 1 减 ρ"><mo>=</mo><mn>900</mn><mo>+</mo><mfrac><mrow><mn>200</mn><mi>ρ</mi></mrow>${discount}</mfrac></math></p></div>`;
      figure.innerHTML = panel(`${control("rho","贴现因子 ρ",0,69,21)}<div class="presets">${button("at-threshold","取临界值 3/7")}</div><p class="quiet">条形用同一个正数 1 − ρ 乘两种现值，便于在同一尺度比较。</p><div class="bar-list">${bar("cooperate","一直合作 · 折算值")}${bar("deviate","本期偏离 · 折算值")}</div><div class="result" id="repeat-result" aria-live="polite"></div>${formulas}`);
      function update() {
        const tick=Number(byId("rho").value), rho=tick/70;
        readControl("rho", tick===30?"3/7 ≈ 0.429":`${tick}/70 ≈ ${rho.toFixed(3)}`);
        const d = 900-10*tick;
        updateBar("cooperate",600,900,"600"); updateBar("deviate",d,900,num(d));
        const verdict = tick<30?"本期偏离更划算":tick===30?"无差异，合作可弱维持":"严格偏好遵守合作";
        byId("repeat-result").innerHTML = `<strong>${verdict}</strong><p>从本期算起，合作现值 ${num(600/(1-rho))}，偏离现值 ${num(d/(1-rho))}。</p>`;
      }
      byId("rho").oninput=update; byId("at-threshold").onclick=()=>{byId("rho").value=30;update();}; update();
    }

    function beach(tab) {
      frame("课件第 36 页 · 海滩长 200 米","两家饮料摊该摆在哪里？",
        "拖动甲、乙两个摊位，或选一个同址起点。只让甲移动一米，观察分界点与客流份额。",
        "两人在任何一处同址都各占一半，为什么只有正中同址是均衡？",
        "在 60 米同址时，甲移到 61 米，就获得右侧 139.5 米的客源，份额 69.75%。同理，同址偏右时朝左移有利。两个摊位分开时，向对方靠近可扩大自己的份额；在 100 米同址，任何单方离开都会少于一半。",
        "模型假定游客均匀、人人买一份、同价同品、就近购买、平局平分、单位毛利相同且为正、移动无成本。滑杆按米演示，均衡证明按连续位置。平均步行距离为教学拓展。");
      figure.innerHTML=panel(`<div class="controls-grid">${control("pos-a","甲的位置",0,200,50)}${control("pos-b","乙的位置",0,200,150)}</div><div class="presets">${button("off-center","都在 60 米")}${button("both-130","都在 130 米")}${button("center","都在中点")}${button("quarter","分居 50、150 米")}</div><div class="presets">${button("left-one","甲左移 1 米")}${button("right-one","甲右移 1 米")}</div><div class="beach-wrap"><div class="beach" id="shore" role="img" aria-label="海滩"><div id="region" class="territory"></div><span class="marker" id="pin-a">甲</span><span class="marker b" id="pin-b">乙</span></div><div class="scale"><span>0 米</span><span>100</span><span>200 米</span></div></div><div class="result" id="beach-result" aria-live="polite"></div>`);
      function update() {
        const a=Number(byId("pos-a").value), b=Number(byId("pos-b").value);
        const lo=Math.min(a,b), hi=Math.max(a,b), midpoint=(a+b)/2, same=a===b;
        const share=same?0.5:a<b?midpoint/200:1-midpoint/200;
        const distance=(lo*lo/2+(hi-lo)**2/4+(200-hi)**2/2)/200;
        readControl("pos-a",a+" 米");readControl("pos-b",b+" 米");
        byId("pin-a").style.left=a/2+"%";byId("pin-b").style.left=b/2+"%";
        byId("shore").classList.toggle("coincident",same);
        byId("region").style.width=percent(share);byId("region").style.left=a>b?percent(1-share):"0";
        byId("shore").setAttribute("aria-label",`甲在 ${a} 米，乙在 ${b} 米。甲占 ${percent(share)}，乙占 ${percent(1-share)}。`);
        byId("beach-result").innerHTML=`<strong>甲 ${percent(share)}　乙 ${percent(1-share)}</strong><p>${same?"两摊同址，全海滩平分。":`分界点在 ${num(midpoint)} 米。${a<b?"甲":"乙"}服务左侧，${a<b?"乙":"甲"}服务右侧。`}游客平均走 ${num(distance)} 米。</p>`;
      }
      function locate(a,b) {byId("pos-a").value=a;byId("pos-b").value=b;update();}
      listen(["pos-a","pos-b"],"input",update);
      byId("center").onclick=()=>{locate(100,100);mark("beach");};
      byId("quarter").onclick=()=>{locate(50,150);mark("beach");};
      byId("both-130").onclick=()=>{locate(130,130);mark("beach-130");};
      byId("off-center").onclick=()=>{locate(60,60);mark("beach");};
      for (const [id,delta] of [["left-one",-1],["right-one",1]]) {
        byId(id).onclick=()=>locate(Math.max(0,Math.min(200,Number(byId("pos-a").value)+delta)),Number(byId("pos-b").value));
      }
      locate(tab==="beach-130"?130:60,tab==="beach-130"?130:60);
    }

    function transfer(tab) {
      frame("课件第 39 页 · 现金转移为条件推演","要补多少，双方才都愿意？",
        "两家考虑选总收益最高的（H，S）。先选谈不成时会落在哪一格，再让企业 1 从自己的 900 中转给企业 2 一笔 t。",
        "为什么严格改善有时仍能保留零端点？",
        "相对（60，80），t = 0 时两家已严格改善，严格区间是 [0, 840)。相对（200，800），t = 300 时企业 2 无差异，t = 700 时企业 1 无差异，严格区间是 (300, 700)。",
        "假设可以执行转移，约定 t ≥ 0，方向为企业 1 付给企业 2。原题没有指定谈判破裂后的结果，也没有在本页注明数值单位。");
      figure.innerHTML=panel(`${selectField("outside","谈不成时采用",[["floor","各自按纯策略保底（S，S）"],["other","另一纯策略均衡（S，H）"]],tab)}${control("payment","转移额 t",0,900,0)}<div class="presets">${button("transfer-min","取可接受下界")}${button("transfer-max","取可接受上界")}</div><div class="result" id="transfer-result" aria-live="polite"></div>`);
      function limits() {
        const floor=byId("outside").value==="floor";
        return floor?{outside:[60,80],lo:0,hi:840}:{outside:[200,800],lo:300,hi:700};
      }
      function update() {
        const {outside,lo,hi}=limits(), t=Number(byId("payment").value), allocation=[900-t,500+t];
        const gaps=allocation.map((v,i)=>v-outside[i]);
        const who=gaps.map((v,i)=>`企业 ${i+1}${v===0?"无差异":v>0?"改善 "+num(v):"少得 "+num(-v)}`);
        readControl("payment",num(t));
        byId("transfer-result").innerHTML=`<strong>合作后 ${pair(allocation)}</strong><p>相对 ${pair(outside)}，${who.join("，")}。总增益 ${num(gaps[0]+gaps[1])}。</p><p>双方至少不吃亏的区间为 [${lo}, ${hi}]。${gaps.every(v=>v>=0)?"当前转移可接受。":"当前转移未满足双方条件。"}</p>`;
      }
      byId("outside").onchange=()=>{ mark(byId("outside").value); update(); };byId("payment").oninput=update;
      byId("transfer-min").onclick=()=>{byId("payment").value=limits().lo;update();};
      byId("transfer-max").onclick=()=>{byId("payment").value=limits().hi;update();};update();
    }

    function cournot() {
      frame("题库 7「古诺模型」第 1 题 · 连续策略拓展","从两条反应曲线找产量",
        "两家同时选非负产量，市场价格 P = 30 − q₁ − q₂，边际成本都是 10。先给定乙的产量，看甲的最佳产量沿哪条线移动。",
        "若乙生产 22，甲的最优产量是多少？再找两家的反应同时成立的位置。",
        "面对 22，甲增产第一单位的边际利润已经是负的，取非负边界 0。两条反应曲线交于 q₁ = q₂ = 20/3，总量 40/3，价格 50/3。完全竞争有 P = 10、Q = 20；联合最大化有 Q = 10、P = 20，若另加对称均分约定才各产 5。",
        "古诺是题库的连续产量题。滑杆每格为 1/3 单位，读数四舍五入到两位小数，交点保留精确分数。");
      const x=v=>40+v*10, y=v=>266-v*10;
      const ticks=[0,5,10,15,20,24];
      const grid=ticks.map(n=>`<path d="M ${x(n)} 26 V 266 M 40 ${y(n)} H 280" stroke="#dce0d6"/><text x="${x(n)}" y="283" text-anchor="middle">${n}</text>${n===0?"":`<text x="31" y="${y(n)+4}" text-anchor="end">${n}</text>`}`).join("");
      const plot=`<svg class="plot" viewBox="0 0 320 307" role="img" aria-labelledby="curves-title curves-desc"><title id="curves-title">甲、乙的最佳反应曲线</title><desc id="curves-desc">横轴甲的产量，纵轴乙的产量。两线交于双方各生产三分之二十。实心点表示当前乙产量下甲的最佳反应。</desc><g font-size="12" fill="#405348">${grid}<text x="12" y="15">乙 q₂</text><text x="252" y="301">甲 q₁</text></g><path d="M40 26V266H280" fill="none" stroke="#606b61"/><path d="M 40 26 L 40 66 L 140 266" fill="none" stroke="#205b49" stroke-width="3"/><path d="M 40 166 L 240 266 L 280 266" fill="none" stroke="#964326" stroke-width="3" stroke-dasharray="7 4"/><circle cx="${x(20/3)}" cy="${y(20/3)}" r="6" fill="white" stroke="#263f33" stroke-width="2"/><circle id="br-point" r="4.5" fill="#205b49"/></svg>`;
      figure.innerHTML=panel(`${control("rival","乙的产量 q₂",0,72,12)}<div class="presets">${button("cournot-eq","移到两线交点")}${button("cournot-corner","让乙生产 22")}</div>${plot}<p class="quiet">实线表示甲对乙的最佳反应，虚线表示乙对甲的最佳反应，空心圆为交点。</p><div class="result" id="cournot-result" aria-live="polite"></div><p class="equation">甲的边际利润为 20 − 2q₁ − q₂，故 q₁* = max(0, 10 − q₂/2)。乙的式子交换下标即可。</p>`);
      function update() {
        const tick=Number(byId("rival").value), q2=tick/3, q1=Math.max(0,10-q2/2);
        readControl("rival",tick===20?"20/3":num(q2));byId("br-point").setAttribute("cx",x(q1));byId("br-point").setAttribute("cy",y(q2));
        byId("cournot-result").innerHTML=tick===20?"<strong>两家都在作最佳反应。</strong><p>各产 20/3，行业总量 40/3，价格 50/3。</p>":`<strong>给定乙产 ${num(q2)}，甲的最佳产量为 ${num(q1)}。</strong><p>若再固定甲的这个产量，乙的最佳回应为 ${num(Math.max(0,10-q1/2))}。</p>`;
      }
      byId("rival").oninput=update; byId("cournot-eq").onclick=()=>{byId("rival").value=20;update();};byId("cournot-corner").onclick=()=>{byId("rival").value=66;update();};update();
    }

    function mix(tab) {
      const benefit=6, penalty=tab==="mix-penalty"?8:4, loss=6, rest=tab==="mix-rest"?4:2;
      frame("课件第 31 页符号表 · 数值为演示与迁移设定","谁的概率让谁无差异？",
        "先分别调节一方的概率，观察谁的收益差改变。点「代入混合均衡」可对照两方的无差异条件。",
        tab==="mix-rest"?"只提高休闲收益，哪一方需要改变概率？":"为什么改变行方的处罚，会改变列方的均衡概率？",
        tab==="mix-rest"?"R 从 2 提到 4 后，列方的无差异式要求行方的 p 从 25% 上升至 40%。行方的参数没变，q 仍为 40%。":"行方的无差异条件由列方的概率 q 来满足。提高 P 会提高 q，使行方两个动作重新无差异。行方的均衡概率 p 只取决于列方的 D、R。");
      figure.innerHTML=panel(`${table(["行方 ＼ 警卫","睡觉","不睡"],[["偷","(B, −D)","(−P, 0)"],["不偷","(0, R)","(0, 0)"]],"每格先行方、后列方。")}<p>当前参数 B = ${benefit}，P = ${penalty}，D = ${loss}，R = ${rest}。</p><div class="controls-grid">${control("p-choice","行方选“偷”的概率 p",0,700,175)}${control("q-choice","警卫选“睡觉”的概率 q",0,700,280)}</div><div class="presets">${button("mix-eq","代入混合均衡")}</div><div class="result" id="mix-result" aria-live="polite"></div>`);
      // 700 份能精确表示本例的 1/4、2/5、4/7，同时容纳所有整数百分比。
      function update() {
        const p=Number(byId("p-choice").value), q=Number(byId("q-choice").value);
        readControl("p-choice",percent(p/700));
        readControl("q-choice",q===400?"4/7 ≈ 57.14%":percent(q/700));
        const rowGap=q*benefit-(700-q)*penalty, colGap=(700-p)*rest-p*loss;
        const reaction=(gap,high,low)=>gap===0?"两项无差异":"更愿意"+(gap>0?high:low);
        byId("mix-result").innerHTML=`<p><strong>行方</strong>　偷比不偷多得 ${num(rowGap/700)}，${reaction(rowGap,"偷","不偷")}。</p><p><strong>警卫</strong>　睡比不睡多得 ${num(colGap/700)}，${reaction(colGap,"睡","不睡")}。</p>`;
      }
      listen(["p-choice","q-choice"],"input",update);
      byId("mix-eq").onclick=()=>{
        byId("p-choice").value=700*rest/(loss+rest);
        byId("q-choice").value=700*penalty/(benefit+penalty);
        update();
      };
      update();
    }
    function engine(tab) {
      const paid=tab==="engine-cost";
      frame(paid?"第四节原创练习 · 原表见第 32—33 页":"课件第 32—33 页","汽油机线关掉以后",
        paid?"比较不关线时的汽油配套（3，6）与关线后的净收益。成本只由发动机厂支付。":"先观察两条线都能生产的原表，再关闭汽油机线，只比较可达的两格。",
        "删掉哪一方的哪项选择？","发动机厂失去生产汽油机的行动。汽车厂仍能选择两种车型，在柴油机行比较 1 和 3，选柴油车。");
      let closed=paid;
      figure.innerHTML=panel(`<div class="toolbar">${button("line-open","保留两条线")}${button("line-closed","关闭汽油机线")}</div>${paid?control("line-cost","拆线净成本 C",0,10,3):""}<div id="line-table"></div><div class="result" id="line-result" aria-live="polite"></div>`);
      function update() {
        const cost=paid?Number(byId("line-cost").value):0;
        if (paid) readControl("line-cost",num(cost));
        byId("line-open").setAttribute("aria-pressed",!closed);
        byId("line-closed").setAttribute("aria-pressed",closed);
        const net=closed?cost:0;
        byId("line-table").innerHTML=table(["发动机厂 ＼ 汽车厂","汽油车","柴油车"],[
          [closed?"汽油机（已关）":"汽油机",closed?"(0, 1)":"(3, 6)",closed?"(0, 0)":"(3, 0)"],
          ["柴油机",pair([1-net,1]),pair([8-net,3])]
        ],closed?"上行依第 33 页划去，已不可达。":"第 32 页，两行均可达。");
        byId("line-table").querySelector("tbody tr").classList.toggle("closed",closed);
        const result=byId("line-result");
        if (!closed) result.textContent="两种配套均可稳定，分别得（3，6）和（8，3）。保留两条线时不付拆线成本。";
        else if (!paid) result.textContent="汽车厂选柴油车，达到（8，3）。";
        else result.textContent=`汽车厂选择柴油车，发动机厂净得 8 − ${cost} = ${num(8-cost)}。相对原有收益 3，${cost===5?"无差异":cost<5?"拆线严格划算":"保留原线更划算"}。`;
      }
      byId("line-open").onclick=()=>{closed=false;update();};
      byId("line-closed").onclick=()=>{closed=true;update();};
      if (paid) byId("line-cost").oninput=update;
      update();
    }
    function entry(tab) {
      const cases={
        sim:[["若进入","现有企业比较 800 与 675","选高价"],["若不进","现有企业比较 1800 与 1350","也选高价"]],
        entrant:[["进入者先进","现有企业比较 800 与 675","选高价，得（800，100）"],["进入者先不进","现有企业比较 1800 与 1350","选高价，得（1800，0）"]],
        incumbent:[["先锁高价","进入者比较 100 与 0","选进入，得（800，100）"],["先锁低价","进入者比较 −25 与 0","选不进，得（1350，0）"]]
      };
      const conclusions={sim:"高价在两列都占优。面对高价，进入者选进入，均衡收益（800，100）。",entrant:"回到第一步，进入者比较 100 与 0，选进入。收益（800，100）。",incumbent:"回到第一步，现有企业比较 800 与 1350，先锁低价。进入者不进，收益（1350，0）。"};
      frame(tab==="sim"?"课件第 37 页原问":"依据课件第 37 页原表的时序推演","从两个分支回到第一步",
        "每格先写现有企业收益，再写进入者收益。比较时只看当前作决定的那一家。",
        "如果进入已经发生，现有企业愿意重新定低价吗？","若仍能改价，高价得 800，比低价的 675 高。预先可见且锁定的价格则约束了这项后续选择。");
      const chosen={sim:-1,entrant:0,incumbent:1}[tab];
      figure.innerHTML=panel(`<div class="branch-grid">${cases[tab].map(([first,comparison,last],i)=>`<div class="branch ${i===chosen?"chosen":""}"><h4>${first}</h4><p>${comparison}</p><p class="terminal">${last}</p></div>`).join("")}</div><p class="result" id="entry-result">${conclusions[tab]}</p>`);
    }
    const views={"game-rules":rules,"game-matrix":matrix,"game-repeat":repeatAd,"game-cournot":cournot,"game-mix":mix,"game-beach":beach,"game-transfer":transfer,
      "game-timing":value=>["engine","engine-cost"].includes(value)?engine(value):entry(value)};
    const names={mix:"基础演示 · P = 4，R = 2","mix-penalty":"处罚加倍 · P = 8","mix-rest":"休闲收益提高 · R = 4",
      engine:"课件 · 两条线与关闭汽油机线","engine-cost":"原创练习 · 加入拆线成本",sim:"同时决定",entrant:"进入者先选",incumbent:"现有企业先锁价"};
    const usePicker=step.variants.length>1 && !["game-beach","game-transfer"].includes(step.chart);
    if (usePicker) {
      const label=step.chart==="game-matrix"?"选择矩阵":step.variants.includes("sim")?"行动规则":"选择题设";
      const options=step.variants.map(id=>[id,gameMatrices[id]?gameMatrices[id].source+" · "+gameMatrices[id].title:names[id]]);
      root.querySelector("[data-game-picker]").innerHTML=selectField("game-case",label,options,initial);
      byId("game-case").onchange=e=>{const value=e.target.value; select(value); mark(value);};
    }
    function select(value,reset=false) {
      if (!step.variants.includes(value) || (active===value && !reset)) return;
      active=value; root.dataset.tab=value;
      if (usePicker) byId("game-case").value=value;
      views[step.chart](value);
    }
    select(initial);
    return select;
  }
  const charts=[
    ["matrix","逐格比较收益","每格先写行方、后写列方。各矩阵注明原页、题号或原创条件。"],
    ["rules","信息条件与行动时序","类型与收益是否已知、后手能否观察先手是两条独立的轴。"],
    ["repeat","贴现因子与合作现值","题库 7 的一次广告收益，加上可观察行动、无限重复与永久惩罚。"],
    ["cournot","两家企业的产量反应","题库 7「古诺模型」1，同质产品、非负产量、边际成本 10。"],
    ["mix","两个概率与收益差","第 31 页给出符号收益，演示取正数，概率由对方无差异条件确定。"],
    ["timing","后手反应与可信承诺","关线或锁价须可观察，锁价的推演另设价格不可撤回。"],
    ["beach","200 米海滩上的客源","同价同品、客流均匀、就近购买、同距平分、移动无成本。"],
    ["transfer","谈判备选与补偿区间","第 39 页数据不标币种。现金转移可执行，企业 1 向企业 2 支付非负金额。"]
  ];
  for (const [id,title,source] of charts) {
    window.studyCharts.push({id:"game-"+id,title,origin:"第五章 · 交互图表",conditions:[source],source:"具体页码、题库或迁移条件随所选例题显示。",mount:mountGame});
  }
})();
