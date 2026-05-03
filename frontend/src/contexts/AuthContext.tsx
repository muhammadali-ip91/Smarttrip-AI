import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import api from '@/api/axios';
import type { User, AuthResponse, ApiResponse } from '@/types';

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedToken = localStorage.getItem('smarttrip_token');
    const savedUser = localStorage.getItem('smarttrip_user');
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    const response = await api.post<ApiResponse<AuthResponse>>('/auth/login', { email, password });
    const data = response.data.data;
    const userData: User = { id: data.id, name: data.name, email: data.email, role: data.role };
    setToken(data.token);
    setUser(userData);
    localStorage.setItem('smarttrip_token', data.token);
    localStorage.setItem('smarttrip_user', JSON.stringify(userData));
  };

  const register = async (name: string, email: string, password: string) => {
    const response = await api.post<ApiResponse<AuthResponse>>('/auth/register', { name, email, password });
    const data = response.data.data;
    const userData: User = { id: data.id, name: data.name, email: data.email, role: data.role };
    setToken(data.token);
    setUser(userData);
    localStorage.setItem('smarttrip_token', data.token);
    localStorage.setItem('smarttrip_user', JSON.stringify(userData));
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('smarttrip_token');
    localStorage.removeItem('smarttrip_user');
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
