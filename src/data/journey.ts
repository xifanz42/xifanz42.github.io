export interface JourneyStop {
  /** Big heading: usually the city / location */
  place: string;
  /** Small line above the heading: year + study / role */
  meta: string;
  /** Optional explanation shown when hovering the "Why?" pill */
  why?: string;
}

export const journeyContent: Record<'en' | 'zh-cn', { endLabel: string; stops: JourneyStop[] }> = {
  en: {
    endLabel: 'To be continued…',
    stops: [
      {
        place: 'Suzhou, China',
        meta: 'where I was born',
      },
      {
        place: 'Amsterdam, Netherlands',
        meta: '2018 · Business Economics',
        why: "Why the Netherlands? It isn't a popular study-abroad destination for Chinese students, so I could fully practise my English. After all, the best way to learn something is to put it into practice.",
      },
      {
        place: 'Amsterdam, Netherlands',
        meta: '2020 · AI & Data Science track, UvA',
        why: 'I was fascinated by how computers can understand text and natural language, and how machine learning algorithms can predict things in real life.',
      },
      {
        place: 'London, UK',
        meta: '2021 · MSc Business Analytics',
        why: 'While studying, I found coding more attractive, so I took Data Engineering, NLP and Predictive Analytics from the Engineering department.',
      },
      {
        place: 'Mishcon de Reya',
        meta: 'Explainable AI and NLP · placement',
        why: 'An early interest in how model behavior can be understood and explained.',
      },
      {
        place: 'Westwell',
        meta: 'Operational analytics and data engineering',
        why: 'Working with operational data and recurring analysis in an autonomous commercial vehicle setting.',
      },
      {
        place: 'LeadX',
        meta: 'Data product engineering · schema, quality, telemetry',
        why: 'Building a Web3 compliance sales intelligence product with a startup team.',
      },
      {
        place: 'NL2SQL Agent',
        meta: 'LLM evaluation and SQL safety',
        why: 'Exploring clarification, controlled query execution, and how to evaluate agent behavior.',
      },
    ],
  },
  'zh-cn': {
    endLabel: '未完待续……',
    stops: [
      {
        place: '中国 · 苏州',
        meta: '我出生的地方',
      },
      {
        place: '荷兰 · 阿姆斯特丹',
        meta: '2018 · 商业经济学',
        why: '为什么选荷兰？因为这里不是中国学生热门的留学目的地，我可以把英语真正用起来。毕竟，学习一件事最好的方式就是去做。',
      },
      {
        place: '荷兰 · 阿姆斯特丹',
        meta: '2020 · 阿姆斯特丹大学 AI & Data Science 方向',
        why: '我着迷于计算机如何理解文本与自然语言，以及机器学习算法如何预测现实世界中的事情。',
      },
      {
        place: '英国 · 伦敦',
        meta: '2021 · 商业分析硕士（MSc Business Analytics）',
        why: '在伦敦读书时，我发现自己对写代码更感兴趣，于是选修了工程学院的 Data Engineering、NLP 和 Predictive Analytics。',
      },
      {
        place: 'Mishcon de Reya',
        meta: '可解释 AI 与 NLP · 实习',
        why: '早期关注模型行为如何被理解与解释。',
      },
      {
        place: 'Westwell',
        meta: '运营分析与数据工程',
        why: '在无人驾驶商用车场景中接触运营数据与重复性分析工作。',
      },
      {
        place: 'LeadX',
        meta: '数据产品工程 · 模型、质量与埋点',
        why: '与初创团队共同构建 Web3 合规销售情报产品。',
      },
      {
        place: 'NL2SQL Agent',
        meta: 'LLM 评测与 SQL 安全',
        why: '探索需求澄清、可控查询执行，以及如何评估 Agent 行为。',
      },
    ],
  },
};
