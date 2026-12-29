import { useState } from 'react';

const MODELS = [
  { name: 'Qwen3-Coder', values: [6.9, 43.8, 54.8] },
  { name: 'DeepSeek-V3', values: [9.6, 53.4, 56.2] },
  { name: 'DS-Flash', values: [32.9, 54.8, 54.8] },
];

const SERIES = [
  { key: 'direct', color: '#8fa3ab', en: 'direct', zh: 'direct' },
  { key: 'direct+rag', color: '#9ed0ff', en: 'direct+rag', zh: 'direct+rag' },
  { key: 'harness', color: '#f4f7f6', en: 'harness', zh: 'harness' },
];

export default function EvaluationChart({ lang = 'en' }) {
  const [active, setActive] = useState(null);
  const isZh = lang === 'zh-cn';

  const W = 520;
  const H = 240;
  const pad = { top: 24, right: 18, bottom: 38, left: 42 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;
  const maxVal = 65;
  const ticks = [0, 20, 40, 60];
  const groupW = plotW / MODELS.length;
  const barW = 28;
  const barGap = 8;
  const clusterW = barW * 3 + barGap * 2;

  const yPos = (val) => pad.top + plotH - (val / maxVal) * plotH;

  return (
    <div className="chart-card glass">
      <div className="chart-copy">
        <p className="kicker">{isZh ? 'NL2SQL 评测 · EX' : 'NL2SQL EVAL · EX'}</p>
        <h3>
          {isZh
            ? '检索是唯一的数量级增益'
            : 'Retrieval is the only order-of-magnitude gain'}
        </h3>
        <p>
          {isZh
            ? '3 个模型 × 3 套系统，共 90 条单轮测试。点击图例可高亮对比单个系统。'
            : 'Three models × three systems across 90 single-turn cases. Toggle a series to isolate it.'}
        </p>
      </div>

      <div className="chart-panel">
        <div
          className="chart-controls"
          role="group"
          aria-label={isZh ? '切换高亮系统' : 'Highlight system series'}
        >
          {SERIES.map((s) => {
            const pressed = active === s.key;
            return (
              <button
                type="button"
                key={s.key}
                className="series-toggle"
                aria-pressed={pressed}
                onClick={() => setActive(pressed ? null : s.key)}
              >
                <i style={{ background: s.color }} />
                {isZh ? s.zh : s.en}
              </button>
            );
          })}
        </div>

        <svg
          className="chart-svg"
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={
            isZh
              ? '按模型对比 SQL 执行匹配率 EX'
              : 'SQL execution match EX across three models and three systems'
          }
        >
          {ticks.map((tick) => (
            <g key={tick}>
              <line
                x1={pad.left}
                x2={W - pad.right}
                y1={yPos(tick)}
                y2={yPos(tick)}
                stroke="rgba(255,255,255,0.14)"
                strokeDasharray={tick === 0 ? undefined : '3 4'}
              />
              <text
                x={pad.left - 8}
                y={yPos(tick) + 4}
                textAnchor="end"
                fill="rgba(226,238,242,0.68)"
                fontSize="10"
                fontFamily="Geist Mono, monospace"
              >
                {tick}%
              </text>
            </g>
          ))}

          {MODELS.map((model, mi) => {
            const gx = pad.left + mi * groupW + (groupW - clusterW) / 2;
            return (
              <g key={model.name}>
                {model.values.map((val, si) => {
                  const series = SERIES[si];
                  const isDim = active !== null && active !== series.key;
                  const x = gx + si * (barW + barGap);
                  const y = yPos(val);
                  const h = pad.top + plotH - y;
                  return (
                    <g
                      key={series.key}
                      className={`bar-group${isDim ? ' is-dim' : ''}`}
                    >
                      <rect
                        x={x}
                        y={y}
                        width={barW}
                        height={Math.max(2, h)}
                        rx="5"
                        fill={series.color}
                      />
                      <text
                        x={x + barW / 2}
                        y={y - 6}
                        textAnchor="middle"
                        fill="rgba(245,250,252,0.9)"
                        fontSize="10"
                        fontFamily="Geist Mono, monospace"
                      >
                        {val}
                      </text>
                    </g>
                  );
                })}
                <text
                  x={pad.left + mi * groupW + groupW / 2}
                  y={H - 12}
                  textAnchor="middle"
                  fill="rgba(235,244,247,0.88)"
                  fontSize="11"
                  fontFamily="Geist Mono, monospace"
                >
                  {model.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
