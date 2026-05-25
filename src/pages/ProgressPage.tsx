import React, { useState } from 'react';
import { Flame, Trophy, Award, TrendingUp, Calendar as CalendarIcon, Clock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import './ProgressPage.css';

const weeklyData = [
  { name: 'Mon', hours: 2.5 },
  { name: 'Tue', hours: 4.2 },
  { name: 'Wed', hours: 3.1 },
  { name: 'Thu', hours: 5.5 },
  { name: 'Fri', hours: 1.8 },
  { name: 'Sat', hours: 3.8 },
  { name: 'Sun', hours: 0.5 }
];

const ProgressPage: React.FC = () => {
  const [xp, setXp] = useState(1250);
  const [unlockedBadges, setUnlockedBadges] = useState(['Early Bird', 'Streak x3', 'Level 5', 'Full Week']);

  const claimBadge = (badgeName: string, xpReward: number) => {
    if (!unlockedBadges.includes(badgeName)) {
      setUnlockedBadges([...unlockedBadges, badgeName]);
      setXp(xp + xpReward);
    }
  };

  return (
    <div className="page-container progress-page">
      <div className="page-header">
        <h1>Your Progress</h1>
        <p>Track your achievements and focus history.</p>
      </div>

      <div className="progress-overview">
        <div className="stat-card streak-card">
          <div className="stat-icon"><Flame size={24} /></div>
          <div className="stat-details">
            <h3>5 Days</h3>
            <span>Current Streak</span>
          </div>
        </div>
        
        <div className="stat-card xp-card">
          <div className="stat-icon"><Trophy size={24} /></div>
          <div className="stat-details">
            <h3>{xp.toLocaleString()} XP</h3>
            <span>Total Points</span>
          </div>
        </div>

        <div className="stat-card time-card">
          <div className="stat-icon"><Clock size={24} /></div>
          <div className="stat-details">
            <h3>14h 30m</h3>
            <span>Focused Time</span>
          </div>
        </div>
      </div>

      <div className="progress-charts-row">
        <div className="chart-container" style={{ display: 'flex', flexDirection: 'column' }}>
          <h3>Weekly Focus Time</h3>
          <div style={{ flex: 1, minHeight: '200px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'var(--text-light)', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: 'var(--text-light)', fontSize: 12}} />
                <Tooltip cursor={{fill: 'rgba(0,0,0,0.05)'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} />
                <Bar dataKey="hours" radius={[6, 6, 0, 0]}>
                  {weeklyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.name === 'Sat' ? 'var(--primary-color)' : 'var(--card-purple)'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="badges-container">
          <div className="badges-header">
            <h3>Earned Badges</h3>
            <span className="badge-count">{unlockedBadges.length}/30 unlocked</span>
          </div>
          <div className="badges-grid">
            <div className={`badge-item ${unlockedBadges.includes('Early Bird') ? 'earned' : 'locked'}`} onClick={() => claimBadge('Early Bird', 50)}>
              <Award size={32} /><span>Early Bird</span>
            </div>
            <div className={`badge-item ${unlockedBadges.includes('Streak x3') ? 'earned' : 'locked'}`} onClick={() => claimBadge('Streak x3', 100)}>
              <Flame size={32} /><span>Streak x3</span>
            </div>
            <div className={`badge-item ${unlockedBadges.includes('Level 5') ? 'earned' : 'locked'}`} onClick={() => claimBadge('Level 5', 200)}>
              <TrendingUp size={32} /><span>Level 5</span>
            </div>
            <div className={`badge-item ${unlockedBadges.includes('Full Week') ? 'earned' : 'locked'}`} onClick={() => claimBadge('Full Week', 150)}>
              <CalendarIcon size={32} /><span>Full Week</span>
            </div>
            <div className={`badge-item ${unlockedBadges.includes('Night Owl') ? 'earned' : 'locked'}`} onClick={() => claimBadge('Night Owl', 50)} style={{ cursor: unlockedBadges.includes('Night Owl') ? 'default' : 'pointer' }}>
              <Award size={32} /><span>Night Owl <br/><small style={{fontSize:'9px'}}>(Click to unlock)</small></span>
            </div>
            <div className={`badge-item ${unlockedBadges.includes('Top 10') ? 'earned' : 'locked'}`} onClick={() => claimBadge('Top 10', 500)} style={{ cursor: unlockedBadges.includes('Top 10') ? 'default' : 'pointer' }}>
              <Trophy size={32} /><span>Top 10 <br/><small style={{fontSize:'9px'}}>(Click to unlock)</small></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressPage;
