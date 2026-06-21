import React, { createContext, useContext, useState, useCallback } from 'react';

const NotificationContext = createContext(null);

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'match', message: 'New skill match found! Sarah wants to learn React.', read: false, timestamp: new Date(Date.now() - 300000) },
    { id: 2, type: 'request', message: 'Mike sent you a skill swap request for Python.', read: false, timestamp: new Date(Date.now() - 3600000) },
    { id: 3, type: 'message', message: 'New message from Emma about your teaching session.', read: false, timestamp: new Date(Date.now() - 7200000) },
    { id: 4, type: 'session', message: 'Reminder: Your session with Alex starts in 1 hour.', read: true, timestamp: new Date(Date.now() - 86400000) },
    { id: 5, type: 'achievement', message: 'Congratulations! You earned the "Quick Learner" badge!', read: true, timestamp: new Date(Date.now() - 172800000) }
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const addNotification = useCallback((notification) => {
    setNotifications(prev => [{
      id: Date.now(),
      read: false,
      timestamp: new Date(),
      ...notification
    }, ...prev]);
  }, []);

  const markAsRead = useCallback((id) => {
    setNotifications(prev => prev.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  }, []);

  const clearNotification = useCallback((id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  return (
    <NotificationContext.Provider value={{
      notifications,
      unreadCount,
      addNotification,
      markAsRead,
      markAllAsRead,
      clearNotification
    }}>
      {children}
    </NotificationContext.Provider>
  );
};