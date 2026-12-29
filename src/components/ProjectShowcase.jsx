import { useEffect, useRef, useState } from 'react';

const PROJECT_DATA = {
  nl2sql: {
    id: 'nl2sql',
    stageLabel: 'nl2sql_agent',
    title: 'NL2SQL Agent',
    image: '/img/nl2sql/cover.png',
    github: 'https://github.com/xifanz42/nl2sql_agent',
    next: 'leadx',
    en: {
      eyebrow: 'Agent engineering · Personal project',
      period: '2025 – now · Python, RAG',
      cardSummary:
        'An agent that asks for clarification before querying when a request is ambiguous. Exploring agent design, evaluation and controlled execution.',
      modalSummary:
        'Most NL2SQL chatbots guess at ambiguous requests. This one pauses and asks before it writes SQL.',
      notes: [
        'Started because a hand-drawn chatflow could not decide at runtime whether it had enough information to act. A chatbot that cannot pause has one option: guess.',
        'Three roles: a small helper that classifies the question and decides if it needs clarifying, a coder that only writes SQL, and a reasoner for the final answer.',
        'A human-written database dictionary (field, type, unit, examples, business meaning) fed into retrieval by default, for columns with similar names but different meanings.',
        'Web interface and CLI, open source on GitHub.',
      ],
      href: '/work/nl2sql/',
      asksFirst: 'ASKS FIRST',
      turns: [
        { role: 'user', text: 'Show me the error logs' },
        { role: 'agent', text: 'General error logs, or logs for a specific vehicle?' },
        { role: 'user', text: 'A specific vehicle' },
        { role: 'agent', text: 'Which vehicle, and over what time range?' },
      ],
    },
    'zh-cn': {
      eyebrow: 'Agent 工程 · 个人项目',
      period: '2025 – 至今 · Python、RAG',
      cardSummary:
        '一个在问题含糊时先追问澄清、再生成查询的 Agent。探索 Agent 设计、评测与可控执行。',
      modalSummary:
        '大多数 NL2SQL 聊天机器人会猜测含糊的问题。这个 Agent 会先停下来澄清，再生成 SQL。',
      notes: [
        '项目源于一个实际问题：手绘的聊天流程无法在运行时判断信息是否足够。不能暂停的聊天机器人只剩下一种选择：猜。',
        '系统分为三个角色：判断是否需要澄清的小助手、只负责生成 SQL 的 coder，以及负责最终回答的 reasoner。',
        '将人工编写的数据库词典（字段、类型、单位、示例和业务含义）默认用于检索，帮助区分名称相近但含义不同的字段。',
        '提供 Web 界面与 CLI，并在 GitHub 开源。',
      ],
      href: '/zh-cn/work/nl2sql/',
      asksFirst: '先追问',
      turns: [
        { role: 'user', text: '帮我查一下 error logs' },
        { role: 'agent', text: '你找的是通用错误日志，还是特定车辆的日志？' },
        { role: 'user', text: '某台特定车辆的' },
        { role: 'agent', text: '请问是哪台车，以及什么时间范围？' },
      ],
    },
  },
  leadx: {
    id: 'leadx',
    stageLabel: 'leadx',
    title: 'LeadX',
    image: '/img/leadx/demo-cover.png',
    github: null,
    next: 'nl2sql',
    en: {
      eyebrow: 'Data product · Startup project',
      period: '2025.09 – 2026.04 · PostgreSQL, Next.js',
      cardSummary:
        'A Web3 compliance intelligence and lead research SaaS, built with a startup team across product, data and software.',
      modalSummary:
        'Compliance-anchored company intelligence for the sell side of Web3 compliance, validated with real paying B2B customers.',
      notes: [
        'Company profiles anchored on Hong Kong SFC-licensed institutions, with license status and sanctions matches in one place.',
        'An entity relationship graph of parents, subsidiaries and investors, with weights inherited by license relevance.',
        'Deterministic UUIDv5 keys for cross-source entity resolution, and trial-lead distribution moved into the database.',
        '53 migrations, 30 tables, 24 RPCs, 50+ row-level security policies. 12,388 license records, 732 real user actions, 31 companies delivered.',
      ],
      href: '/work/leadx/',
      nodes: {
        parent: 'Parent',
        investor: 'Investor',
        sub1: 'Subsidiary',
        sub2: 'Subsidiary',
        hub: 'SFC licensed',
      },
      metrics: [
        { target: 12388, label: 'license records' },
        { target: 732, label: 'real user actions' },
        { target: 31, label: 'companies delivered' },
        { target: 30, label: 'tables with RLS' },
      ],
    },
    'zh-cn': {
      eyebrow: '数据产品 · 初创团队项目',
      period: '2025.09 – 2026.04 · PostgreSQL、Next.js',
      cardSummary: '面向 Web3 合规场景的情报与线索 SaaS，与初创团队共同交付产品、数据与全栈工程。',
      modalSummary: '面向 Web3 合规卖方的公司情报产品，并通过真实付费 B2B 客户验证。',
      notes: [
        '围绕香港证监会持牌机构整理公司档案，在一处查看牌照状态与制裁匹配信息。',
        '构建母公司、子公司与投资方之间的实体关系图，并按牌照相关性继承权重。',
        '使用确定性的 UUIDv5 键进行跨来源实体解析，并将试用线索分发迁入数据库。',
        '53 次迁移、30 张表、24 个 RPC、50 多条行级安全策略；12,388 条牌照数据、732 次真实用户操作、交付 31 家公司。',
      ],
      href: '/zh-cn/work/leadx/',
      nodes: {
        parent: '母公司',
        investor: '投资方',
        sub1: '子公司',
        sub2: '子公司',
        hub: 'SFC 持牌',
      },
      metrics: [
        { target: 12388, label: '牌照数据记录' },
        { target: 732, label: '真实用户操作' },
        { target: 31, label: '交付公司数' },
        { target: 30, label: '启用 RLS 表数' },
      ],
    },
  },
};

