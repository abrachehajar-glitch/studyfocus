import React, { useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import './Pages.css';

const SettingsPage: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [username, setUsername] = useState('Alex Student');
  const [themePref, setThemePref] = useState('light');
  const [pomodoroDuration, setPomodoroDuration] = useState(25);
  const [breakDuration, setBreakDuration] = useState(5);
  const [showSuccess, setShowSuccess] = useState(false);

  // Load settings on mount
  useEffect(() => {
    const savedName = localStorage.getItem('focusflow_username');
    const savedPomo = localStorage.getItem('focusflow_pomodoro_duration');
    const savedBreak = localStorage.getItem('focusflow_break_duration');
    
    if (savedName) setUsername(savedName);
    if (savedPomo) setPomodoroDuration(Number(savedPomo));
    if (savedBreak) setBreakDuration(Number(savedBreak));
    
    // Sync local state theme with global ThemeContext theme
    setThemePref(theme);
  }, [theme]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Save to local storage
    localStorage.setItem('focusflow_username', username);
    localStorage.setItem('focusflow_pomodoro_duration', String(pomodoroDuration));
    localStorage.setItem('focusflow_break_duration', String(breakDuration));
    
    // If user changed theme selector and it doesn't match current context, toggle it
    if (themePref !== theme) {
      toggleTheme();
    }

    // Also update current authenticated user name in localStorage if it exists
    const storedUser = localStorage.getItem('focusflow_user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      parsedUser.name = username;
      localStorage.setItem('focusflow_user', JSON.stringify(parsedUser));
    }

    // Show success alert
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
    }, 3000);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Settings</h1>
      </div>

      <form onSubmit={handleSave} className="settings-form" style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '500px' }}>
        {showSuccess && (
          <div style={{
            padding: '12px 16px',
            backgroundColor: '#dcfce7',
            color: '#14532d',
            borderRadius: '8px',
            border: '1px solid #bbf7d0',
            fontWeight: 500,
            fontSize: '0.9rem',
            animation: 'fadeIn 0.3s ease'
          }}>
            ✅ Settings saved successfully!
          </div>
        )}

        <div className="form-group">
          <label htmlFor="username" style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Username</label>
          <input 
            type="text" 
            id="username" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 14px',
              borderRadius: '8px',
              border: '1px solid var(--border-color)',
              backgroundColor: 'var(--input-bg)',
              color: 'var(--text-dark)'
            }}
          />
        </div>

        <div className="form-group">
          <label htmlFor="theme" style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Theme</label>
          <select 
            id="theme" 
            value={themePref}
            onChange={(e) => setThemePref(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 14px',
              borderRadius: '8px',
              border: '1px solid var(--border-color)',
              backgroundColor: 'var(--input-bg)',
              color: 'var(--text-dark)'
            }}
          >
            <option value="light">Light Mode</option>
            <option value="dark">Dark Mode</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="pomodoro-duration" style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Default Pomodoro Duration (minutes)</label>
          <input 
            type="number" 
            id="pomodoro-duration" 
            value={pomodoroDuration}
            onChange={(e) => setPomodoroDuration(Number(e.target.value))}
            style={{
              width: '100%',
              padding: '10px 14px',
              borderRadius: '8px',
              border: '1px solid var(--border-color)',
              backgroundColor: 'var(--input-bg)',
              color: 'var(--text-dark)'
            }}
          />
        </div>

        <div className="form-group">
          <label htmlFor="break-duration" style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Short Break Duration (minutes)</label>
          <input 
            type="number" 
            id="break-duration" 
            value={breakDuration}
            onChange={(e) => setBreakDuration(Number(e.target.value))}
            style={{
              width: '100%',
              padding: '10px 14px',
              borderRadius: '8px',
              border: '1px solid var(--border-color)',
              backgroundColor: 'var(--input-bg)',
              color: 'var(--text-dark)'
            }}
          />
        </div>

        <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start', marginTop: '10px' }}>
          Save Settings
        </button>
      </form>
    </div>
  );
};

export default SettingsPage;
