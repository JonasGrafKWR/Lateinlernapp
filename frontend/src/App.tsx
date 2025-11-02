import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { FluentProvider, webLightTheme } from '@fluentui/react-components';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { AppLayout } from './components/AppLayout';
import { Dashboard } from './pages/Dashboard';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import './index.css';

// Protected route wrapper - redirects to login if user is not authenticated
// This ensures that main app features are only accessible after login
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-fluent-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Lädt...</p>
        </div>
      </div>
    );
  }

  return user ? <>{children}</> : <Navigate to="/login" replace />;
};

// Main app component with routing and theme configuration
// Uses Fluent UI's theme system for consistent Microsoft design
const App: React.FC = () => {
  return (
    <FluentProvider theme={webLightTheme}>
      <AuthProvider>
        <Router>
          <Routes>
            {/* Public routes - authentication pages */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            
            {/* Protected routes - main application */}
            <Route
              path="/*"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <Routes>
                      <Route path="/dashboard" element={<Dashboard />} />
                      <Route path="/stehgreif" element={<div>Stehgreif Page - Coming Soon</div>} />
                      <Route path="/schulaufgaben" element={<div>Schulaufgaben Page - Coming Soon</div>} />
                      <Route path="/statistiken" element={<div>Statistiken Page - Coming Soon</div>} />
                      <Route path="/gamification" element={<div>Gamification Page - Coming Soon</div>} />
                      <Route path="/profil" element={<div>Profil Page - Coming Soon</div>} />
                      
                      {/* Default redirect to dashboard */}
                      <Route path="/" element={<Navigate to="/dashboard" replace />} />
                    </Routes>
                  </AppLayout>
                </ProtectedRoute>
              }
            />
          </Routes>
        </Router>
      </AuthProvider>
    </FluentProvider>
  );
};

export default App;