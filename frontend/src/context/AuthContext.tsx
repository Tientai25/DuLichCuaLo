'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '@/types';
import { authAPI, usersAPI } from '@/lib/api';
import { toast } from 'react-toastify';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  sendOtp: (email: string) => Promise<void>;
  register: (data: { name: string; email: string; password: string; otp: string; phone?: string }) => Promise<void>;
  login: (identifier: string, password: string) => Promise<void>;
  logout: () => void;
  updateUser: (data: any) => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  sendOtp: async () => {},
  register: async () => {},
  login: async () => {},
  logout: () => {},
  updateUser: async () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    if (token) {
      loadUser();
    } else {
      setLoading(false);
    }
  }, []);

  const loadUser = async () => {
    try {
      const response = await authAPI.getMe();
      setUser(response.data.data);
    } catch (error) {
      console.error('Error loading user:', error);
      localStorage.removeItem('token');
    } finally {
      setLoading(false);
    }
  };

  const login = async (identifier: string, password: string) => {
    try {
      const response = await authAPI.login({ identifier, password });
      const { token, ...userData } = response.data.data;
      localStorage.setItem('token', token);
      setUser(userData);
      toast.success('Đăng nhập thành công!');
    } catch (error: any) {
      const message = error.response?.data?.message || 'Đăng nhập thất bại';
      toast.error(message);
      throw error;
    }
  };

  const sendOtp = async (email: string) => {
    try {
      await authAPI.sendOtp(email);
      toast.success('Đã gửi mã OTP đến email!');
    } catch (error: any) {
      const message = error.response?.data?.message || 'Gửi OTP thất bại';
      toast.error(message);
      throw error;
    }
  };

  const register = async (data: { name: string; email: string; password: string; otp: string; phone?: string }) => {
    try {
      const response = await authAPI.register(data);
      const { token, ...userData } = response.data.data;
      localStorage.setItem('token', token);
      setUser(userData);
      toast.success('Đăng ký thành công!');
    } catch (error: any) {
      const message = error.response?.data?.message || 'Đăng ký thất bại';
      toast.error(message);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    toast.info('Logged out successfully');
  };

  const updateUser = async (data: any) => {
    try {
      const response = await usersAPI.updateProfile(data);
      setUser(response.data.data);
      toast.success('Profile updated successfully!');
    } catch (error: any) {
      const message = error.response?.data?.message || 'Update failed';
      toast.error(message);
      throw error;
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, sendOtp, register, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};
