import React, { useState } from 'react';
import { Users, FileText, Flag, BarChart2, Settings, Shield, TrendingUp, AlertCircle, CheckCircle, XCircle } from 'lucide-react';
import './AdminPage.css';

const AdminPage = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const stats = [
    { label: 'Total Users', value: '12,456', change: '+12%', icon: <Users size={24} />, color: 'primary' },
    { label: 'Active Swaps', value: '2,341', change: '+8%', icon: <FileText size={24} />, color: 'success' },
    { label: 'Pending Reports', value: '23', change: '-5%', icon: <Flag size={24} />, color: 'warning' },
    { label: 'Monthly Revenue', value: '$45,678', change: '+15%', icon: <BarChart2 size={24} />, color: 'primary' }
  ];

  const recentUsers = [
    { id: 1, name: 'John Doe', email: 'john@example.com', joined: '2 hours ago', status: 'active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', joined: '5 hours ago', status: 'active' },
    { id: 3, name: 'Bob Wilson', email: 'bob@example.com', joined: '1 day ago', status: 'suspended' },
    { id: 4, name: 'Alice Brown', email: 'alice@example.com', joined: '2 days ago', status: 'active' }
  ];

  const reports = [
    { id: 1, reporter: 'Sarah Wilson', reported: 'Mike Johnson', reason: 'Inappropriate behavior', date: '2 hours ago', status: 'pending' },
    { id: 2, reporter: 'Emma Davis', reported: 'Tom Harris', reason: 'Spam messages', date: '1 day ago', status: 'reviewing' },
    { id: 3, reporter: 'Alex Kim', reported: 'Lisa Chen', reason: 'Fake profile', date: '2 days ago', status: 'resolved' }
  ];

  return (
    <div className="admin-page">
      <div className="admin-header">
        <div className="header-left">
          <Shield size={28} />
          <div>
            <h1>Admin Panel</h1>
            <p>Manage and monitor the SkillSwap platform</p>
          </div>
        </div>
        <button className="settings-btn">
          <Settings size={18} />
        </button>
      </div>

      {/* Stats Grid */}
      <div className="admin-stats">
        {stats.map((stat, index) => (
          <div key={index} className={`stat-card ${stat.color}`}>
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-content">
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
              <span className={`stat-change ${stat.change.startsWith('+') ? 'positive' : 'negative'}`}>
                <TrendingUp size={12} />
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="admin-tabs">
        <button className={activeTab === 'dashboard' ? 'active' : ''} onClick={() => setActiveTab('dashboard')}>
          <BarChart2 size={18} />
          Dashboard
        </button>
        <button className={activeTab === 'users' ? 'active' : ''} onClick={() => setActiveTab('users')}>
          <Users size={18} />
          Users
        </button>
        <button className={activeTab === 'reports' ? 'active' : ''} onClick={() => setActiveTab('reports')}>
          <Flag size={18} />
          Reports
        </button>
        <button className={activeTab === 'skills' ? 'active' : ''} onClick={() => setActiveTab('skills')}>
          <FileText size={18} />
          Skills
        </button>
      </div>

      {/* Content */}
      <div className="admin-content">
        {activeTab === 'dashboard' && (
          <div className="dashboard-content">
            <div className="chart-section">
              <div className="chart-card">
                <h3>User Growth</h3>
                <div className="chart-placeholder">
                  <div className="bar-chart">
                    {[65, 78, 85, 92, 88, 95, 100].map((height, i) => (
                      <div key={i} className="bar" style={{ height: `${height}%` }}></div>
                    ))}
                  </div>
                  <div className="chart-labels">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                      <span key={day}>{day}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="chart-card">
                <h3>Skill Categories</h3>
                <div className="category-list">
                  {[
                    { name: 'Programming', count: 4521, percent: 35 },
                    { name: 'Design', count: 2341, percent: 18 },
                    { name: 'Marketing', count: 1892, percent: 15 },
                    { name: 'Data Science', count: 1567, percent: 12 },
                    { name: 'Other', count: 2535, percent: 20 }
                  ].map((cat, i) => (
                    <div key={i} className="category-item">
                      <div className="category-info">
                        <span className="category-name">{cat.name}</span>
                        <span className="category-count">{cat.count.toLocaleString()}</span>
                      </div>
                      <div className="category-bar">
                        <div className="category-fill" style={{ width: `${cat.percent}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="users-content">
            <div className="table-header">
              <h3>Recent Users</h3>
              <input type="text" placeholder="Search users..." className="search-input" />
            </div>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Email</th>
                  <th>Joined</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {recentUsers.map(user => (
                  <tr key={user.id}>
                    <td>
                      <div className="user-cell">
                        <img src={`https://ui-avatars.com/api/?name=${user.name}&background=6366f1&color=fff`} alt={user.name} />
                        {user.name}
                      </div>
                    </td>
                    <td>{user.email}</td>
                    <td>{user.joined}</td>
                    <td>
                      <span className={`status-badge ${user.status}`}>
                        {user.status === 'active' ? <CheckCircle size={12} /> : <XCircle size={12} />}
                        {user.status}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button className="action-btn view">View</button>
                        <button className="action-btn edit">Edit</button>
                        <button className="action-btn delete">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="reports-content">
            <div className="reports-list">
              {reports.map(report => (
                <div key={report.id} className={`report-card ${report.status}`}>
                  <div className="report-header">
                    <div className="report-info">
                      <h4>{report.reason}</h4>
                      <p>Reported by {report.reporter} • {report.date}</p>
                    </div>
                    <span className={`report-status ${report.status}`}>
                      {report.status === 'pending' && <AlertCircle size={14} />}
                      {report.status === 'reviewing' && <FileText size={14} />}
                      {report.status === 'resolved' && <CheckCircle size={14} />}
                      {report.status}
                    </span>
                  </div>
                  <div className="report-details">
                    <p><strong>Reported User:</strong> {report.reported}</p>
                  </div>
                  <div className="report-actions">
                    <button className="btn-review">Review</button>
                    <button className="btn-resolve">Mark Resolved</button>
                    <button className="btn-dismiss">Dismiss</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'skills' && (
          <div className="skills-content">
            <div className="table-header">
              <h3>Manage Skills</h3>
              <button className="add-btn">+ Add Skill</button>
            </div>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Skill Name</th>
                  <th>Category</th>
                  <th>Users</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { id: 1, name: 'React', category: 'Programming', users: 456, status: 'active' },
                  { id: 2, name: 'Python', category: 'Programming', users: 521, status: 'active' },
                  { id: 3, name: 'UI/UX Design', category: 'Design', users: 382, status: 'active' },
                  { id: 4, name: 'Machine Learning', category: 'Data Science', users: 278, status: 'pending' }
                ].map(skill => (
                  <tr key={skill.id}>
                    <td>{skill.name}</td>
                    <td>{skill.category}</td>
                    <td>{skill.users}</td>
                    <td>
                      <span className={`status-badge ${skill.status}`}>{skill.status}</span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button className="action-btn edit">Edit</button>
                        <button className="action-btn delete">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPage;