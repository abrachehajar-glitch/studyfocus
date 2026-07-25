import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../services/api';

interface User {
  id: string;
  name: string;
  email: string;
  progress?: {
    xp: number;
    streak: number;
    focused_time: number;
  };
  badges?: Array<{
    id: number;
    badge_type: string;
    unlocked_at: string;
  }>;
}

interface AuthContextType {
  user: User | null;
  isGuest: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  continueAsGuest: () => void;
  syncGuestData: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isGuest, setIsGuest] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Validate token and fetch user details on load
  useEffect(() => {
    const initializeAuth = async () => {
      const token = localStorage.getItem('auth_token');
      const guestStatus = localStorage.getItem('focusflow_is_guest');

      if (token) {
        try {
          const response = await api.get('/user');
          setUser(response.data);
          setIsGuest(false);
        } catch (error) {
          console.error("Token verification failed:", error);
          // Token expired or invalid
          localStorage.removeItem('auth_token');
          localStorage.removeItem('focusflow_user');
          setUser(null);
        }
      } else if (guestStatus === 'true') {
        setIsGuest(true);
      }
      setIsLoading(false);
    };

    initializeAuth();
  }, []);

  const syncGuestData = async () => {
    // Collect local settings/stats to sync to backend
    const localXp = localStorage.getItem('focusflow_xp') || '0';
    const localStreak = localStorage.getItem('focusflow_streak') || '0';
    const localTime = localStorage.getItem('focusflow_focused_time') || '0';
    
    // We can also extract locally created tasks if we store them in localStorage
    const localTasksJson = localStorage.getItem('focusflow_tasks');
    const localTasks = localTasksJson ? JSON.parse(localTasksJson) : [];

    try {
      const response = await api.post('/progress/sync', {
        xp: Number(localXp),
        streak: Number(localStreak),
        focused_time: Number(localTime),
        tasks: localTasks.map((t: any) => ({
          title: t.title || t.text,
          description: t.description || '',
          priority: t.priority || 'Medium',
          status: t.status || (t.completed ? 'Done' : 'To Do')
        }))
      });

      // Update local state with merged data from backend
      setUser(prev => prev ? { 
        ...prev, 
        progress: response.data.progress,
        badges: response.data.badges
      } : null);

      // Clean up local guest stats once merged
      localStorage.removeItem('focusflow_tasks');
    } catch (error) {
      console.error("Failed to sync guest data:", error);
    }
  };

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const response = await api.post('/login', { email, password });
      const { user: loggedInUser, access_token } = response.data;
      
      localStorage.setItem('auth_token', access_token);
      localStorage.setItem('focusflow_user', JSON.stringify(loggedInUser));
      localStorage.setItem('focusflow_is_guest', 'false');
      
      setUser(loggedInUser);
      setIsGuest(false);

      // Sync offline data
      await syncGuestData();
    } catch (error) {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('focusflow_user');
      setUser(null);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (name: string, email: string, password: string) => {
    setIsLoading(true);
    try {
      const response = await api.post('/register', { name, email, password });
      const { user: registeredUser, access_token } = response.data;
      
      localStorage.setItem('auth_token', access_token);
      localStorage.setItem('focusflow_user', JSON.stringify(registeredUser));
      localStorage.setItem('focusflow_is_guest', 'false');
      
      setUser(registeredUser);
      setIsGuest(false);

      // Sync offline data
      await syncGuestData();
    } catch (error) {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('focusflow_user');
      setUser(null);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      await api.post('/logout');
    } catch (error) {
      console.error("Logout request failed:", error);
    } finally {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('focusflow_user');
      localStorage.removeItem('focusflow_is_guest');
      
      setUser(null);
      setIsGuest(false);
      setIsLoading(false);
    }
  };

  const continueAsGuest = () => {
    setIsGuest(true);
    localStorage.setItem('focusflow_is_guest', 'true');
    localStorage.setItem('focusflow_is_guest_prompt_seen', 'true');
  };

  return (
    <AuthContext.Provider value={{ user, isGuest, isLoading, login, register, logout, continueAsGuest, syncGuestData }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
