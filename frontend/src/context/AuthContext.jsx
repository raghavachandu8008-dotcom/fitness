import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check local storage for an existing session
    const storedUser = localStorage.getItem('fakeUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    // Fake login: accept any credentials, but simulate a small delay
    return new Promise((resolve) => {
      setTimeout(() => {
        const fakeUser = {
          id: 'fake-user-id-123',
          email: email,
          user_metadata: { name: email.split('@')[0] }
        };
        localStorage.setItem('fakeUser', JSON.stringify(fakeUser));
        setUser(fakeUser);
        resolve(true);
      }, 500);
    });
  };

  const register = async (userData) => {
    // Fake register: accept any data, log them in instantly
    return new Promise((resolve) => {
      setTimeout(() => {
        const fakeUser = {
          id: 'fake-user-id-123',
          email: userData.email,
          user_metadata: { 
            name: userData.name || userData.email.split('@')[0],
            age: userData.age,
            height: userData.height,
            weight: userData.weight
          }
        };
        localStorage.setItem('fakeUser', JSON.stringify(fakeUser));
        setUser(fakeUser);
        resolve(true);
      }, 500);
    });
  };

  const logout = async () => {
    localStorage.removeItem('fakeUser');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
