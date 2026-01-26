import React, { createContext, useContext, useState, useEffect } from 'react';
import type { User, UserRole } from '../types';
import { authService } from '../lib/authService';
import { hasToken, removeToken } from '../lib/api';

// Storage key for user data
const USER_KEY = 'auth_user';

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string, remember?: boolean) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  isAuthenticated: boolean;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * Normalize user data from API to include legacy fields for UI compatibility
 */
const normalizeUser = (apiUser: User): User => {
  // Determine role from roles array or fallback
  let role: UserRole = 'sales';
  if (apiUser.roles && apiUser.roles.length > 0) {
    const roleStr = apiUser.roles[0].toLowerCase();
    if (roleStr.includes('superadmin') || roleStr.includes('super')) {
      role = 'superadmin';
    } else if (roleStr.includes('admin')) {
      role = 'admin';
    } else if (roleStr.includes('teknisi') || roleStr.includes('technician')) {
      role = 'teknisi';
    } else {
      role = 'sales';
    }
  }

  return {
    ...apiUser,
    name: apiUser.nama_lengkap || apiUser.username,
    role: role,
  };
};

/**
 * Get stored user from localStorage
 */
const getStoredUser = (): User | null => {
  try {
    const stored = localStorage.getItem(USER_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Failed to parse stored user:', error);
  }
  return null;
};

/**
 * Store user in localStorage
 */
const storeUser = (user: User): void => {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
};

/**
 * Remove user from localStorage
 */
const removeStoredUser = (): void => {
  localStorage.removeItem(USER_KEY);
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    const checkSession = () => {
      // Only restore if we have both token and user data
      if (hasToken()) {
        const storedUser = getStoredUser();
        if (storedUser) {
          setUser(storedUser);
        } else {
          // Token exists but no user data - clear token
          removeToken();
        }
      }
      setIsLoading(false);
    };

    checkSession();
  }, []);

  const login = async (
    username: string,
    password: string,
    remember: boolean = false
  ): Promise<{ success: boolean; error?: string }> => {
    const result = await authService.login(username, password, remember);

    if (result.success && result.user) {
      const normalizedUser = normalizeUser(result.user);
      setUser(normalizedUser);
      storeUser(normalizedUser); // Store user in localStorage
      return { success: true };
    }

    return {
      success: false,
      error: result.error || 'Login gagal. Silakan coba lagi.',
    };
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
    removeStoredUser(); // Clear user from localStorage
  };

  // Show loading state while checking session
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user,
        isLoading,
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
