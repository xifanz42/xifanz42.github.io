import type { Lang } from '../../lib/site';

export const nl2sqlCaseStudyCopy = {
  en: {
    back: '← Projects',
    meta: 'Case study · Ask-first NL2SQL',
    title: 'NL2SQL Agent',
    sub: 'An agent that pauses to ask clarifying questions before generating SQL — instead of guessing at ambiguous requests like most NL2SQL chatbots do.',
    tags: ['Small classifier + SQL coder + reasoner', 'RAG · Database dictionary', 'Web UI + CLI'],
    statsLabels: [
      'specialised roles in the agent',
      'core fields in the database dictionary',
      'root causes addressed',
      'interfaces: web UI and CLI',
    ],
    chaptersLabel: 'Chapters',
    problemTitle: 'Why would a chatbot guess instead of asking?',
    problemLead:
      "This project grew out of my first start-up trial in late 2024, where we set out to build a multi-agent consulting system on Dify. After exploring Dify end to end, I ran into a core limit: it doesn't support a true agentic loop. Chatflow lets you draw rich nodes and branches, but the whole path has to be drawn by hand in advance.",
    problemQuote:
      "The model didn't invent this out of nowhere; it did the only thing the architecture let it do.",
    askLabel: 'Ask a vague question',
    questionsLabel: 'Questions',
    badLabel: 'Generic chatbot',
    goodLabel: 'NL2SQL Agent',
    sampleNote: 'Illustrative examples based on the Dify chatflow limitation',
    solutionTitle: 'Three roles and a human-written database dictionary',
    solutionLead:
      'In early 2025, the best solution was a minimal agent architecture of my own: one with conversational memory that could decide whether the user’s input was sufficient to generate SQL.',
    rolesLabel: 'Roles',
    roles: [
      {
        t: 'Small helper',
        snippet: 'classify("Show me the error logs")\n→ needs_clarification: true',
        d: 'A small helper handles two simple tasks: classify the user’s question and decide whether the user needs to clarify further. It does not write SQL.',
      },
      {
        t: 'SQL coder',
        snippet:
          '-- only called once the question is clear\nSELECT vehicle_id, AVG(stop_duration)\nFROM logs\nWHERE ...\nGROUP BY vehicle_id;',
        d: 'A coder responsible only for generating SQL. Keeping its job narrow avoids mixing clarification with query generation.',
      },
      {
        t: 'Reasoner',
        snippet: 'result → reasoner(synthesise)\n→ a clear answer, not raw rows',
        d: 'A reasoner that synthesises the final response from the query result, so users get an explanation rather than raw rows.',
      },
      {
        t: 'Context engineering',
        snippet: 'embed → chunk → retrieve\n+ database dictionary injected by default',
        d: 'Beyond ordinary RAG (embedding, chunking, retrieving), the agent always injects a human-written database dictionary so business meaning travels with the schema.',
      },
    ],
    dictTitle: 'The database dictionary: writing down what columns mean',
    dictLead:
      'One database can hold several columns with similar names but slightly different business meanings. That is another source of LLM hallucinations. The design answer is a human-written database dictionary fed into the RAG pipeline by default.',
    columnsLabel: 'Sample columns',
    showOptional: 'Show optional fields',
    dictCoreLabels: [
      'Field name',
      'Data type',
      'Data unit',
      'Example value',
      'Business explanation',
    ],
    dictOptionalLabels: ['Data category', 'Data range'],
    dictNote:
      'Optional category and range fields define the data boundary more clearly, which improves performance.',
    dictColumns: [
      {
        name: 'stop_duration_sec',
        type: 'INTEGER',
        unit: 'seconds',
        example: '184',
        explanation:
          'Time a vehicle stays stopped at a checkpoint (speed = 0) before moving again; excludes loading time.',
        category: '',
        range: '0 – 7,200 s',
      },
      {
        name: 'idle_time_sec',
        type: 'INTEGER',
        unit: 'seconds',
        example: '62',
        explanation: 'Time the engine is running while the vehicle is stationary.',
        category: '',
        range: '0 – 3,600 s',
      },
      {
        name: 'vehicle_type',
        type: 'TEXT',
        unit: '—',
        example: 'AT',
        explanation: 'Vehicle kind: AT = automated transfer vehicle, MT = manual vehicle.',
        category: 'AT / MT',
        range: '',
      },
    ],
    architectureTitle: 'A minimal agent loop around a database',
    architectureLead:
      'The agent supports both a web interface and a CLI. Beyond its core workflow, it also supports general exploratory interaction.',
    sysLoop: 'A follow-up question returns to the user before the SQL coder is ever called.',
    badgeAskFirst: 'Ask-first',
    badgeRag: 'RAG',
    layers: [
      { k: 'Input', items: ['Web interface or CLI', 'Conversational memory across turns'] },
      {
        k: 'Classify',
        items: [
          'Small helper classifies the user question',
          'Decides whether more detail is needed',
        ],
      },
      {
        k: 'Clarify loop',
        items: [
          'Asks a follow-up when the question is ambiguous',
          'Waits for the user instead of guessing',
        ],
        badge: 'Ask-first',
      },
      {
        k: 'Context',
        items: [
          'RAG: embedding, chunking, retrieving',
          'Human-written database dictionary injected by default',
        ],
        badge: 'RAG',
      },
      { k: 'SQL coder', items: ['Generates SQL only', 'Called after the question is clear'] },
      {
        k: 'Database',
        items: ['Executes the generated SQL', 'Returns rows for the selected scope'],
      },
      {
        k: 'Reasoner',
        items: ['Synthesises the final response', 'Explains the result in plain language'],
      },
    ],
    diagramCaption: 'System architecture',
    demoNote: 'Demo: the first vague question about error logs triggers a follow-up instead of SQL',
    lookingTitle: 'Looking back: what this design bet on',
    lessons: [
      {
        label: 'Design',
        t: 'Separate roles, not one prompt',
        d: 'Give classification, SQL generation and final synthesis to different models. The SQL coder only writes SQL, so clarification does not leak into query generation.',
      },
      {
        label: 'Context',
        t: 'Document meaning, not just the schema',
        d: 'A human-written dictionary gives each column its unit, example value and business explanation. Schema names alone cannot tell similar columns apart.',
      },
      {
        label: 'Platform',
        t: "Own the loop when the platform can't ask",
        d: "Dify's chatflow had no true agentic loop at the time. If the tool cannot pause and ask the user, the clarifying loop has to be built directly.",
      },
    ],
    evalNote:
      'Later I evaluated this design in single-turn use: retrieval was the only order-of-magnitude gain, and the ask-first advantage needs multi-turn to show.',
    evalLink: 'Read the evaluation ↗',
    endLabel: "That's the short version",
    endTitle: "Want the full build story? It's all written up",
    fullWriteUp: 'Full write-up ↓',
    paperChip: 'THE FULL WRITE-UP',
    contents: 'Contents',
    email: 'Email me',
    backToWork: 'Back to work',
  },
  'zh-cn': {
    back: '← 项目',
    meta: '案例研究 · 先问再查的 NL2SQL',
    title: 'NL2SQL Agent',
    sub: '一个自研的 agent：遇到含义模糊的提问，它会先停下来追问澄清，再生成 SQL——而不是像大多数 NL2SQL chatbot 那样直接靠猜。',
    tags: ['小分类器 + SQL coder + reasoner', 'RAG · 数据库字典', 'Web 界面 + CLI'],
    statsLabels: [
      'agent 中的专职角色',
      '数据库字典的核心字段',
      '要解决的根因',
      '交互入口：Web 与 CLI',
    ],
    chaptersLabel: '章节',
    problemTitle: '为什么 chatbot 宁愿猜，也不先问？',
    problemLead:
      '这个项目源自我 2024 年底第一次创业试水：当时我们想用 Dify 搭一套多智能体咨询系统。我把 Dify 摸了一遍，发现了一个核心限制：它并不支持真正的 agentic loop。Chatflow 可以画出丰富的节点和分支，但整条路径必须提前手工画好。',
    problemQuote: '模型并非凭空编造，它只是做了这套架构允许它做的唯一一件事。',
    askLabel: '问一个模糊的问题',
    questionsLabel: '示例问题',
    badLabel: '普通 chatbot',
    goodLabel: 'NL2SQL Agent',
    sampleNote: '示例来自 Dify chatflow 无法在运行时追问的限制',
    solutionTitle: '三个角色，一份人工写的数据库字典',
    solutionLead:
      '2025 年初，我认为最优解是自己手写一套最小化的 agent 架构：它带对话记忆，并能自行判断用户输入是否足以生成 SQL。',
    rolesLabel: '角色',
    roles: [
      {
        t: '小助手',
        snippet: 'classify("给我看错误日志")\n→ needs_clarification: true',
        d: '一个小助手只做两件简单的事：对用户的问题做分类，以及判断用户是否需要进一步澄清。它不负责写 SQL。',
      },
      {
        t: 'SQL coder',
        snippet:
          '-- 只有在问题澄清后才调用\nSELECT vehicle_id, AVG(stop_duration)\nFROM logs\nWHERE ...\nGROUP BY vehicle_id;',
        d: '一个只负责生成 SQL 的 coder。把职责收窄，避免澄清和查询生成混在一起。',
      },
      {
        t: 'Reasoner',
        snippet: 'result → reasoner(synthesise)\n→ 清晰的回答，而不是一堆原始行',
        d: '一个 reasoner 负责把查询结果综合成最终回复，让用户拿到的是解释，而不是裸数据。',
      },
      {
        t: '上下文工程',
        snippet: 'embed → chunk → retrieve\n+ 默认注入的数据库字典',
        d: '除了常规 RAG（embedding、chunking、retrieving），还要把一份人工撰写的数据库字典默认喂进 RAG 管线，让业务语义随 schema 一起传给模型。',
      },
    ],
    dictTitle: '数据库字典：把业务含义写下来',
    dictLead:
      '同一个数据库里可能有多个列名相似、但业务含义略有差异的字段，这是 LLM 自造答案的另一个来源。设计上的解法，是一份人工撰写的数据库字典，默认注入 RAG 管线。',
    columnsLabel: '示例字段',
    showOptional: '显示可选字段',
    dictCoreLabels: ['字段名', '数据类型', '数据单位', '示例值', '业务解释'],
    dictOptionalLabels: ['数据类别', '数据范围'],
    dictNote: '可选的类别与范围能把数据边界定义得更清楚，从而进一步提升表现。',
    dictColumns: [
      {
        name: 'stop_duration_sec',
        type: 'INTEGER',
        unit: '秒',
        example: '184',
        explanation: '车辆在检查点停下的时长（速度从 0 到重新移动），不含装卸时间。',
        category: '',
        range: '0 – 7,200 秒',
      },
      {
        name: 'idle_time_sec',
        type: 'INTEGER',
        unit: '秒',
        example: '62',
        explanation: '发动机运转但车辆静止的时长。',
        category: '',
        range: '0 – 3,600 秒',
      },
      {
        name: 'vehicle_type',
        type: 'TEXT',
        unit: '—',
        example: 'AT',
        explanation: '车辆类型：AT = 自动导引车（automated transfer vehicle），MT = 手动车辆。',
        category: 'AT / MT',
        range: '',
      },
    ],
    architectureTitle: '围绕数据库的最小 agent 循环',
    architectureLead:
      '这个 agent 同时支持 Web 界面和 CLI。除了核心工作流，它也支持一般的探索式交互。',
    sysLoop: '追问会先把问题交还给用户；在澄清之前，不会调用 SQL coder。',
    badgeAskFirst: '先问',
    badgeRag: 'RAG',
    layers: [
      { k: '输入', items: ['Web 界面或 CLI', '跨轮次的对话记忆'] },
      { k: '分类', items: ['小助手对用户问题做分类', '判断信息是否足够'] },
      { k: '澄清循环', items: ['问题模糊时先追问', '等待用户回答，而不是猜测'], badge: '先问' },
      {
        k: '上下文',
        items: ['RAG：embedding、chunking、retrieving', '默认注入人工撰写的数据库字典'],
        badge: 'RAG',
      },
      { k: 'SQL coder', items: ['只负责生成 SQL', '在问题澄清后被调用'] },
      { k: '数据库', items: ['执行生成的 SQL', '按选定的范围返回结果'] },
      { k: 'Reasoner', items: ['综合出最终回复', '用自然语言解释查询结果'] },
    ],
    diagramCaption: '系统架构',
    demoNote: '演示：第一个关于错误日志的模糊问题，agent 没有生成 SQL，而是先追问澄清',
    lookingTitle: '回望：这个设计押注了什么',
    lessons: [
      {
        label: '设计',
        t: '拆分角色，而不是一个大 prompt',
        d: '把问题分类、SQL 生成和最终回复交给不同的模型。SQL coder 只负责写 SQL，澄清与查询生成互不干扰。',
      },
      {
        label: '上下文',
        t: '写清楚业务含义，而不只是 schema',
        d: '人工撰写的数据库字典为每个字段补充单位、示例值和业务解释。只靠列名，无法区分含义相近的字段。',
      },
      {
        label: '平台',
        t: '平台无法追问时，就自己掌握循环',
        d: '当时的 Dify chatflow 没有真正的 agentic loop。如果工具不能停下来问用户，澄清循环就必须自己实现。',
      },
    ],
    evalNote:
      '后来我用单轮评测检验了这个设计：检索是唯一的数量级提升，而「先问」的优势需要多轮交互才能体现。',
    evalLink: '阅读评测文章 ↗',
    endLabel: '简要版就到这里',
    endTitle: '想看完整的构建过程？已经全部写下来了',
    fullWriteUp: '阅读完整文章 ↓',
    paperChip: '完整长文',
    contents: '目录',
    email: '发邮件',
    backToWork: '返回作品',
  },
} satisfies Record<Lang, object>;

export type Nl2sqlCaseStudyCopy = (typeof nl2sqlCaseStudyCopy)[Lang];
