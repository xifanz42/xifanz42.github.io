import { useEffect, useMemo, useState } from 'react';

export default function SearchBox({ lang = 'en', indexUrl = '/index.json' }) {
  const isZh = lang === 'zh-cn';
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    let alive = true;
    fetch(indexUrl)
      .then((res) => res.json())
      .then((data) => {
        if (!alive) return;
        setItems(Array.isArray(data) ? data : []);
        setStatus('ready');
      })
      .catch(() => {
        if (alive) setStatus('error');
      });
    return () => {
      alive = false;
    };
  }, [indexUrl]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    const terms = q.split(/\s+/).filter(Boolean);
    return items.filter((item) => {
      const hay = [
        item.title,
        item.summary,
        item.section,
        ...(item.tags || []),
        ...(item.categories || []),
        item.content || '',
      ]
        .join(' ')
        .toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }, [items, query]);

  return (
    <div className="search-panel glass">
      <div className="search-input-wrap">
        <input
          type="search"
          className="search-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            isZh
              ? '搜索文章、项目、标签或关键词...'
              : 'Search articles, projects, tags, or keywords...'
          }
          aria-label={isZh ? '站内搜索' : 'Search site'}
          autoFocus
        />
      </div>

      {status === 'loading' && (
        <p className="search-meta">{isZh ? '正在加载索引...' : 'Loading search index...'}</p>
      )}
      {status === 'error' && (
        <p className="search-meta">{isZh ? '索引加载失败。' : 'Failed to load search index.'}</p>
      )}
      {status === 'ready' && (
        <p className="search-meta">
          {isZh
            ? `找到 ${filtered.length} 条结果（共 ${items.length} 条）`
            : `${filtered.length} result${filtered.length === 1 ? '' : 's'} of ${items.length}`}
        </p>
      )}

      <div className="search-results">
        {filtered.map((item) => (
          <a className="search-result" key={item.permalink} href={item.permalink}>
            <span className="kicker">
              {item.section}
              {item.date ? ` · ${item.date}` : ''}
            </span>
            <h3>{item.title}</h3>
            {item.summary && <p>{item.summary}</p>}
          </a>
        ))}
        {status === 'ready' && filtered.length === 0 && (
          <p className="search-meta">
            {isZh
              ? '没有找到匹配的内容，试试其他关键词。'
              : 'No matches found. Try another keyword.'}
          </p>
        )}
      </div>
    </div>
  );
}
