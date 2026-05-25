import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import Dashboard from './components/dashboard/Dashboard';
import TasksPage from './pages/TasksPage';
import PomodoroPage from './pages/PomodoroPage';
import AnalyticsPage from './pages/AnalyticsPage';
import GardenPage from './pages/GardenPage';
import TeamPage from './pages/TeamPage';
import SettingsPage from './pages/SettingsPage';
import ProgressPage from './pages/ProgressPage';
import AiAssistantPage from './pages/AiAssistantPage';
import AuthPage from './pages/AuthPage';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import AuthPopup from './components/common/AuthPopup';
import './App.css';

// A wrapper that conditionally renders Sidebar and overlay components
const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isAuthRoute = location.pathname === '/auth';

  if (isAuthRoute) {
    return <div className="app-layout auth-layout">{children}</div>;
  }

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content-wrapper">
        {children}
      </div>
      <AuthPopup />
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <AppLayout>
            <Routes>
              {/* All routes are accessible without login now, but guest gets popup */}
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/" element={<Dashboard />} />
              <Route path="/tasks" element={<TasksPage />} />
              <Route path="/pomodoro" element={<PomodoroPage />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
              <Route path="/garden" element={<GardenPage />} />
              <Route path="/team" element={<TeamPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/progress" element={<ProgressPage />} />
              <Route path="/ai-assistant" element={<AiAssistantPage />} />
            </Routes>
          </AppLayout>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
