import { useEffect, useState } from 'react';
import api from '../api/axios';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', priority: 'medium', due_date: '' });
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/tasks?project_id=${id}`).then(({ data }) => setTasks(data));
  }, [id]);

  const createTask = async () => {
    if (!form.title) return alert('Title required');
    const { data } = await api.post('/tasks', { ...form, project_id: id });
    setTasks([...tasks, data]);
    setForm({ title: '', description: '', priority: 'medium', due_date: '' });
  };

  const updateStatus = async (taskId, status) => {
    const { data } = await api.patch(`/tasks/${taskId}`, { status });
    setTasks(tasks.map(t => t.id === taskId ? data : t));
  };

  const deleteTask = async (taskId) => {
    await api.delete(`/tasks/${taskId}`);
    setTasks(tasks.filter(t => t.id !== taskId));
  };

  const isOverdue = (due_date, status) => {
    return due_date && new Date(due_date) < new Date() && status !== 'done';
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-blue-600 text-white p-4 flex justify-between">
        <h1 className="text-xl font-bold">Task Manager</h1>
        <button onClick={() => navigate('/projects')} className="hover:underline">Back to Projects</button>
      </nav>
      <div className="p-8">
        <h2 className="text-2xl font-bold mb-6">Tasks</h2>
        <div className="bg-white p-4 rounded shadow mb-6">
          <h3 className="font-bold mb-3">Create New Task</h3>
          <input className="w-full border p-2 rounded mb-2"
            placeholder="Task Title"
            value={form.title}
            onChange={e => setForm({...form, title: e.target.value})} />
          <input className="w-full border p-2 rounded mb-2"
            placeholder="Description"
            value={form.description}
            onChange={e => setForm({...form, description: e.target.value})} />
          <select className="w-full border p-2 rounded mb-2"
            value={form.priority}
            onChange={e => setForm({...form, priority: e.target.value})}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <input className="w-full border p-2 rounded mb-2"
            type="date"
            value={form.due_date}
            onChange={e => setForm({...form, due_date: e.target.value})} />
          <button onClick={createTask}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Create Task
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {tasks.map(t => (
            <div key={t.id}
              className={`bg-white p-4 rounded shadow ${isOverdue(t.due_date, t.status) ? 'border-l-4 border-red-500' : ''}`}>
              <h3 className="font-bold">{t.title}</h3>
              <p className="text-gray-600 text-sm">{t.description}</p>
              <p className="text-sm mt-1">Priority: <span className="font-semibold">{t.priority}</span></p>
              <p className="text-sm">Due: {t.due_date?.split('T')[0]}</p>
              {isOverdue(t.due_date, t.status) && <p className="text-red-500 text-sm font-bold">Overdue!</p>}
              <select className="w-full border p-1 rounded mt-2"
                value={t.status}
                onChange={e => updateStatus(t.id, e.target.value)}>
                <option value="todo">Todo</option>
                <option value="in_progress">In Progress</option>
                <option value="done">Done</option>
              </select>
              {user?.role === 'admin' && (
                <button onClick={() => deleteTask(t.id)}
                  className="mt-2 bg-red-500 text-white px-3 py-1 rounded w-full hover:bg-red-600">
                  Delete
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}