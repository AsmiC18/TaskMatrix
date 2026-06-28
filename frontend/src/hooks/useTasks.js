import { useState, useEffect, useCallback } from 'react';

const BASE_URL = import.meta.env.VITE_API_URL;

function useTasks(filters = {}) {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, completed: 0, pending: 0, highPriority: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const buildQuery = useCallback((f) => {
    const params = new URLSearchParams();
    if (f.status && f.status !== 'all') params.append('status', f.status);
    if (f.priority && f.priority !== 'all') params.append('priority', f.priority);
    if (f.sort) params.append('sort', f.sort);
    return params.toString();
  }, []);

  const fetchTasks = useCallback(async (f = {}) => {
    try {
      setLoading(true);
      const qs = buildQuery(f);
      const res = await fetch(`${BASE_URL}/tasks${qs ? '?' + qs : ''}`);
      if (!res.ok) throw new Error('Failed to load tasks');
      const data = await res.json();
      setTasks(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [buildQuery]);

  const fetchStats = useCallback(async () => {
    try {
      const res = await fetch(`${BASE_URL}/stats`);
      if (!res.ok) return;
      const data = await res.json();
      setStats(data);
    } catch (_) {}
  }, []);

  useEffect(() => {
    fetchTasks(filters);
    fetchStats();
  }, [filters.status, filters.priority, filters.sort]);

  const refreshAll = useCallback(async (f) => {
    await fetchTasks(f);
    await fetchStats();
  }, [fetchTasks, fetchStats]);

  const addTask = useCallback(async (taskData) => {
    const res = await fetch(`${BASE_URL}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(taskData),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to create task');
    setTasks((prev) => [data, ...prev]);
    setStats((s) => ({ ...s, total: s.total + 1, pending: s.pending + 1, highPriority: taskData.priority === 'high' ? s.highPriority + 1 : s.highPriority }));
    return data;
  }, []);

  const updateTask = useCallback(async (id, updates) => {
    const res = await fetch(`${BASE_URL}/tasks/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to update task');
    setTasks((prev) => prev.map((t) => (t._id === id ? data : t)));
    fetchStats();
    return data;
  }, [fetchStats]);

  const toggleTask = useCallback(async (id) => {
    const res = await fetch(`${BASE_URL}/tasks/${id}/toggle`, { method: 'PATCH' });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to toggle task');
    setTasks((prev) => prev.map((t) => (t._id === id ? data : t)));
    setStats((s) => ({
      ...s,
      completed: data.completed ? s.completed + 1 : s.completed - 1,
      pending: data.completed ? s.pending - 1 : s.pending + 1,
    }));
    return data;
  }, []);

  const deleteTask = useCallback(async (id) => {
    const task = tasks.find((t) => t._id === id);
    const res = await fetch(`${BASE_URL}/tasks/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to delete task');
    setTasks((prev) => prev.filter((t) => t._id !== id));
    setStats((s) => ({
      ...s,
      total: s.total - 1,
      completed: task?.completed ? s.completed - 1 : s.completed,
      pending: !task?.completed ? s.pending - 1 : s.pending,
      highPriority: (task?.priority === 'high' && !task?.completed) ? s.highPriority - 1 : s.highPriority,
    }));
  }, [tasks]);

  return { tasks, stats, loading, error, addTask, updateTask, toggleTask, deleteTask, refreshAll };
}

export default useTasks;
