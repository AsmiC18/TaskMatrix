import { useState } from 'react';
import useTasks from '../hooks/useTasks.js';
import useToast from '../hooks/useToast.js';
import TaskForm from '../components/TaskForm.jsx';
import TaskList from '../components/TaskList.jsx';
import FilterBar from '../components/FilterBar.jsx';
import StatsBar from '../components/StatsBar.jsx';
import ToastContainer from '../components/ToastContainer.jsx';

const DEFAULT_FILTERS = { status: 'all', priority: 'all', sort: 'newest' };

function TasksPage() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [editTask, setEditTask] = useState(null);

  const { tasks, stats, loading, error, addTask, updateTask, toggleTask, deleteTask } =
    useTasks(filters);

  const { toasts, toast } = useToast();

  const handleAdd = async (data) => {
    await addTask(data);
    toast.success('task added');
  };

  const handleUpdate = async (data) => {
    await updateTask(editTask._id, data);
    setEditTask(null);
    toast.success('task updated');
  };

  const handleToggle = async (id) => {
    const task = tasks.find((t) => t._id === id);
    await toggleTask(id);
    toast.info(task?.completed ? 'marked as pending' : 'marked as complete');
  };

  const handleDelete = async (id) => {
    if (!window.confirm('delete this task?')) return;
    await deleteTask(id);
    toast.error('task deleted');
  };

  return (
    <div>
      <div className="header">
        <h1>Task Matrix</h1>
      </div>

      <div className="main">
        <StatsBar stats={stats} />

        <TaskForm
          onSubmit={editTask ? handleUpdate : handleAdd}
          editTask={editTask}
          onCancelEdit={() => setEditTask(null)}
        />

        {error && (
          <div className="error-banner">
            {error}
          </div>
        )}

        <FilterBar filters={filters} onChange={setFilters} />

        <TaskList
          tasks={tasks}
          loading={loading}
          onToggle={handleToggle}
          onEdit={setEditTask}
          onDelete={handleDelete}
        />
      </div>

      <ToastContainer toasts={toasts} />
    </div>
  );
}

export default TasksPage;
