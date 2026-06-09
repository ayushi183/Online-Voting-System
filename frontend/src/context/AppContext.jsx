/**
 * App Global Context Provider
 * Manages user session state, loader overlays, and mock authentication handlers.
 * Allows easy switching between Voter and Admin views during development.
 */
import React, { createContext, useState, useEffect, useContext } from 'react';
import { toast } from 'react-hot-toast';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsInitialized(true);
  }, []);

  // Mock Login Handler
  const login = (userData) => {
    setLoading(true);
    // Simulate API delay
    setTimeout(() => {
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      setLoading(false);
      toast.success(`Welcome back, ${userData.name}!`);
    }, 800);
  };

  // Mock Logout Handler
  const logout = () => {
    setLoading(true);
    setTimeout(() => {
      setUser(null);
      localStorage.removeItem('user');
      setLoading(false);
      toast.success('Logged out successfully.');
    }, 500);
  };

  // Toggle roles for testing dashboard layouts
  const toggleMockRole = () => {
    if (!user) {
      toast.error('Log in first to switch roles!');
      return;
    }
    const newRole = user.role === 'admin' ? 'voter' : 'admin';
    const newName = newRole === 'admin' ? 'System Administrator' : 'Jane Doe';
    const newEmail = newRole === 'admin' ? 'admin@voting.com' : 'voter@example.com';
    const updatedUser = { ...user, role: newRole, name: newName, email: newEmail };
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
    toast.success(`Role switched to ${newRole.toUpperCase()}!`);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        loading,
        setLoading,
        isInitialized,
        login,
        logout,
        toggleMockRole
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

// Custom hook to consume the Context
export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