function Nl2SqlStage({ data }) {
  const ref = useRef(null);
  const [step, setStep] = useState(5);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setStep(5);
      return;
    }
    let timers = [];
    let started = false;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true;
          setStep(1);
          timers = [
            setTimeout(() => setStep(2), 550),
            setTimeout(() => setStep(3), 1200),
            setTimeout(() => setStep(4), 1750),
            setTimeout(() => setStep(5), 2350),
          ];
        }
      },
      { threshold: 0.25 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => {
      obs.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div className="chat-stage" ref={ref} aria-hidden="true">
      {data.turns.map((turn, idx) => (
        <p key={turn.text} className={`bubble ${turn.role}${step >= idx + 1 ? ' is-shown' : ''}`}>
          {turn.role === 'agent' && <span className="bubble-tag">{data.asksFirst}</span>}
          {turn.text}
        </p>
      ))}
      <pre className={`sql-box${step >= 5 ? ' is-shown' : ''}`}>
        <code>
          <span className="sql-kw">SELECT</span> * <span className="sql-kw">FROM</span> error_logs
          {'\n'}
          <span className="sql-kw">WHERE</span> vehicle_id = $1{'\n'}
          {'  '}
          <span className="sql-kw">AND</span> logged_at <span className="sql-kw">BETWEEN</span> $2{' '}
          <span className="sql-kw">AND</span> $3;
        </code>
      </pre>
    </div>
  );
}

