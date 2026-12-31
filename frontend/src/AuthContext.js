// AuthContext.js
import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [username, setUsername] = useState(null); // Or initialize from localStorage

  const login = (newUsername) => {
    setUsername(newUsername);
    localStorage.setItem('username', newUsername); // Persist in localStorage
  };

  const logout = () => {
    setUsername(null);
    localStorage.removeItem('username');
  };

  const value = {
    username,
    login,
    logout,
    isLoggedIn: !!username,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};