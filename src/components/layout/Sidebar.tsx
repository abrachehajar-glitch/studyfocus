import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, CheckSquare, Clock, BarChart2, TreePine, Users, Settings, Bot, Moon, Sun } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import MusicPlayer from '../common/MusicPlayer';
import './Sidebar.css';

const Sidebar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <span className="logo-icon">e</span>
        <h2>FocusFlow</h2>
      </div>

      <nav className="sidebar-nav">
        <ul>
          <li>
            <NavLink to="/" className={({ isActive }) => isActive ? 'active-link' : ''}>
              <LayoutDashboard size={20} />
              <span>Dashboard</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/tasks" className={({ isActive }) => isActive ? 'active-link' : ''}>
              <CheckSquare size={20} />
              <span>Tasks</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/pomodoro" className={({ isActive }) => isActive ? 'active-link' : ''}>
              <Clock size={20} />
              <span>Pomodoro</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/analytics" className={({ isActive }) => isActive ? 'active-link' : ''}>
              <BarChart2 size={20} />
              <span>Analytics</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/garden" className={({ isActive }) => isActive ? 'active-link' : ''}>
              <TreePine size={20} />
              <span>Garden</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/progress" className={({ isActive }) => isActive ? 'active-link' : ''}>
              <BarChart2 size={20} />
              <span>Progress</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/ai-assistant" className={({ isActive }) => isActive ? 'active-link' : ''}>
              <Bot size={20} />
              <span>AI Assistant</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/team" className={({ isActive }) => isActive ? 'active-link' : ''}>
              <Users size={20} />
              <span>Team</span>
            </NavLink>
          </li>
        </ul>
      </nav>

      <div className="sidebar-bottom">
        <div className="theme-toggle" onClick={toggleTheme} style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '16px', cursor: 'pointer', color: 'var(--text-light)', marginBottom: '8px' }}>
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
        </div>
        <ul>
          <li>
            <NavLink to="/settings" className={({ isActive }) => isActive ? 'active-link' : ''}>
              <Settings size={20} />
              <span>Settings</span>
            </NavLink>
          </li>
        </ul>
        <div className="sidebar-music-container">
          <MusicPlayer />
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
