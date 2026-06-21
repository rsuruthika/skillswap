import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  Home, LayoutDashboard, Search, Users, MessageSquare, Bell, User, Briefcase, Settings, Shield
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) return null;

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { path: '/marketplace', label: 'Marketplace', icon: <Search size={20} /> },
    { path: '/matches', label: 'AI Match', icon: <Users size={20} /> },
    { path: '/requests', label: 'Swap Requests', icon: <MessageSquare size={20} /> },
    { path: '/chat', label: 'Messages', icon: <MessageSquare size={20} /> },
    { path: '/community', label: 'Community', icon: <Users size={20} /> },
    { path: '/notifications', label: 'Notifications', icon: <Bell size={20} /> },
    { path: '/careers', label: 'Careers', icon: <Briefcase size={20} /> },
    { path: '/profile', label: 'Profile', icon: <User size={20} /> }
  ];

  const adminItems = [
    { path: '/admin', label: 'Admin Panel', icon: <Shield size={20} /> }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <aside className="sidebar">
      <div className="sidebar-content">
        <nav className="sidebar-nav">
          {menuItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`sidebar-link ${isActive(item.path) ? 'active' : ''}`}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        {user.email === 'admin@skillswap.com' && (
          <div className="sidebar-divider">
            <span>Admin</span>
          </div>
        )}

        {user.email === 'admin@skillswap.com' && (
          <nav className="sidebar-nav">
            {adminItems.map(item => (
              <Link
                key={item.path}
                to={item.path}
                className={`sidebar-link ${isActive(item.path) ? 'active' : ''}`}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
        )}
      </div>

      <div className="sidebar-footer">
        <Link to="/settings" className="sidebar-link">
          <Settings size={20} />
          <span>Settings</span>
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;