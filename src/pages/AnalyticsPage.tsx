import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, AreaChart, Area } from 'recharts';
import './Pages.css';

const dailyData = [
  { name: 'Mon', hours: 2 },
  { name: 'Tue', hours: 4 },
  { name: 'Wed', hours: 3 },
  { name: 'Thu', hours: 5 },
  { name: 'Fri', hours: 2.5 },
  { name: 'Sat', hours: 6 },
  { name: 'Sun', hours: 4 }
];

const completionData = [
  { name: 'Completed', value: 85 },
  { name: 'Pending', value: 15 }
];

const focusData = [
  { name: 'Coding', value: 60 },
  { name: 'Research', value: 30 },
  { name: 'Writing', value: 10 }
];

const streakData = [
  { day: 1, streak: 1 },
  { day: 5, streak: 5 },
  { day: 10, streak: 10 },
  { day: 15, streak: 12 },
  { day: 20, streak: 15 },
  { day: 25, streak: 18 },
  { day: 30, streak: 22 }
];

const COLORS = ['var(--primary-color)', 'var(--accent-pink)', '#FFBB28', '#FF8042'];
const PIE_COLORS = ['var(--accent-green)', 'var(--border-color)'];

const AnalyticsPage: React.FC = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Productivity Analytics</h1>
      </div>

      <div className="analytics-grid">
        <div className="analytics-card">
          <h3>Daily Study Hours</h3>
          <div className="chart-container" style={{ width: '100%', height: 250 }}>
            <ResponsiveContainer>
              <BarChart data={dailyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'var(--text-light)', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: 'var(--text-light)', fontSize: 12}} />
                <Tooltip cursor={{fill: 'rgba(0,0,0,0.05)'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} />
                <Bar dataKey="hours" fill="var(--primary-color)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="analytics-card">
          <h3>Tasks Completion Rate</h3>
          <div className="chart-container" style={{ width: '100%', height: 250 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={completionData}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {completionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} />
              </PieChart>
            </ResponsiveContainer>
            <div className="chart-center-text" style={{position: 'absolute', top: '55%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center'}}>
              <span style={{fontSize: '24px', fontWeight: 'bold', color: 'var(--text-dark)'}}>85%</span>
            </div>
          </div>
        </div>

        <div className="analytics-card">
          <h3>Focus Breakdown</h3>
          <div className="chart-container" style={{ width: '100%', height: 250 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={focusData}
                  innerRadius={0}
                  outerRadius={80}
                  dataKey="value"
                >
                  {focusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="analytics-card">
          <h3>Streak Consistency</h3>
          <div className="chart-container" style={{ width: '100%', height: 250 }}>
            <ResponsiveContainer>
              <AreaChart data={streakData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorStreak" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent-pink)" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="var(--accent-pink)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: 'var(--text-light)', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: 'var(--text-light)', fontSize: 12}} />
                <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} />
                <Area type="monotone" dataKey="streak" stroke="var(--accent-pink)" fillOpacity={1} fill="url(#colorStreak)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
