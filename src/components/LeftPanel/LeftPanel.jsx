import { useState, useMemo } from 'react';
import './LeftPanel.css';

const ITEMS_PER_PAGE = 12;

function LeftPanel({ reports, selectedReport, onSelect, onAdd }) {
  const [search, setSearch]           = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return q ? reports.filter(r => r.title.toLowerCase().includes(q)) : reports;
  }, [reports, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const safePage   = Math.min(currentPage, totalPages);

  const paginated = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filtered.slice(start, start + ITEMS_PER_PAGE);
  }, [filtered, safePage]);

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  const getPages = () => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    const pages = [1];
    if (safePage > 3) pages.push('…');
    for (let i = Math.max(2, safePage - 1); i <= Math.min(totalPages - 1, safePage + 1); i++) {
      pages.push(i);
    }
    if (safePage < totalPages - 2) pages.push('…');
    pages.push(totalPages);
    return pages;
  };

  return (
    <aside className="lp">
      <div className="lp__header">
        <p className="lp__heading">Select Report Dashboard</p>
        <div className="lp__controls">
          <input
            className="lp__search"
            type="text"
            placeholder="Search reports..."
            value={search}
            onChange={handleSearch}
          />
          <button className="lp__add" onClick={onAdd}>+ ADD</button>
        </div>
      </div>

      <div className="lp__list">
        {paginated.length === 0 ? (
          <p className="lp__empty">No reports found</p>
        ) : (
          paginated.map((report) => {
            const isSelected = selectedReport?.id === report.id;
            return (
              <div
                key={report.id}
                className={`lp__item ${isSelected ? 'lp__item--active' : ''}`}
                onClick={() => onSelect(report)}
              >
                <span className="lp__item-icon">{isSelected ? '✓' : '○'}</span>
                <div className="lp__item-text">
                  <span className="lp__item-title">{report.title}</span>
                  <span className="lp__item-sub">{report.subtitle}</span>
                </div>
              </div>
            );
          })
        )}
      </div>

      {totalPages > 1 && (
        <div className="lp__pagination">
          <button
            className="lp__pg-btn"
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={safePage === 1}
          >‹</button>

          {getPages().map((page, idx) =>
            page === '…'
              ? <span key={`e${idx}`} className="lp__pg-ellipsis">…</span>
              : (
                <button
                  key={page}
                  className={`lp__pg-btn ${safePage === page ? 'lp__pg-btn--active' : ''}`}
                  onClick={() => setCurrentPage(page)}
                >{page}</button>
              )
          )}

          <button
            className="lp__pg-btn"
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={safePage === totalPages}
          >›</button>
        </div>
      )}
    </aside>
  );
}

export default LeftPanel;
