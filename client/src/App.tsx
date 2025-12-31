import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Onboarding from './pages/Onboarding';
import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import ContentReview from './pages/ContentReview';
import ViewsDropped from './pages/ViewsDropped';
import IdeasGenerator from './pages/IdeasGenerator';
import GrowthReport from './pages/GrowthReport';
import Settings from './pages/Settings';
import { type ReactNode } from 'react';

// Protected Route Wrapper
const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <MainLayout>{children}</MainLayout>;
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/onboarding" element={
            <ProtectedRoute>
              <Onboarding />
            </ProtectedRoute>
          } />

          <Route path="/" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/review" element={
            <ProtectedRoute>
              <ContentReview />
            </ProtectedRoute>
          } />
          <Route path="/views-dropped" element={
            <ProtectedRoute>
              <ViewsDropped />
            </ProtectedRoute>
          } />
          <Route path="/ideas" element={
            <ProtectedRoute>
              <IdeasGenerator />
            </ProtectedRoute>
          } />
          <Route path="/report" element={
            <ProtectedRoute>
              <GrowthReport />
            </ProtectedRoute>
          } />
          <Route path="/settings" element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          } />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
