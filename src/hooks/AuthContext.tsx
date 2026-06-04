'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import Cookies from 'js-cookie';

interface User {
  id: string;
  username: string;
  email: string;
  // Add other properties if needed
}

interface LoginUserData {
  token: string;
  user: User;
  isCOP: boolean;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isCOP: boolean;
  login: (userData: LoginUserData) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null); 
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isCOP, setIsCOP] = useState<boolean>(false);

  useEffect(() => {
    const token = Cookies.get('account_verification_token');
    const userDetails = Cookies.get('user');
    const isCOPValue = Cookies.get('isCOP');
    if (token && userDetails) {
      try {
        const parsedUser = JSON.parse(userDetails) as User;
        setUser(parsedUser);
        setIsAuthenticated(true);
        setIsCOP(isCOPValue === "true");
      } catch (error) {
        console.error('Failed to parse user details:', error);
      }
    }
  }, []);

  const login = (userData: LoginUserData) => { 
    Cookies.set('account_verification_token', userData.token);
    Cookies.set('user', JSON.stringify(userData.user));
    Cookies.set('isCOP', JSON.stringify(userData.isCOP));
    setIsCOP(userData.isCOP);
    setUser(userData.user);
    setIsAuthenticated(true);
  };

  const logout = () => {
    Cookies.remove('account_verification_token');
    Cookies.remove('is_agreement_agreed');
    Cookies.remove('user');
    Cookies.remove('isCOP');
    setUser(null);
    setIsAuthenticated(false);
    setIsCOP(false);
  };

  return (
    <AuthContext.Provider value={{ user,isCOP, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
