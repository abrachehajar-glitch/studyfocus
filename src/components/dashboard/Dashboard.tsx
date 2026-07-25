import React, { useState } from 'react';
import { Search, Bell, MonitorPlay, BrainCircuit, CodeSquare, CalendarCheck, Clock, ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import FocusCard from './FocusCard';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Review React Hooks', completed: false },
    { id: 2, text: 'Complete AI Assignment', completed: false },
    { id: 3, text: 'Update portfolio', completed: false }
  ]);

  const [focusAreas] = useState([
    {
      id: 'ai',
      title: 'Artificial Intelligence',
      description: 'Complete the neural networks module.',
      category: 'Course',
      variant: 'pink' as const,
      icon: <BrainCircuit size={40} />
    },
    {
      id: 'se',
      title: 'Software Engineering',
      description: 'Review design patterns and architecture.',
      category: 'Course',
      variant: 'purple' as const,
      icon: <CodeSquare size={40} />
    }
  ]);

  const [searchQuery, setSearchQuery] = useState('');

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  // Filter focus cards and tasks by search query
  const filteredFocusAreas = focusAreas.filter(area =>
    area.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    area.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredTasks = tasks.filter(task =>
    task.text.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div className="header-title">
          <h1>{getGreeting()}, Alex!</h1>
          <p className="subtitle">Let's make today a productive day.</p>
        </div>
        <div className="header-actions">
          <div className="search-bar">
            <Search size={18} />
            <input 
              type="text" 
              placeholder="Search tasks or modules..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="notification-btn">
            <Bell size={20} />
            <span className="notification-dot"></span>
          </button>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* Main Content Area */}
        <div className="main-feed">
          <div className="section-header">
            <h2>Quick Actions</h2>
          </div>
          <div className="quick-actions">
            <Link to="/pomodoro" className="action-card pomodoro">
              <div className="icon-wrapper"><MonitorPlay size={24} /></div>
              <div className="action-info">
                <h3>Start Focus Session</h3>
                <p>Jump into a 25-minute Pomodoro</p>
              </div>
              <ArrowRight size={20} />
            </Link>
            
            <Link to="/ai-assistant" className="action-card ai">
              <div className="icon-wrapper"><Sparkles size={24} /></div>
              <div className="action-info">
                <h3>Ask AI Assistant</h3>
                <p>Plan your schedule or get study tips</p>
              </div>
              <ArrowRight size={20} />
            </Link>
          </div>

          <div className="section-header">
            <h2>My Focus Areas</h2>
            <Link to="/garden" className="view-all">View all</Link>
          </div>
          
          <div className="focus-cards-list">
            {filteredFocusAreas.length > 0 ? (
              filteredFocusAreas.map(area => (
                <FocusCard 
                  key={area.id}
                  title={area.title} 
                  description={area.description}
                  category={area.category}
                  variant={area.variant}
                  icon={area.icon}
                />
              ))
            ) : (
              <p className="no-results">No focus areas match your search.</p>
            )}
          </div>
        </div>

        {/* Sidebar/Widgets Area for Dashboard */}
        <div className="dashboard-widgets">
          <div className="widget tasks-widget">
            <div className="widget-header">
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CalendarCheck size={18} /> Today's Tasks
              </h3>
            </div>
            <div className="task-list-mini">
              {filteredTasks.length > 0 ? (
                filteredTasks.map((task) => (
                  <div key={task.id} className="task-item-mini" style={{ opacity: task.completed ? 0.6 : 1, transition: 'opacity 0.2s' }}>
                    <input 
                      type="checkbox" 
                      checked={task.completed} 
                      onChange={() => toggleTask(task.id)} 
                    />
                    <span className="task-text" style={{ textDecoration: task.completed ? 'line-through' : 'none', transition: 'all 0.2s' }}>
                      {task.text}
                    </span>
                  </div>
                ))
              ) : (
                <p className="no-results">No tasks match your search.</p>
              )}
            </div>
            <Link to="/tasks" className="widget-footer">Manage Tasks</Link>
          </div>

          <div className="widget upcoming-widget">
            <div className="widget-header">
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Clock size={18} /> Upcoming Deadlines
              </h3>
            </div>
            <div className="deadline-list">
              <div className="deadline-item">
                <div className="deadline-date">
                  <span className="month">MAY</span>
                  <span className="day">20</span>
                </div>
                <div className="deadline-info">
                  <h4>Software Eng Project</h4>
                  <p>11:59 PM</p>
                </div>
              </div>
              <div className="deadline-item">
                <div className="deadline-date">
                  <span className="month">MAY</span>
                  <span className="day">22</span>
                </div>
                <div className="deadline-info">
                  <h4>AI Quiz</h4>
                  <p>10:00 AM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
