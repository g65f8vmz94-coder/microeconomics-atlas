const tex = String.raw;
module.exports = {
  schemaVersion: 1,
  unitId: 'probability.conditional-probability',
  title: '已知来自甲厂，次品概率怎么算？',
  shortTitle: '条件概率',
  objective: '能指出条件后的范围、分子与分母，并在不放回抽样中独立计算。',
  source: { kind:'textbook-example', sourceId:'long-2020-4', printedPages:[23,24], pdfPages:[33,34], itemId:'例1.19', note:'数据与事件记号沿用教材；表格转置，分步解释为本站编写。' },
  model: { jiaGood:475, jiaBad:25, yiGood:644, yiBad:56 },
  conditions: [
    {id:'uniform', label:'抽取规则', text:'从这批同型号产品中等可能地抽取1件。每件被抽中的机会相同。'},
    {id:'jia', label:'甲厂产品', text:'475件合格品、25件次品，合计500件。'},
    {id:'yi', label:'乙厂产品', text:'644件合格品、56件次品，合计700件。'},
    {id:'given-jia', label:'新信息', text:'已经得知抽中的产品来自甲厂。产品本身及等级没有改变。'}
  ],
  symbols: [
    {id:'A', tex:tex`A`, meaning:'抽中的产品来自甲厂'},
    {id:'B', tex:tex`B`, meaning:'抽中的产品是次品'},
    {id:'intersection', tex:tex`A\cap B`, meaning:'抽中甲厂生产的次品；教材也写作 AB'},
    {id:'conditional', tex:tex`P(B\mid A)`, meaning:'已知来自甲厂时，抽中次品的条件概率'},
    {id:'omega', tex:tex`\Omega`, meaning:'本例全部1200件产品构成的样本空间'}
  ],
  formulas: [
    {id:'definition',tex:tex`P(B\mid A)=\frac{P(A\cap B)}{P(A)},\qquad P(A)>0`,symbolRefs:['A','B','intersection','conditional'],conditionRefs:['given-jia'],role:'definition'},
    {id:'before',tex:tex`\begin{aligned}P(B)&=\frac{25+56}{500+700}\\&=\frac{81}{1200}=6.75\%\end{aligned}`,symbolRefs:['B'],conditionRefs:['uniform','jia','yi'],role:'calculation'},
    {id:'after',tex:tex`P(B\mid A)=\frac{25}{500}=5\%`,symbolRefs:['A','B','conditional'],conditionRefs:['uniform','jia','given-jia'],role:'calculation'},
    {id:'derive',tex:tex`\begin{aligned}P(B\mid A)&=\frac{P(A\cap B)}{P(A)}\\&=\frac{25/1200}{500/1200}\\&=\frac{25}{500}=5\%\end{aligned}`,symbolRefs:['A','intersection','conditional'],conditionRefs:['uniform','jia','yi','given-jia'],role:'calculation'}
  ],
  steps: [
    {id:'read-table', label:'读懂条件', question:'这批产品，究竟由哪些部分组成？', conditionRefs:['uniform','jia','yi'], state:'whole', focus:'four-cells', explanation:'先按“厂别”和“等级”把产品分开。四格互不重叠，也没有遗漏；无论接下来知道什么信息，格子里的数量都保持不变。', source:'475、25、644、56 是教材给定的四格数量。', result:'500＝475＋25；700＝644＋56；81＝25＋56；1200＝500＋700。', why:'先把总数算清楚，后面每一个分母、分子才有出处。'},
    {id:'before-information',label:'看整体',question:'还不知道来自哪家厂时，次品率是多少？',conditionRefs:['uniform','jia','yi'],state:'whole',focus:'total-bad',explanation:'每一件产品都可能被抽中，因此分母是全部1200件。两家厂的次品都符合目标，所以分子是25＋56＝81件。',source:'分子81：两厂次品相加。分母1200：两厂产品总数相加。',formulaId:'before',why:'这是等可能抽取，所以可以用符合目标的件数除以全部可能的件数。'},
    {id:'restrict-to-jia',label:'圈定范围',question:'已知来自甲厂，还把乙厂计入分母吗？',conditionRefs:['jia','given-jia'],state:'restricted',focus:'jia-total',explanation:'这条信息排除了“抽中乙厂产品”的可能。现在要在甲厂的500件中判断，乙厂那一行仍保留作对照，却不参与本次计算。',source:'新的分母500＝甲厂475件合格品＋25件次品。',result:'分母：1200 → 500。产品没有被搬走，改变的是我们掌握的信息。',why:'已知事件 A 发生，意味着所讨论的可能结果必须落在 A 内。'},
    {id:'count-intersection',label:'同范围相除',question:'这500件甲厂产品中，有多少件是次品？',conditionRefs:['uniform','jia','given-jia'],state:'restricted',focus:'jia-bad',explanation:'在新的范围内，次品只有甲厂的25件。分子和分母现在都属于甲厂：25除以500，得到5%。',source:'分子25：甲厂次品这一格。分母500：甲厂合计这一格。',formulaId:'after',why:'把全部81件次品除以500，会把范围外的乙厂次品混进分子。条件必须同时作用于分子和分母。'}
  ],
  practice: {
    id:'guo-without-replacement',
    title:'第一次拿走一等品后，第二次呢？',
    source:{kind:'courseware-example',sourceId:'guo-1-2',pdfPages:[25,26],itemId:'条件概率的计算 · 例（原页无编号）'},
    prompt:'一个盒子装有5只产品，其中3只一等品、2只二等品。连续取两次，每次从剩余产品中等可能取1只，不放回。已知第一次取到一等品，求第二次仍取到一等品的概率。',
    conditions:['共5只产品：3只一等品，2只二等品。','取两次，每次等可能取1只，取后不放回。','已知第一次取得一等品；所求是第二次取得一等品的概率。'],
    symbols:[{tex:tex`A`,meaning:'第一次取到一等品'},{tex:tex`B`,meaning:'第二次取到一等品'}],
    model:{total:5,firstClass:3,draws:2,replacement:false},
    hint:'先把已经拿走的那一只从盒中划去。总产品数和一等品数各减少多少？',
    options:[
      {id:'unconditional',tex:tex`\frac{3}{5}`,feedback:'这是尚不知道第一次结果时的比例。题目已经告诉你第一只是一等品，而且不放回；需要重新数剩余产品。'},
      {id:'joint',tex:tex`\frac{3}{10}`,feedback:'这是两次都取到一等品的联合概率。现在第一次取到一等品已经作为条件给定，还需要除以这个条件的概率。'},
      {id:'correct',tex:tex`\frac{1}{2}`,feedback:'正确。拿走一只一等品后，剩4只，其中2只一等品；所以条件概率是2/4＝1/2。'},
      {id:'old-denominator',tex:tex`\frac{2}{5}`,feedback:'分子已经减去拿走的一等品，分母却仍算原来的5只。分子和分母必须对应同一次抽取前的剩余盒子。'}
    ],
    correctOptionId:'correct',
    answer:tex`\begin{aligned}P(B\mid A)&=\frac{3-1}{5-1}\\&=\frac{2}{4}=\frac12\end{aligned}`
  }
};
