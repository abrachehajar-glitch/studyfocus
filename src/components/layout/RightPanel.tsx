import React from 'react';
import { Flame, Trophy, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import MusicPlayer from '../common/MusicPlayer';
import './RightPanel.css';

const RightPanel: React.FC = () => {
  return (
    <div className="right-panel">
      {/* User Profile Header */}
      <div className="user-profile-header">
        <div className="user-info">
          <span className="user-name">Alex Student</span>
          <span className="user-id">ID: 2024881999</span>
        </div>
        <img 
          src="https://ui-avatars.com/api/?name=Alex+Student&background=5d53a3&color=fff" 
          alt="User Avatar" 
          className="user-avatar"
        />
      </div>

      {/* Mini Progress Widget */}
      <Link to="/progress" className="gamification-widget mini">
        <div className="widget-header">
          <h3>Your Progress</h3>
          <ChevronRight size={18} />
        </div>
        <div className="streak-stats mini-stats">
          <div className="stat-card">
            <Flame className="streak-icon" size={20} />
            <div className="stat-info">
              <span className="stat-value">5 Days</span>
            </div>
          </div>
          <div className="stat-card">
            <Trophy className="xp-icon" size={20} />
            <div className="stat-info">
              <span className="stat-value">1,250 XP</span>
            </div>
          </div>
        </div>
      </Link>

      {/* Music Player Widget */}
      <MusicPlayer />

      {/* Team Members List */}
      <div className="team-widget">
        <div className="team-header">
          <h3>Team Members</h3>
          <span className="see-all">See all</span>
        </div>
        
        <div className="team-list">
          <div className="team-member">
            <img src="https://ui-avatars.com/api/?name=Sarah+J&background=faeef4&color=5d53a3" alt="Sarah" />
            <div className="member-info">
              <h4>Sarah Jenkins</h4>
              <span>Studying Physics</span>
            </div>
            <div className="status-dot online"></div>
          </div>
          
          <div className="team-member">
            <img src="https://ui-avatars.com/api/?name=Mike+T&background=f0f1fa&color=5d53a3" alt="Mike" />
            <div className="member-info">
              <h4>Mike Thompson</h4>
              <span>In Pomodoro</span>
            </div>
            <div className="status-dot busy"></div>
          </div>
          
          <div className="team-member">
            <img src="https://ui-avatars.com/api/?name=Emma+W&background=fbf0f6&color=5d53a3" alt="Emma" />
            <div className="member-info">
              <h4>Emma Watson</h4>
              <span>Offline</span>
            </div>
            <div className="status-dot offline"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RightPanel;
