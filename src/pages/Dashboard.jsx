import { useEffect, useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const [stats, setStats] = useState({});
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/tasks/dashboard').then(({ data }) => setStats(data));
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-blue-600 text-white p-4 flex justify-between">
        <h1 className="text-xl font-bold">Task Manager</h1>
        <div className="flex gap-4">
          <button onClick={() => navigate('/projects')} className="hover:underline">Projects</button>
          <span>{user?.name} ({user?.role})</span>
          <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded">Logout</button>
        </div>
      </nav>
      <div className="p-8">
        <h2 className="text-2xl font-bold mb-6">Dashboard</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-6 rounded shadow text-center">
            <p className="text-3xl font-bold text-blue-500">{stats.my_tasks || 0}</p>
            <p className="text-gray-600">My Tasks</p>
          </div>
          <div className="bg-white p-6 rounded shadow text-center">
            <p className="text-3xl font-bold text-yellow-500">{stats.todo || 0}</p>
            <p className="text-gray-600">Todo</p>
          </div>
          <div className="bg-white p-6 rounded shadow text-center">
            <p className="text-3xl font-bold text-green-500">{stats.in_progress || 0}</p>
            <p className="text-gray-600">In Progress</p>
          </div>
          <div className="bg-white p-6 rounded shadow text-center">
            <p className="text-3xl font-bold text-red-500">{stats.overdue || 0}</p>
            <p className="text-gray-600">Overdue</p>
          </div>
        </div>
      </div>
    </div>
  );
}