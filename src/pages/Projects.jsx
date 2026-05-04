import { useEffect, useState } from 'react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/projects').then(({ data }) => setProjects(data));
  }, []);

  const createProject = async () => {
    if (!name) return alert('Name required');
    const { data } = await api.post('/projects', { name, description });
    setProjects([...projects, data]);
    setName('');
    setDescription('');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-blue-600 text-white p-4 flex justify-between">
        <h1 className="text-xl font-bold">Task Manager</h1>
        <button onClick={() => navigate('/dashboard')} className="hover:underline">Dashboard</button>
      </nav>
      <div className="p-8">
        <h2 className="text-2xl font-bold mb-6">Projects</h2>
        <div className="bg-white p-4 rounded shadow mb-6">
          <h3 className="font-bold mb-3">Create New Project</h3>
          <input className="w-full border p-2 rounded mb-2"
            placeholder="Project Name"
            value={name}
            onChange={e => setName(e.target.value)} />
          <input className="w-full border p-2 rounded mb-2"
            placeholder="Description"
            value={description}
            onChange={e => setDescription(e.target.value)} />
          <button onClick={createProject}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Create Project
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {projects.map(p => (
            <div key={p.id} className="bg-white p-4 rounded shadow cursor-pointer hover:shadow-md"
              onClick={() => navigate(`/tasks/${p.id}`)}>
              <h3 className="font-bold text-lg">{p.name}</h3>
              <p className="text-gray-600">{p.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}