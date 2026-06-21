import React from 'react';
import { useNotification } from '../../context/NotificationContext';
import { Bell, Users, MessageSquare, Calendar, Award, Check, Trash2 } from 'lucide-react';
import './NotificationsPage.css';

const NotificationsPage = () => {
  const { notifications, markAsRead, markAllAsRead, clearNotification } = useNotification();

  const getIcon = (type) => {
    switch (type) {
      case 'match': return <Users size={18} />;
      case 'request': return <MessageSquare size={18} />;
      case 'message': return <MessageSquare size={18} />;
      case 'session': return <Calendar size={18} />;
      case 'achievement': return <Award size={18} />;
      default: return <Bell size={18} />;
    }
  };

  const formatTime = (date) => {
    const now = new Date();
    const diff = now - new Date(date);
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  return (
    <div className="notifications-page">
      <div className="notifications-header">
        <h1>Notifications</h1>
        <button className="mark-all-btn" onClick={markAllAsRead}>
          <Check size={16} />
          Mark all as read
        </button>
      </div>

      <div className="notifications-list">
        {notifications.length === 0 ? (
          <div className="empty-state">
            <Bell size={48} />
            <h3>No notifications</h3>
            <p>You're all caught up!</p>
          </div>
        ) : (
          notifications.map(notification => (
            <div 
              key={notification.id} 
              className={`notification-item ${!notification.read ? 'unread' : ''}`}
            >
              <div className={`notification-icon ${notification.type}`}>
                {getIcon(notification.type)}
              </div>
              <div className="notification-content">
                <p>{notification.message}</p>
                <span className="notification-time">{formatTime(notification.timestamp)}</span>
              </div>
              <div className="notification-actions">
                {!notification.read && (
                  <button className="mark-read-btn" onClick={() => markAsRead(notification.id)}>
                    <Check size={16} />
                  </button>
                )}
                <button className="delete-btn" onClick={() => clearNotification(notification.id)}>
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;