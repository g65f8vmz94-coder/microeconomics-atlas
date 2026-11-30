window.mayuanCourse = {
  textbook: {
    title: "《马克思主义基本原理》（2023 年版）",
    publisher: "高等教育出版社",
    edition: "2023 年 2 月第 2 版，第 1 次印刷",
    isbn: "978-7-04-059900-8",
    pdfPages: 366
  },
  units: [
    {
      id: "introduction",
      number: "导论",
      title: "马克思主义是关于无产阶级和人类解放的科学",
      pages: "1—24",
      programStatus: "2 套页面已实现 · 分章回稿已审集成",
      promptStatus: "导论提示词、回稿与内容审核均已完成",
      priority: "真题高频：基本特征、当代价值、实践性",
      sections: [],
      topics: [
        ["什么是马克思主义", 2], ["马克思主义的创立与发展", 4], ["马克思主义的基本特征", 13], ["马克思主义的当代价值", 16], ["自觉学习和运用马克思主义", 21]
      ],
      lessons: ["overview-introduction", "marxism-basic-features"]
    },
    {
      id: "chapter-1",
      number: "第一章",
      title: "世界的物质性及发展规律",
      pages: "25—68",
      programStatus: "4 套页面已实现 · 全章讲稿已审集成",
      promptStatus: "第一章提示词、回稿与内容审核均已完成",
      priority: "2024.1 论述题；2022.1 论述题；多年度简答与材料题",
      sections: [
        { title: "第一节 世界的多样性与物质统一性", topics: [["物质及其存在方式", 26], ["物质与意识的辩证关系", 33], ["世界的物质统一性", 38]] },
        { title: "第二节 事物的普遍联系和变化发展", topics: [["联系和发展的普遍性", 40], ["对立统一规律是事物发展的根本规律", 43], ["量变质变规律和否定之否定规律", 47], ["联系和发展的基本环节", 50]] },
        { title: "第三节 唯物辩证法是认识世界和改造世界的根本方法", topics: [["唯物辩证法的本质特征和认识功能", 54], ["学习唯物辩证法，不断增强思维能力", 59]] }
      ],
      lessons: ["overview-ch1-s1", "overview-ch1-s2", "overview-ch1-s3", "contradiction-universality-particularity"]
    },
    {
      id: "chapter-2",
      number: "第二章",
      title: "实践与认识及其发展规律",
      pages: "69—122",
      programStatus: "4 套页面已实现 · 全章讲稿已审集成",
      promptStatus: "第二章提示词、回稿与内容审核均已完成",
      priority: "2015 简答题；2020.7、2023、2024.1 等多次命题",
      sections: [
        { title: "第一节 实践与认识", topics: [["科学的实践观及其意义", 70], ["实践的本质与基本结构", 73], ["认识的本质与过程", 80], ["实践与认识的辩证运动及其规律", 89]] },
        { title: "第二节 真理与价值", topics: [["真理的客观性、绝对性和相对性", 91], ["真理的检验标准", 99], ["真理与价值的辩证统一", 102]] },
        { title: "第三节 认识世界和改造世界", topics: [["认识世界的根本目的在于改造世界", 110], ["一切从实际出发，实事求是", 114], ["坚持守正创新，实现理论创新和实践创新的良性互动", 118]] }
      ],
      lessons: ["overview-ch2-s1", "overview-ch2-s2", "overview-ch2-s3", "practice-as-truth-criterion"]
    },
    {
      id: "chapter-3",
      number: "第三章",
      title: "人类社会及其发展规律",
      pages: "123—181",
      programStatus: "5 套页面已实现 · 全章讲稿已审集成",
      promptStatus: "第三章提示词、回稿与内容审核均已完成",
      priority: "2024.1、2024.6 材料/论述题；历年高频",
      sections: [
        { title: "第一节 人类社会的存在与发展", topics: [["社会存在与社会意识", 124], ["社会基本矛盾及其运动规律", 132], ["人类普遍交往与世界历史的形成发展", 141], ["社会进步与社会形态更替", 145], ["文明及其多样性", 149]] },
        { title: "第二节 社会历史发展的动力", topics: [["社会基本矛盾在历史发展中的作用", 152], ["阶级斗争、社会革命在社会发展中的作用", 157], ["科学技术在社会发展中的作用", 162], ["文化在社会发展中的作用", 166]] },
        { title: "第三节 人民群众在历史发展中的作用", topics: [["人民群众是历史的创造者", 169], ["个人在社会历史中的作用", 175], ["群众、阶级、政党、领袖的关系", 179]] }
      ],
      lessons: ["overview-ch3-s1", "overview-ch3-s2", "overview-ch3-s3", "social-being-social-consciousness", "people-create-history"]
    },
    {
      id: "chapter-4",
      number: "第四章",
      title: "资本主义的本质及规律",
      pages: "182—235",
      programStatus: "5 套页面已实现 · 全章讲稿已审集成",
      promptStatus: "第四章提示词、回稿与内容审核均已完成",
      priority: "价值规律、商品二因素、剩余价值多次命题",
      sections: [
        { title: "第一节 商品经济和价值规律", topics: [["商品经济的形成和发展", 183], ["价值规律及其作用", 189], ["以私有制为基础的商品经济的基本矛盾", 191], ["深刻认识马克思劳动价值论的当代价值", 193]] },
        { title: "第二节 资本主义经济制度", topics: [["资本主义经济制度的产生", 198], ["劳动力成为商品与货币转化为资本", 204], ["生产剩余价值是资本主义生产方式的绝对规律", 206], ["资本主义的基本矛盾与经济危机", 222]] },
        { title: "第三节 资本主义上层建筑", topics: [["资本主义政治制度及其本质", 225], ["资本主义意识形态及其本质", 232]] }
      ],
      lessons: ["overview-ch4-s1", "overview-ch4-s2", "overview-ch4-s3", "commodity-labor-contradictions", "surplus-value-theory"]
    },
    {
      id: "chapter-5",
      number: "第五章",
      title: "资本主义的发展及其趋势",
      pages: "236—277",
      programStatus: "4 套页面已实现 · 全章讲稿已审集成",
      promptStatus: "第五章提示词、回稿与内容审核均已完成",
      priority: "考试范围用于排期，不删减正文覆盖",
      sections: [
        { title: "第一节 垄断资本主义的形成与发展", topics: [["资本主义从自由竞争到垄断", 237], ["垄断资本主义的发展", 242], ["经济全球化及其影响", 252]] },
        { title: "第二节 正确认识当代资本主义的新变化", topics: [["第二次世界大战后资本主义的变化及其实质", 257], ["当代资本主义变化的新特征", 264], ["世界大变局下资本主义的矛盾与冲突", 267]] },
        { title: "第三节 资本主义的历史地位和发展趋势", topics: [["资本主义的历史地位", 270], ["资本主义为社会主义所代替的历史必然性", 273]] }
      ],
      lessons: ["overview-ch5-s1", "overview-ch5-s2", "overview-ch5-s3", "monopoly-and-competition"]
    },
    {
      id: "chapter-6",
      number: "第六章",
      title: "社会主义的发展及其规律",
      pages: "278—322",
      programStatus: "4 套页面已实现 · 全章讲稿已审集成",
      promptStatus: "第六章提示词、回稿与内容审核均已完成",
      priority: "2024.6 简答题涉及科学社会主义科学性",
      sections: [
        { title: "第一节 社会主义五百年的历史进程", topics: [["社会主义从空想到科学", 279], ["社会主义从理想到现实、从一国到多国的发展", 282], ["社会主义在中国焕发出蓬勃生机", 290]] },
        { title: "第二节 科学社会主义基本原则", topics: [["科学社会主义基本原则的主要内容", 294], ["正确把握科学社会主义基本原则", 302], ["科学社会主义基本原则与中国特色社会主义", 304]] },
        { title: "第三节 在实践中探索社会主义的发展规律", topics: [["社会主义建设过程的长期性", 308], ["社会主义发展道路的多样性", 310], ["社会主义在实践中开拓前进", 314]] }
      ],
      lessons: ["overview-ch6-s1", "overview-ch6-s2", "overview-ch6-s3", "socialism-from-utopia-to-science"]
    },
    {
      id: "chapter-7",
      number: "第七章",
      title: "共产主义崇高理想及其最终实现",
      pages: "323—350",
      programStatus: "4 套页面已实现 · 全章讲稿已审集成",
      promptStatus: "第七章提示词、回稿与内容审核均已完成",
      priority: "正文完整覆盖；按真题频率后排但不省略",
      sections: [
        { title: "第一节 展望未来共产主义新社会", topics: [["预见未来社会的方法论原则", 324], ["共产主义社会的基本特征", 328]] },
        { title: "第二节 实现共产主义是历史发展的必然趋势", topics: [["实现共产主义是历史发展的必然", 337], ["实现共产主义是长期的历史过程", 340]] },
        { title: "第三节 共产主义远大理想与中国特色社会主义共同理想", topics: [["坚持远大理想与共同理想的辩证统一", 344], ["坚定理想信念，投身新时代中国特色社会主义伟大事业", 348]] }
      ],
      lessons: ["overview-ch7-s1", "overview-ch7-s2", "overview-ch7-s3", "communism-necessity-and-long-process"]
    }
  ]
};
