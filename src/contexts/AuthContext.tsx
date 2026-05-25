import React, { createContext, useState, useContext, useEffect } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  isGuest: boolean;
  login: (user: User, token: string) => void;
  logout: () => void;
  continueAsGuest: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isGuest, setIsGuest] = useState<boolean>(false);

  useEffect(() => {
    const storedUser = localStorage.getItem('focusflow_user');
    const guestStatus = localStorage.getItem('focusflow_is_guest');
    
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    if (guestStatus === 'true') {
      setIsGuest(true);
    }
  }, []);

  const login = (newUser: User, token: string) => {
    setUser(newUser);
    setIsGuest(false);
    localStorage.setItem('focusflow_user', JSON.stringify(newUser));
    localStorage.setItem('auth_token', token);
    localStorage.setItem('focusflow_is_guest', 'false');
  };

  const logout = () => {
    setUser(null);
    setIsGuest(false);
    localStorage.removeItem('focusflow_user');
    localStorage.removeItem('auth_token');
    localStorage.removeItem('focusflow_is_guest');
  };

  const continueAsGuest = () => {
    setIsGuest(true);
    localStorage.setItem('focusflow_is_guest', 'true');
  };

  return (
    <AuthContext.Provider value={{ user, isGuest, login, logout, continueAsGuest }}>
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
