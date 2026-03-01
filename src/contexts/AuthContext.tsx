'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, ModuleType } from '@/lib/types';
import { userStorage, generateId } from '@/lib/storage';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  loginWithGithub: () => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
  toggleModule: (module: ModuleType) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const savedUser = userStorage.get();
    if (savedUser) {
      setUser(savedUser);
    }
    setLoading(false);
  }, []);

  const createUser = (name: string, email: string, provider: 'email' | 'google' | 'github'): User => {
    return {
      id: generateId(),
      name,
      email,
      provider,
      activeModules: ['personal'], // Default active module
      createdAt: new Date().toISOString(),
    };
  };

  const login = async (email: string, password: string) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // In real app, validate credentials
    const newUser = createUser(email.split('@')[0], email, 'email');
    userStorage.set(newUser);
    setUser(newUser);
  };

  const loginWithGoogle = async () => {
    // Simulate OAuth flow
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Simulate Google response
    const newUser = createUser('Usuario Google', 'usuario@gmail.com', 'google');
    newUser.avatar = 'https://api.dicebear.com/7.x/avataaars/svg?seed=google';
    userStorage.set(newUser);
    setUser(newUser);
  };

  const loginWithGithub = async () => {
    // Simulate OAuth flow
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Simulate GitHub response
    const newUser = createUser('Usuario GitHub', 'usuario@github.com', 'github');
    newUser.avatar = 'https://api.dicebear.com/7.x/avataaars/svg?seed=github';
    userStorage.set(newUser);
    setUser(newUser);
  };

  const register = async (name: string, email: string, password: string) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newUser = createUser(name, email, 'email');
    userStorage.set(newUser);
    setUser(newUser);
  };

  const logout = () => {
    userStorage.clear();
    setUser(null);
  };

  const updateUser = (updates: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updates };
      userStorage.set(updatedUser);
      setUser(updatedUser);
    }
  };

  const toggleModule = (module: ModuleType) => {
    if (user) {
      const activeModules = user.activeModules.includes(module)
        ? user.activeModules.filter(m => m !== module)
        : [...user.activeModules, module];
      updateUser({ activeModules });
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      login,
      loginWithGoogle,
      loginWithGithub,
      register,
      logout,
      updateUser,
      toggleModule,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
