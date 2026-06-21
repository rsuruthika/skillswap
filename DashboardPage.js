import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  TrendingUp, BookOpen, Users, Clock, Star, Award, Zap, 
  Calendar, MessageSquare, ArrowRight, ChevronRight, Target
} from 'lucide-react';
import './DashboardPage.css';

const DashboardPage = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    skillsLearning: 3,
    skillsTeaching: 2,
    completedSessions: 15,
    hoursLearned: 24,
    hoursTaught: 18,
    currentStreak: 7
  });

  const upcomingSessions = [
    { id: 1, skill: 'React', with: 'Sarah Wilson', time: 'Today, 3:00 PM', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop&crop=face' },
    { id: 2, skill: 'Python', with: 'Mike Chen', time: 'Tomorrow, 10:00 AM', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face' }
  ];

  const recentActivity = [
    { type: 'session', message: 'Completed React session with Sarah', time: '2 hours ago' },
    { type: 'badge', message: 'Earned "Quick Learner" badge!', time: '1 day ago' },
    { type: 'match', message: 'New match found: Mike wants to learn Node.js', time: '2 days ago' },
    { type: 'review', message: 'Received 5-star review from Emma', time: '3 days ago' }
  ];

  const achievements = [
    { name: 'Quick Learner', icon: '⚡', earned: true },
    { name: 'Top Teacher', icon: '👨‍🏫', earned: true },
    { name: 'Community Star', icon: '⭐', earned: true },
    { name: 'Expert Level', icon: '🏆', earned: false, progress: 75 }
  ];

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div className="welcome-section">
          <h1>Welcome back, {user?.name?.split(' ')[0]}! 👋</h1>
          <p>Continue your learning journey and connect with skill partners.</p>
        </div>
        <div className="streak-badge">
          <Zap size={20} />
          <span>{stats.currentStreak} day streak!</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon learning">
            <BookOpen size={24} />
          </div>
          <div className="stat-content">
            <span className="stat-value">{stats.skillsLearning}</span>
            <span className="stat-label">Skills Learning</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon teaching">
            <Users size={24} />
          </div>
          <div className="stat-content">
            <span className="stat-value">{stats.skillsTeaching}</span>
            <span className="stat-label">Skills Teaching</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon sessions">
            <Clock size={24} />
          </div>
          <div className="stat-content">
            <span className="stat-value">{stats.completedSessions}</span>
            <span className="stat-label">Completed Sessions</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon progress">
            <TrendingUp size={24} />
          </div>
          <div className="stat-content">
            <span className="stat-value">{stats.hoursLearned + stats.hoursTaught}h</span>
            <span className="stat-label">Total Time Exchanged</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="dashboard-content">
        {/* Left Column */}
        <div className="dashboard-main">
          {/* Upcoming Sessions */}
          <section className="dashboard-section">
            <div className="section-header">
              <h2><Calendar size={20} /> Upcoming Sessions</h2>
              <Link to="/requests">View All <ChevronRight size={16} /></Link>
            </div>
            <div className="sessions-list">
              {upcomingSessions.map(session => (
                <div key={session.id} className="session-card">
                  <img src={session.avatar} alt={session.with} className="session-avatar" />
                  <div className="session-info">
                    <h3>{session.skill} Session</h3>
                    <p>with {session.with}</p>
                  </div>
                  <div className="session-time">
                    <Clock size={14} />
                    <span>{session.time}</span>
                  </div>
                  <button className="join-btn">Join</button>
                </div>
              ))}
            </div>
          </section>

          {/* Learning Progress */}
          <section className="dashboard-section">
            <div className="section-header">
              <h2><Target size={20} /> Learning Progress</h2>
              <Link to="/profile">Edit Goals <ChevronRight size={16} /></Link>
            </div>
            <div className="progress-cards">
              <div className="progress-card">
                <div className="progress-header">
                  <span className="skill-name">React</span>
                  <span className="progress-percent">75%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '75%' }}></div>
                </div>
                <p className="progress-notes">12 sessions completed • 3 projects built</p>
              </div>
              <div className="progress-card">
                <div className="progress-header">
                  <span className="skill-name">Python</span>
                  <span className="progress-percent">45%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '45%' }}></div>
                </div>
                <p className="progress-notes">6 sessions completed • 2 projects built</p>
              </div>
              <div className="progress-card">
                <div className="progress-header">
                  <span className="skill-name">Machine Learning</span>
                  <span className="progress-percent">20%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '20%' }}></div>
                </div>
                <p className="progress-notes">3 sessions completed • Learning basics</p>
              </div>
            </div>
          </section>

          {/* Recent Activity */}
          <section className="dashboard-section">
            <div className="section-header">
              <h2><Clock size={20} /> Recent Activity</h2>
            </div>
            <div className="activity-list">
              {recentActivity.map((activity, index) => (
                <div key={index} className="activity-item">
                  <div className={`activity-icon ${activity.type}`}>
                    {activity.type === 'session' && <BookOpen size={16} />}
                    {activity.type === 'badge' && <Award size={16} />}
                    {activity.type === 'match' && <Users size={16} />}
                    {activity.type === 'review' && <Star size={16} />}
                  </div>
                  <div className="activity-content">
                    <p>{activity.message}</p>
                    <span className="activity-time">{activity.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column */}
        <div className="dashboard-sidebar">
          {/* Profile Card */}
          <div className="profile-card">
            <div className="profile-header">
              <img src={user?.avatar} alt={user?.name} className="profile-avatar" />
              <div className="profile-info">
                <h3>{user?.name}</h3>
                <span className="profile-level">
                  <Award size={14} /> Level {user?.level}
                </span>
              </div>
            </div>
            <div className="profile-stats">
              <div className="profile-stat">
                <span className="value">{user?.rating}</span>
                <span className="label">Rating</span>
              </div>
              <div className="profile-stat">
                <span className="value">{user?.reviewCount}</span>
                <span className="label">Reviews</span>
              </div>
              <div className="profile-stat">
                <span className="value">{user?.xp}</span>
                <span className="label">XP</span>
              </div>
            </div>
            <Link to="/profile" className="edit-profile-btn">Edit Profile</Link>
          </div>

          {/* Achievements */}
          <div className="achievements-card">
            <h3>Achievements</h3>
            <div className="achievements-grid">
              {achievements.map((badge, index) => (
                <div key={index} className={`achievement ${badge.earned ? 'earned' : ''}`}>
                  <span className="achievement-icon">{badge.icon}</span>
                  <span className="achievement-name">{badge.name}</span>
                  {!badge.earned && badge.progress && (
                    <div className="achievement-progress">
                      <div className="mini-progress">
                        <div className="mini-fill" style={{ width: `${badge.progress}%` }}></div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="quick-actions">
            <h3>Quick Actions</h3>
            <Link to="/matches" className="quick-action-btn primary">
              <Users size={18} />
              Find New Matches
            </Link>
            <Link to="/marketplace" className="quick-action-btn">
              <BookOpen size={18} />
              Explore Skills
            </Link>
            <Link to="/chat" className="quick-action-btn">
              <MessageSquare size={18} />
              Messages
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;