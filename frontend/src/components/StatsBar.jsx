function StatsBar({ stats }) {
  const pct = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <div className="stats-bar">
      <div className="stat-card accent">
        <div className="value">{stats.total}</div>
        <div className="label">total</div>
      </div>
      <div className="stat-card warning">
        <div className="value">{stats.pending}</div>
        <div className="label">pending</div>
      </div>
      <div className="stat-card success">
        <div className="value">{stats.completed}</div>
        <div className="label">completed</div>
      </div>
      <div className="stat-card danger">
        <div className="value">{stats.highPriority}</div>
        <div className="label">high priority</div>
      </div>
      <div className="progress-box">
        <div className="progress-label">
          <span>overall progress</span>
          <span>{pct}%</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
      </div>
    </div>
  );
}

export default StatsBar;
