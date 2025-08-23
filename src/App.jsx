import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Login from './layout/login';
import Register from './layout/register';
import DashboardLayout from './layout/dashboard';
import { AuthProvider, useAuth } from './context/AuthContext';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* İlk açılışta direkt dashboard */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Dashboard ve alt sayfaları */}
          <Route
            path="/dashboard/*"
            element={
              <DashboardLayout />
            }
          />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

// ProtectedRoute sadece login gerektiren sayfalar için
export function ProtectedRoute({ children }) {
  const { currentUser } = useAuth();
  const location = useLocation();

  if (!currentUser) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}

export default App;
