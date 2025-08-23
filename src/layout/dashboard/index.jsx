import React from 'react';
import { Link, Routes, Route, Outlet, useNavigate } from 'react-router-dom';
import HomePage from '../../pages/homePage';
import Profile from '../../pages/profile';
import { useAuth } from '../../context/AuthContext';
import { ProtectedRoute } from '../../App';

export default function DashboardLayout() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/dashboard');
  };

  const handleLogin = () => {
    navigate('/login');
  };

  return (
    <div  >
      {/* HEADER */}
      <header style={{ background: '#282c34', padding: '10px', color: '#fff', display: 'flex', justifyContent: 'space-between' }}>
        <nav>
          <Link to="/dashboard" style={{ color: '#fff', marginRight: '15px' }}>Ana Sayfa</Link>
          <Link to="/dashboard/profile" style={{ color: '#fff' }}>Profil</Link>
        </nav>

        {currentUser ? (
          <button
            onClick={handleLogout}
            style={{ background: 'red', color: 'white', border: 'none', padding: '5px 10px' }}
          >
            Çıkış Yap
          </button>
        ) : (
          <button
            onClick={handleLogin}
            style={{ background: 'green', color: 'white', border: 'none', padding: '5px 10px' }}
          >
            Giriş Yap
          </button>
        )}
      </header>

      {/* İÇERİK */}
      <main style={{ margin: 0, padding: 0, background: '#f4f4f4' }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
        </Routes>
        <Outlet />
      </main>
    </div>
  );
}
