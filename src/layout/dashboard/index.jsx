import React from 'react';
import { Link, Routes, Route, Outlet, useNavigate } from 'react-router-dom';
import HomePage from '../../pages/homePage';
import Profile from '../../pages/profile';
import { useAuth } from '../../context/AuthContext';

export default function DashboardLayout() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      {/* HEADER */}
      <header style={{ background: '#282c34', padding: '10px', color: '#fff', display: 'flex', justifyContent: 'space-between' }}>
        <nav>
          <Link to="/dashboard" style={{ color: '#fff', marginRight: '15px' }}>Ana Sayfa</Link>
          <Link to="/dashboard/profile" style={{ color: '#fff' }}>Profil</Link>
        </nav>
        <button onClick={handleLogout} style={{ background: 'red', color: 'white', border: 'none', padding: '5px 10px' }}>
          Çıkış Yap
        </button>
      </header>

      {/* İÇERİK */}
      <main style={{ flex: 1, padding: '20px', background: '#f4f4f4' }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="profile" element={<Profile />} />
        </Routes>
        <Outlet />
      </main>
    </div>
  );
}
