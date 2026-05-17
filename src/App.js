import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import SupervisorDashboard from './pages/SupervisorDashboard';
import FieldManagerDashboard from './pages/FieldManagerDashboard';
import './App.css';

function AppRoutes() {
  const { user } = useAuth();

  if (!user) return <Login />;

  return (
    <Router>
      <Routes>
        <Route path="/" element={
          user.role === 'supervisor' 
            ? <Navigate to="/supervisor" /> 
            : <Navigate to="/fieldmanager" />
        } />
        <Route path="/supervisor" element={<SupervisorDashboard />} />
        <Route path="/fieldmanager" element={<FieldManagerDashboard />} />
      </Routes>
    </Router>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}

export default App;