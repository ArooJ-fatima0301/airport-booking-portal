import React, { createContext, useContext, useState } from 'react';
import { AUTH_KEY, USERS } from '../data/dummyData';
import { useAppData } from './AppDataContext';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const { users } = useAppData();
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem(AUTH_KEY);
    return saved ? JSON.parse(saved) : null;
  });

  const login = (email, password) => {
    const allUsers = [...USERS, ...users];
    const found = allUsers.find(u => u.email === email && u.password === password);
    if (found) {
      setUser(found);
      localStorage.setItem(AUTH_KEY, JSON.stringify(found));
      return { success: true, role: found.role };
    }
    return { success: false };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(AUTH_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
