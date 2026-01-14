import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demo
const mockUsers: Record<string, { password: string; user: User }> = {
  sales: {
    password: 'sales123',
    user: {
      id: '1',
      username: 'sales',
      name: 'Budi Santoso',
      role: 'sales',
      email: 'sales@company.com',
    },
  },
  admin: {
    password: 'admin123',
    user: {
      id: '2',
      username: 'admin',
      name: 'Siti Aminah',
      role: 'admin',
      email: 'admin@company.com',
    },
  },
  teknisi: {
    password: 'teknisi123',
    user: {
      id: '3',
      username: 'teknisi',
      name: 'Ahmad Rifai',
      role: 'teknisi',
      email: 'teknisi@company.com',
    },
  },
  superadmin: {
    password: 'super123',
    user: {
      id: '4',
      username: 'superadmin',
      name: 'Dewi Lestari',
      role: 'superadmin',
      email: 'superadmin@company.com',
    },
  },
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check localStorage for saved user
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = async (username: string, password: string): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));

    const mockUser = mockUsers[username.toLowerCase()];
    if (mockUser && mockUser.password === password) {
      setUser(mockUser.user);
      localStorage.setItem('user', JSON.stringify(mockUser.user));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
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
