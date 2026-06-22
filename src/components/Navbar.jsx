import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { FiLogOut, FiUser, FiMoon, FiSun } from 'react-icons/fi';
import { THEME_KEY } from '../data/dummyData';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [dark, setDark] = useState(() => localStorage.getItem(THEME_KEY) === 'dark');

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem(THEME_KEY, 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem(THEME_KEY, 'light');
    }
  }, [dark]);

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <nav className="bg-teal-700 dark:bg-teal-900 text-white px-6 py-3 flex items-center justify-between shadow-md">
      <div className="flex items-center gap-2">
        <span className="text-2xl">✈️</span>
        <span className="font-bold text-lg tracking-wide">AirBooking Portal</span>
      </div>
      <div className="flex items-center gap-4">
        <button onClick={() => setDark(d => !d)} className="p-2 rounded-full hover:bg-teal-600 transition">
          {dark ? <FiSun size={18}/> : <FiMoon size={18}/>}
        </button>
        <span className="text-sm hidden sm:block">
          {user?.name} <span className="bg-teal-500 text-xs px-2 py-0.5 rounded-full ml-1 capitalize">{user?.role}</span>
        </span>
        <button onClick={() => navigate('/profile')} className="hover:text-teal-200 transition"><FiUser size={18}/></button>
        <button onClick={handleLogout} className="hover:text-red-300 transition"><FiLogOut size={18}/></button>
      </div>
    </nav>
  );
}