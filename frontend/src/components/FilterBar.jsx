function FilterBar({ filters, onChange }) {
  const update = (key, value) => onChange({ ...filters, [key]: value });

  return (
    <div className="filter-bar">
      <div className="filter-group">
        <label>status</label>
        <div className="pills">
          {['all', 'pending', 'completed'].map((s) => (
            <button
              key={s}
              className={`pill ${filters.status === s ? 'active' : ''}`}
              onClick={() => update('status', s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <label>priority</label>
        <div className="pills">
          {['all', 'high', 'medium', 'low'].map((p) => (
            <button
              key={p}
              className={`pill p-${p} ${filters.priority === p ? 'active' : ''}`}
              onClick={() => update('priority', p)}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <label>sort</label>
        <select
          className="filter-select"
          value={filters.sort}
          onChange={(e) => update('sort', e.target.value)}
        >
          <option value="newest">newest first</option>
          <option value="oldest">oldest first</option>
          <option value="priority">by priority</option>
        </select>
      </div>
    </div>
  );
}

export default FilterBar;