function LeadXStage({ data }) {
  const ref = useRef(null);
  const [values, setValues] = useState(data.metrics.map((m) => m.target));

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setValues(data.metrics.map((m) => m.target));
      return;
    }
    let started = false;
    let raf = 0;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true;
          const start = performance.now();
          const duration = 1100;
          const tick = (now) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setValues(data.metrics.map((m) => Math.round(m.target * eased)));
            if (p < 1) raf = requestAnimationFrame(tick);
          };
          raf = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.25 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [data.metrics]);

  return (
    <div className="leadx-stage" ref={ref} aria-hidden="true">
      <svg className="entity-graph" viewBox="0 0 380 170" role="presentation">
        <line className="edge" x1="88" y1="36" x2="190" y2="85" />
        <line className="edge" x1="292" y1="36" x2="190" y2="85" />
        <line className="edge" x1="88" y1="134" x2="190" y2="85" />
        <line className="edge" x1="292" y1="134" x2="190" y2="85" />

        <rect className="node-pill" x="34" y="18" width="108" height="32" rx="16" />
        <text className="node-text" x="88" y="38" textAnchor="middle">
          {data.nodes.parent}
        </text>

        <rect className="node-pill" x="238" y="18" width="108" height="32" rx="16" />
        <text className="node-text" x="292" y="38" textAnchor="middle">
          {data.nodes.investor}
        </text>

        <rect className="node-pill" x="30" y="118" width="116" height="32" rx="16" />
        <text className="node-text" x="88" y="138" textAnchor="middle">
          {data.nodes.sub1}
        </text>

        <rect className="node-pill" x="234" y="118" width="116" height="32" rx="16" />
        <text className="node-text" x="292" y="138" textAnchor="middle">
          {data.nodes.sub2}
        </text>

        <rect
          className="pulse"
          x="116"
          y="61"
          width="148"
          height="48"
          rx="24"
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.4"
        />
        <rect className="hub-pill" x="122" y="65" width="136" height="40" rx="20" />
        <text className="hub-text" x="190" y="89" textAnchor="middle">
          {data.nodes.hub}
        </text>
      </svg>

      <div className="metric-grid">
        {data.metrics.map((metric, i) => (
          <div className="metric-item" key={metric.label}>
            <strong>{values[i].toLocaleString('en-US')}</strong>
            <span>{metric.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProjectShowcase({ lang = 'en' }) {
  const [openId, setOpenId] = useState(null);
  const openerRef = useRef(null);
  const dialogRef = useRef(null);
  const isZh = lang === 'zh-cn';

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (openId && !dialog.open) dialog.showModal();
    if (!openId && dialog.open) dialog.close();
  }, [openId]);

  const close = () => {
    setOpenId(null);
    requestAnimationFrame(() => openerRef.current?.focus());
  };

  const activeProject = openId ? PROJECT_DATA[openId] : null;
  const activeCopy = activeProject ? activeProject[lang] : null;
  const nextProject = activeProject ? PROJECT_DATA[activeProject.next] : null;

  return (
    <>
      <div className="project-grid">
        {['nl2sql', 'leadx'].map((id) => {
          const item = PROJECT_DATA[id];
          const copy = item[lang];
          return (
            <button
              type="button"
              className="project-card glass"
              key={id}
              onClick={(e) => {
                openerRef.current = e.currentTarget;
                setOpenId(id);
              }}
              aria-label={isZh ? `查看 ${item.title} 详情` : `Inspect ${item.title}`}
            >
              <div className="stage">
                <div className="stage-top">
                  <span className="stage-label">{item.stageLabel}</span>
                  <span className="stage-plus" aria-hidden="true">
                    +
                  </span>
                </div>
                {id === 'nl2sql' ? <Nl2SqlStage data={copy} /> : <LeadXStage data={copy} />}
              </div>
              <div className="project-copy">
                <p className="kicker">{copy.eyebrow}</p>
                <h3>{item.title}</h3>
                <p>{copy.cardSummary}</p>
              </div>
            </button>
          );
        })}
      </div>

      <dialog
        className="sheet"
        ref={dialogRef}
        aria-labelledby="sheet-title"
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
      >
        {activeProject && activeCopy && (
          <div className="sheet-inner">
            <button
              type="button"
              className="sheet-close"
              onClick={close}
              aria-label={isZh ? '关闭弹窗' : 'Close dialog'}
            >
              ×
            </button>
            <p className="kicker">{activeCopy.eyebrow}</p>
            <h2 id="sheet-title">{activeProject.title}</h2>
            <p className="sheet-period">{activeCopy.period}</p>
            <img
              className="sheet-image"
              src={activeProject.image}
              alt={`${activeProject.title} preview`}
            />
            <div className="sheet-grid">
              <p className="sheet-summary">{activeCopy.modalSummary}</p>
              <ul className="sheet-notes">
                {activeCopy.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
            <div className="sheet-actions">
              <a className="pill-btn primary" href={activeCopy.href}>
                {isZh ? '阅读项目案例 ↗' : 'Read the case study ↗'}
              </a>
              {activeProject.github && (
                <a
                  className="pill-btn"
                  href={activeProject.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>
              )}
              <button
                type="button"
                className="pill-btn sheet-next"
                onClick={() => setOpenId(activeProject.next)}
              >
                {isZh ? `下一个：${nextProject.title} →` : `Next: ${nextProject.title} →`}
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
