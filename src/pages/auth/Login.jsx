import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import toast, { Toaster } from 'react-hot-toast';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!form.email || !form.password) {
      setError('Please fill in all fields.');
      return;
    }
    const result = login(form.email, form.password);
    if (result.success) {
      toast.success('Welcome back!');
      const routes = { passenger: '/dashboard', employee: '/dashboard', admin: '/admin' };
      setTimeout(() => navigate(routes[result.role] || '/dashboard'), 500);
    } else {
      setError('Invalid email or password.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-700 to-teal-900 flex items-center justify-center p-4">
      <Toaster />
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">✈️</div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">AirBooking Portal</h1>
          <p className="text-gray-500 text-sm mt-1">Sign in to your account</p>
        </div>

        {/* Demo credentials */}
        <div className="bg-teal-50 dark:bg-teal-900 rounded-lg p-3 mb-6 text-xs text-teal-700 dark:text-teal-200">
          <p className="font-semibold mb-1">Demo Accounts:</p>
          <p>🧳 Passenger: passenger@demo.com / 123456</p>
          <p>👷 Employee:  employee@demo.com  / 123456</p>
          <p>🛡️ Admin:     admin@demo.com     / 123456</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
              className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 dark:bg-gray-700 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password</label>
            <input
              type="password"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              placeholder="••••••"
              className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 dark:bg-gray-700 dark:text-white"
            />
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <button
            type="submit"
            className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 rounded-lg font-semibold transition"
          >
            Sign In
          </button>
        </form>
        <p className="text-center text-sm mt-4 text-gray-500 dark:text-gray-400">
          Don't have an account?{' '}
          <Link to="/register" className="text-teal-600 hover:underline font-medium">Register</Link>
        </p>
      </div>
    </div>
  );
}