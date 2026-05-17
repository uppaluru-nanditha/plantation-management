import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = (username, password) => {
    if (username === 'supervisor' && password === 'super123') {
      setUser({ name: 'John Smith', role: 'supervisor' });
      return true;
    } else if (username === 'manager' && password === 'manager123') {
      setUser({ name: 'Sarah Johnson', role: 'fieldmanager' });
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};