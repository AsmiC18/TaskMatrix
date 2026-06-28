function formatDate(dateStr) {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function isDueSoon(dateStr) {
  if (!dateStr) return false;
  const diff = (new Date(dateStr) - new Date()) / (1000 * 60 * 60 * 24);
  return diff >= 0 && diff <= 2;
}

function isOverdue(dateStr) {
  if (!dateStr) return false;
  return new Date(dateStr) < new Date();
}

function TaskCard({ task, onToggle, onEdit, onDelete }) {
  const overdue = !task.completed && isOverdue(task.dueDate);
  const dueSoon = !task.completed && !overdue && isDueSoon(task.dueDate);

  return (
    <div className={`task-card ${task.completed ? 'done' : ''} p-${task.priority}`}>
      <button
        className={`checkbox ${task.completed ? 'checked' : ''}`}
        onClick={() => onToggle(task._id)}
        aria-label={task.completed ? 'mark incomplete' : 'mark complete'}
      >
        {task.completed && (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 6l3 3 5-5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>

      <div className="task-body">
        <p className={`task-title ${task.completed ? 'strikethrough' : ''}`}>
          {task.title}
        </p>

        {task.description && <p className="task-desc">{task.description}</p>}

        <div className="task-meta">
          <span className={`priority-badge ${task.priority}`}>
            {task.priority}
          </span>

          {task.dueDate && (
            <span className={`due-date ${overdue ? 'overdue' : dueSoon ? 'due-soon' : ''}`}>
              {overdue ? 'overdue - ' : dueSoon ? 'due soon - ' : ''}{formatDate(task.dueDate)}
            </span>
          )}
        </div>
      </div>

      <div className="task-actions">
        <button className="icon-btn" onClick={() => onEdit(task)} aria-label="edit task">
          edit
        </button>
        <button className="icon-btn delete" onClick={() => onDelete(task._id)} aria-label="delete task">
          del
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
