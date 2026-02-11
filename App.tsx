
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import CoursesPage from './pages/CoursesPage';
import GPACalculator from './pages/GPACalculator';
import DuesPage from './pages/DuesPage';
import AdminDashboard from './pages/AdminDashboard';
import ProfilePage from './pages/ProfilePage';
import Login from './pages/Login';
import { User, Level } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('aau_cs_user');
    return saved ? JSON.parse(saved) : null;
  });

  const handleLogin = (matricNo: string, name: string, level: Level, isAdmin: boolean = false) => {
    const newUser: User = {
      matricNo,
      fullName: name,
      level,
      isAdmin
    };
    setUser(newUser);
    localStorage.setItem('aau_cs_user', JSON.stringify(newUser));
  };

  const handleUpdateUser = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem('aau_cs_user', JSON.stringify(updatedUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('aau_cs_user');
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Router>
      <Layout user={user} onLogout={handleLogout}>
        <Routes>
          <Route path="/" element={user.isAdmin ? <AdminDashboard /> : <Dashboard user={user} />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/gpa" element={<GPACalculator />} />
          <Route path="/dues" element={<DuesPage user={user} />} />
          <Route path="/profile" element={<ProfilePage user={user} onUpdateUser={handleUpdateUser} />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
