import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('skillswap_user');
    const token = localStorage.getItem('skillswap_token');
    if (storedUser && token) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    // Simulated login - in production, this would call Spring Boot API
    const mockUser = {
      id: '1',
      name: 'John Doe',
      email: email,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      bio: 'Full-stack developer passionate about teaching and learning new skills.',
      location: 'San Francisco, CA',
      skillsOffered: ['React', 'Node.js', 'Python'],
      skillsWanted: ['UI/UX Design', 'Machine Learning'],
      rating: 4.8,
      reviewCount: 24,
      joinedDate: '2024-01-15',
      availability: 'Weekends',
      portfolio: ['https://github.com/johndoe'],
      xp: 1250,
      level: 5,
      badges: ['Quick Learner', 'Top Teacher', 'Community Star']
    };
    
    const token = 'jwt_token_' + Date.now();
    localStorage.setItem('skillswap_token', token);
    localStorage.setItem('skillswap_user', JSON.stringify(mockUser));
    setUser(mockUser);
    return { success: true, user: mockUser };
  };

  const signup = async (name, email, password) => {
    const mockUser = {
      id: Date.now().toString(),
      name: name,
      email: email,
      avatar: null,
      bio: '',
      location: '',
      skillsOffered: [],
      skillsWanted: [],
      rating: 0,
      reviewCount: 0,
      joinedDate: new Date().toISOString().split('T')[0],
      availability: 'Flexible',
      portfolio: [],
      xp: 0,
      level: 1,
      badges: []
    };
    
    const token = 'jwt_token_' + Date.now();
    localStorage.setItem('skillswap_token', token);
    localStorage.setItem('skillswap_user', JSON.stringify(mockUser));
    setUser(mockUser);
    return { success: true, user: mockUser };
  };

  const logout = () => {
    localStorage.removeItem('skillswap_token');
    localStorage.removeItem('skillswap_user');
    setUser(null);
  };

  const updateProfile = (updates) => {
    const updatedUser = { ...user, ...updates };
    localStorage.setItem('skillswap_user', JSON.stringify(updatedUser));
    setUser(updatedUser);
    return { success: true };
  };

  const value = {
    user,
    loading,
    login,
    signup,
    logout,
    updateProfile,
    isAuthenticated: !!user
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};