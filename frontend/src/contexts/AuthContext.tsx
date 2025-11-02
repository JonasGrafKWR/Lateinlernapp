import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, AuthContextType, RegisterData, ApiResponse } from '../types';
import axios from 'axios';

// Create authentication context to manage user state across the app
// This provides centralized auth logic and JWT token management
const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize auth state from localStorage on app start
  // This preserves login state across browser sessions
  useEffect(() => {
    const savedToken = localStorage.getItem('authToken');
    const savedUser = localStorage.getItem('user');
    
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
      // Set default Authorization header for all axios requests
      axios.defaults.headers.common['Authorization'] = `Bearer ${savedToken}`;
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<void> => {
    setIsLoading(true);
    try {
      const response = await axios.post<ApiResponse<{ user: User; token: string }>>('/api/login', {
        email,
        password,
      });

      if (response.data.success && response.data.data) {
        const { user: userData, token: authToken } = response.data.data;
        
        setUser(userData);
        setToken(authToken);
        
        // Persist auth state
        localStorage.setItem('authToken', authToken);
        localStorage.setItem('user', JSON.stringify(userData));
        
        // Set default Authorization header
        axios.defaults.headers.common['Authorization'] = `Bearer ${authToken}`;
      } else {
        throw new Error(response.data.message || 'Login failed');
      }
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData: RegisterData): Promise<void> => {
    setIsLoading(true);
    try {
      const response = await axios.post<ApiResponse<{ user: User; token: string }>>('/api/register', userData);

      if (response.data.success && response.data.data) {
        const { user: newUser, token: authToken } = response.data.data;
        
        setUser(newUser);
        setToken(authToken);
        
        // Persist auth state
        localStorage.setItem('authToken', authToken);
        localStorage.setItem('user', JSON.stringify(newUser));
        
        // Set default Authorization header
        axios.defaults.headers.common['Authorization'] = `Bearer ${authToken}`;
      } else {
        throw new Error(response.data.message || 'Registration failed');
      }
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  const logout = (): void => {
    setUser(null);
    setToken(null);
    
    // Clear persisted auth state
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    
    // Remove Authorization header
    delete axios.defaults.headers.common['Authorization'];
  };

  const updateProfile = async (data: Partial<User>): Promise<void> => {
    if (!user) return;
    
    try {
      const response = await axios.put<ApiResponse<User>>('/api/profile', data);
      
      if (response.data.success && response.data.data) {
        const updatedUser = response.data.data;
        setUser(updatedUser);
        localStorage.setItem('user', JSON.stringify(updatedUser));
      } else {
        throw new Error(response.data.message || 'Profile update failed');
      }
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Profile update failed');
    }
  };

  const value: AuthContextType = {
    user,
    token,
    login,
    register,
    logout,
    updateProfile,
    isLoading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Custom hook to access auth context
// Throws error if used outside AuthProvider to catch development mistakes
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};