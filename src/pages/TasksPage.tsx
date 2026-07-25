import React, { useState, useEffect } from 'react';
import { Plus, X, ArrowRight, ArrowLeft, Trash2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';
import './Pages.css';

type TaskStatus = 'To Do' | 'In Progress' | 'Done';
type TaskPriority = 'High' | 'Medium' | 'Low';

interface Task {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
}

const initialTasks: Task[] = [
  { id: '1', title: 'Setup Database Schema', description: 'Import the database_schema.sql and test connections locally.', priority: 'High', status: 'To Do' },
  { id: '2', title: 'Review API Docs', description: 'Look through API_SPECIFICATION.md for authentication endpoints.', priority: 'Medium', status: 'To Do' },
  { id: '3', title: 'Implement Frontend Pages', description: 'Create React components for dashboard, tasks, timer, and garden modules.', priority: 'High', status: 'In Progress' },
  { id: '4', title: 'Read Spec Documents', description: 'Read the README.md and project spec file to set up roadmap.', priority: 'Low', status: 'Done' }
];

const TasksPage: React.FC = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // New Task Form State
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newPriority, setNewPriority] = useState<TaskPriority>('Medium');

  // Load tasks on mount or when auth state changes
  useEffect(() => {
    const loadTasks = async () => {
      setLoading(true);
      if (user) {
        try {
          const response = await api.get('/tasks');
          // Map backend task structure to frontend task model
          const mappedTasks = response.data.map((t: any) => ({
            id: String(t.id),
            title: t.title,
            description: t.description || '',
            priority: t.priority as TaskPriority,
            status: t.status as TaskStatus
          }));
          setTasks(mappedTasks);
        } catch (error) {
          console.error("Failed to fetch tasks from backend:", error);
        }
      } else {
        // Load from local storage for guest
        const localTasks = localStorage.getItem('focusflow_tasks');
        if (localTasks) {
          setTasks(JSON.parse(localTasks));
        } else {
          setTasks(initialTasks);
          localStorage.setItem('focusflow_tasks', JSON.stringify(initialTasks));
        }
      }
      setLoading(false);
    };

    loadTasks();
  }, [user]);

  // Helper to persist guest tasks
  const saveGuestTasks = (updatedTasks: Task[]) => {
    setTasks(updatedTasks);
    localStorage.setItem('focusflow_tasks', JSON.stringify(updatedTasks));
  };

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    if (user) {
      try {
        const response = await api.post('/tasks', {
          title: newTitle,
          description: newDesc,
          priority: newPriority,
          status: 'To Do'
        });
        const createdTask: Task = {
          id: String(response.data.id),
          title: response.data.title,
          description: response.data.description || '',
          priority: response.data.priority as TaskPriority,
          status: response.data.status as TaskStatus
        };
        setTasks(prev => [...prev, createdTask]);
      } catch (error) {
        console.error("Failed to create task on backend:", error);
      }
    } else {
      const newTask: Task = {
        id: Date.now().toString(),
        title: newTitle,
        description: newDesc,
        priority: newPriority,
        status: 'To Do'
      };
      saveGuestTasks([...tasks, newTask]);
    }

    setIsModalOpen(false);
    setNewTitle('');
    setNewDesc('');
    setNewPriority('Medium');
  };

  const moveTask = async (id: string, newStatus: TaskStatus) => {
    if (user) {
      try {
        const response = await api.put(`/tasks/${id}`, {
          status: newStatus
        });
        setTasks(prev => prev.map(t => t.id === id ? { 
          ...t, 
          status: response.data.status as TaskStatus 
        } : t));
      } catch (error) {
        console.error("Failed to update task on backend:", error);
      }
    } else {
      const updated = tasks.map(t => t.id === id ? { ...t, status: newStatus } : t);
      saveGuestTasks(updated);
    }
  };

  const deleteTask = async (id: string) => {
    if (user) {
      try {
        await api.delete(`/tasks/${id}`);
        setTasks(prev => prev.filter(t => t.id !== id));
      } catch (error) {
        console.error("Failed to delete task on backend:", error);
      }
    } else {
      const updated = tasks.filter(t => t.id !== id);
      saveGuestTasks(updated);
    }
  };

  const renderTasks = (status: TaskStatus) => {
    const filteredTasks = tasks.filter(t => t.status === status);
    return (
      <div className="kanban-column">
        <div className="column-header">
          <h3>{status}</h3>
          <span className="task-count">{filteredTasks.length}</span>
        </div>
        <div className="tasks-list">
          {filteredTasks.map(task => (
            <div key={task.id} className="task-card">
              <span className={`task-tag tag-${task.priority.toLowerCase()}`}>{task.priority}</span>
              <h4>{task.title}</h4>
              <p>{task.description}</p>
              
              <div className="task-actions" style={{ display: 'flex', gap: '8px', marginTop: '10px', alignItems: 'center' }}>
                {status !== 'To Do' && (
                  <button onClick={() => moveTask(task.id, status === 'Done' ? 'In Progress' : 'To Do')} className="task-action-btn">
                    <ArrowLeft size={14} />
                  </button>
                )}
                
                <button 
                  onClick={() => deleteTask(task.id)} 
                  className="task-action-btn delete" 
                  style={{ color: '#dc2626', backgroundColor: '#fee2e2', border: '1px solid #fca5a5', padding: '4px', borderRadius: '4px', cursor: 'pointer' }}
                  title="Delete Task"
                >
                  <Trash2 size={14} />
                </button>

                {status !== 'Done' && (
                  <button onClick={() => moveTask(task.id, status === 'To Do' ? 'In Progress' : 'Done')} className="task-action-btn" style={{ marginLeft: 'auto' }}>
                    <ArrowRight size={14} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Task Management</h1>
        <div className="page-actions">
          <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }} onClick={() => setIsModalOpen(true)}>
            <Plus size={16} /> New Task
          </button>
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-light)' }}>Loading tasks...</div>
      ) : (
        <div className="kanban-board">
          {renderTasks('To Do')}
          {renderTasks('In Progress')}
          {renderTasks('Done')}
        </div>
      )}

      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Create New Task</h2>
              <button className="close-btn" onClick={() => setIsModalOpen(false)}><X size={20} /></button>
            </div>
            <form onSubmit={handleAddTask} className="modal-form">
              <div className="form-group">
                <label>Task Title</label>
                <input required type="text" value={newTitle} onChange={e => setNewTitle(e.target.value)} placeholder="e.g. Study Chapter 4" />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea rows={3} value={newDesc} onChange={e => setNewDesc(e.target.value)} placeholder="Task details..."></textarea>
              </div>
              <div className="form-group">
                <label>Priority</label>
                <select value={newPriority} onChange={e => setNewPriority(e.target.value as TaskPriority)}>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>
              <button type="submit" className="btn-primary" style={{ marginTop: '10px' }}>Add Task</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TasksPage;
