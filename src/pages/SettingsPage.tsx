import React from 'react';
import './Pages.css';

const SettingsPage: React.FC = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Settings</h1>
      </div>

      <div className="settings-form">
        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input type="text" id="username" defaultValue="Alex Student" />
        </div>

        <div className="form-group">
          <label htmlFor="theme">Theme</label>
          <select id="theme" defaultValue="light-purple">
            <option value="light-purple">Light Purple (ēCoursie Inspired)</option>
            <option value="dark-obsidian">Dark Obsidian</option>
            <option value="slate-gray">Slate Gray</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="pomodoro-duration">Default Pomodoro Duration (minutes)</label>
          <input type="number" id="pomodoro-duration" defaultValue={25} />
        </div>

        <div className="form-group">
          <label htmlFor="break-duration">Short Break Duration (minutes)</label>
          <input type="number" id="break-duration" defaultValue={5} />
        </div>

        <button className="btn-primary" style={{ alignSelf: 'flex-start', marginTop: '10px' }}>
          Save Settings
        </button>
      </div>
    </div>
  );
};

export default SettingsPage;
