/* Locations refer to the original PDFs. The OCR transcripts have different pagination. */
(() => {
  const pdfs = {
    book: { title: '《马克思主义基本原理》2023 年版', file: '《马克思主义基本原理》（2023版）.pdf', pages: 366, size: 162259860, sha: '484eb0b6cd318b12ed01207c553779c537f16a066fb4ae70b32fe5af64f35ce8' },
    answers: { title: '中山大学期末真题和参考答案', file: '中山大学马克思主义基本原理期末真题和参考答案.pdf', pages: 16, size: 670203, sha: 'af079dede545a4397d2e29b4d0d15c06e4c64daa62ce0cb63f6ea23a816b668e' },
    papers: { title: '马原真题（整理）', file: '马原真题（整理）.pdf', pages: 4, size: 459875, sha: '5a4f8175a8636a35bc8bda7cb9a9244a6b0ea7976f3cb0d1b2d5e93c56fb6252' },
    bank: { title: '2023《马原》题库（含答案）', file: '2023《马原》题库（含答案）（58页）.pdf', size: 875066, sha: '6436058a6f410f7ffbac67d874534cc10e17fca56b23b800afa1ee54936d61f0' }
  };
  // [year/term, type, score in the surviving copy, four-page PDF, sixteen-page PDF]
  const exams = {
    'contradiction-universality-particularity': ['2024.01', '论述题', '25 分，纯论述题', 3, 5],
    'marxism-basic-features': ['2024.06', '简答第 1 题', '分值未标', 3, 3],
    'overview-ch1-s1': ['2022.01', '论述题', '25 分，纯论述题', 2, 9],
    'overview-ch1-s2': ['2024.06', '简答第 2 题', '分值未标', 3, 3],
    'overview-ch2-s1': ['2020.07', '简答第 2 题', '分值未标', 2, 11],
    'overview-ch2-s2': ['2024.01', '简答第 3 题', '简答大题共 45 分，单题分值未标', 3, 5],
    'practice-as-truth-criterion': ['2015', '简答第 2 题', '分值未标', 1, 15],
    'overview-ch3-s1': ['2019', '论述第 1 题', '分值未标，含“联系实际”的题面见 16 页本', 1, 13],
    'overview-ch3-s2': ['2016', '论述第 1 题', '分值未标', 1, 14],
    'social-being-social-consciousness': ['2024.01', '材料题第 2 问', '大题共 30 分，单题分值未标。两份整理本均缺原材料正文', 3, 5],
    'people-create-history': ['2023.06', '论述题', '分值未标。4 页本简记“23 马原”，16 页本第 5 页标明年月，题面在第 6 页', 3, 6],
    'overview-ch4-s1': ['2015', '简答第 3 题', '分值未标', 1, 15],
    'overview-ch4-s2': ['2022.06', '简答第 1 题', '分值未标', 3, 7],
    'commodity-labor-contradictions': ['2017', '简答第 2 题', '分值未标，2017 年题面见 4 页本', 1, null],
    'surplus-value-theory': ['2022.01', '简答第 3 题', '简答大题共 45 分，单题分值未标', 2, 9],
    'overview-ch6-s1': ['2021', '简答第 3 题', '分值未标', 2, 10],
    'socialism-from-utopia-to-science': ['2024.06', '简答第 3 题', '分值未标', 3, 3]
  };
  const bookQuestions = { 'monopoly-and-competition': [276, '第五章思考题第 1 题'], 'communism-necessity-and-long-process': [350, '第七章思考题第 2 题'] };
  function physicalPage(printed) {
    // Printed pages 15 and 16 occur twice. Use the first copies.
    return printed + (printed <= 16 ? 8 : 10);
  }
  window.mayuanSources = { pdfs, exams, bookQuestions, physicalPage };
})();
