import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'member' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/signup', form);
      navigate('/');
    } catch (err) {
      setError('Email already exists');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">Signup</h2>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <form onSubmit={handleSubmit}>
          <input className="w-full border p-2 rounded mb-4"
            placeholder="Name"
            onChange={e => setForm({...form, name: e.target.value})} />
          <input className="w-full border p-2 rounded mb-4"
            placeholder="Email" type="email"
            onChange={e => setForm({...form, email: e.target.value})} />
          <input className="w-full border p-2 rounded mb-4"
            placeholder="Password" type="password"
            onChange={e => setForm({...form, password: e.target.value})} />
          <select className="w-full border p-2 rounded mb-4"
            onChange={e => setForm({...form, role: e.target.value})}>
            <option value="member">Member</option>
            <option value="admin">Admin</option>
          </select>
          <button className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600">
            Signup
          </button>
        </form>
        <p className="mt-4 text-center">Have account? <Link to="/" className="text-blue-500">Login</Link></p>
      </div>
    </div>
  );
}