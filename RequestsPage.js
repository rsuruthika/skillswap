import React, { useState } from 'react';
import { Clock, CheckCircle, XCircle, Calendar, MessageSquare, ArrowRight, Filter } from 'lucide-react';
import './RequestsPage.css';

const RequestsPage = () => {
  const [activeTab, setActiveTab] = useState('received');
  const [requests, setRequests] = useState({
    received: [
      { 
        id: 1, 
        from: { name: 'Sarah Wilson', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face', rating: 4.9 },
        skillOffered: 'Figma',
        skillRequested: 'React',
        message: 'Hi! I\'d love to learn React from you. I can teach you Figma in exchange!',
        status: 'pending',
        date: '2 hours ago'
      },
      { 
        id: 2, 
        from: { name: 'Mike Chen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face', rating: 4.8 },
        skillOffered: 'Python',
        skillRequested: 'Node.js',
        message: 'Hey! I saw you\'re teaching Node.js. Would love to exchange for Python lessons.',
        status: 'pending',
        date: '5 hours ago'
      },
      { 
        id: 3, 
        from: { name: 'Emma Rodriguez', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face', rating: 4.7 },
        skillOffered: 'Digital Marketing',
        skillRequested: 'Web Development',
        message: 'I can help you with marketing strategies while learning web dev!',
        status: 'accepted',
        date: '1 day ago'
      }
    ],
    sent: [
      { 
        id: 4, 
        to: { name: 'Alex Kim', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face', rating: 4.8 },
        skillOffered: 'React',
        skillRequested: 'Flutter',
        message: 'I\'d love to learn Flutter! Can teach React in return.',
        status: 'pending',
        date: '1 day ago'
      },
      { 
        id: 5, 
        to: { name: 'David Park', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face', rating: 4.6 },
        skillOffered: 'Node.js',
        skillRequested: 'Machine Learning',
        message: 'Interested in ML. Can help with backend development.',
        status: 'accepted',
        date: '3 days ago'
      }
    ],
    ongoing: [
      {
        id: 6,
        partner: { name: 'Emma Rodriguez', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face' },
        skillTeaching: 'Web Development',
        skillLearning: 'Digital Marketing',
        sessionsCompleted: 3,
        totalSessions: 8,
        nextSession: 'Tomorrow, 2:00 PM',
        progress: 37
      },
      {
        id: 7,
        partner: { name: 'David Park', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face' },
        skillTeaching: 'Node.js',
        skillLearning: 'Machine Learning',
        sessionsCompleted: 5,
        totalSessions: 10,
        nextSession: 'Friday, 4:00 PM',
        progress: 50
      }
    ]
  });

  const handleAccept = (id) => {
    setRequests(prev => ({
      ...prev,
      received: prev.received.map(r => 
        r.id === id ? { ...r, status: 'accepted' } : r
      )
    }));
  };

  const handleReject = (id) => {
    setRequests(prev => ({
      ...prev,
      received: prev.received.filter(r => r.id !== id)
    }));
  };

  return (
    <div className="requests-page">
      <div className="requests-header">
        <h1>Skill Swap Requests</h1>
        <p>Manage your skill exchange requests and ongoing sessions</p>
      </div>

      {/* Tabs */}
      <div className="requests-tabs">
        <button 
          className={`tab-btn ${activeTab === 'received' ? 'active' : ''}`}
          onClick={() => setActiveTab('received')}
        >
          <Clock size={18} />
          Received
          <span className="badge">{requests.received.filter(r => r.status === 'pending').length}</span>
        </button>
        <button 
          className={`tab-btn ${activeTab === 'sent' ? 'active' : ''}`}
          onClick={() => setActiveTab('sent')}
        >
          <ArrowRight size={18} />
          Sent
        </button>
        <button 
          className={`tab-btn ${activeTab === 'ongoing' ? 'active' : ''}`}
          onClick={() => setActiveTab('ongoing')}
        >
          <Calendar size={18} />
          Ongoing
        </button>
      </div>

      {/* Content */}
      <div className="requests-content">
        {activeTab === 'received' && (
          <div className="requests-list">
            {requests.received.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📭</div>
                <h3>No requests yet</h3>
                <p>When someone sends you a skill swap request, it will appear here</p>
              </div>
            ) : (
              requests.received.map(request => (
                <div key={request.id} className={`request-card ${request.status}`}>
                  <div className="request-header">
                    <div className="user-info">
                      <img src={request.from.avatar} alt={request.from.name} />
                      <div>
                        <h3>{request.from.name}</h3>
                        <span className="rating">⭐ {request.from.rating}</span>
                      </div>
                    </div>
                    <span className="request-date">{request.date}</span>
                  </div>
                  
                  <div className="exchange-info">
                    <div className="skill-box">
                      <span className="label">They offer</span>
                      <span className="skill">{request.skillOffered}</span>
                    </div>
                    <ArrowRight size={20} className="exchange-arrow" />
                    <div className="skill-box">
                      <span className="label">They want</span>
                      <span className="skill">{request.skillRequested}</span>
                    </div>
                  </div>

                  <p className="request-message">"{request.message}"</p>

                  {request.status === 'pending' ? (
                    <div className="request-actions">
                      <button className="btn-accept" onClick={() => handleAccept(request.id)}>
                        <CheckCircle size={18} />
                        Accept
                      </button>
                      <button className="btn-reject" onClick={() => handleReject(request.id)}>
                        <XCircle size={18} />
                        Decline
                      </button>
                      <button className="btn-message">
                        <MessageSquare size={18} />
                        Message
                      </button>
                    </div>
                  ) : (
                    <div className="status-badge accepted">
                      <CheckCircle size={16} />
                      Accepted - Waiting to schedule
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'sent' && (
          <div className="requests-list">
            {requests.sent.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📤</div>
                <h3>No sent requests</h3>
                <p>Find skill partners and send swap requests</p>
              </div>
            ) : (
              requests.sent.map(request => (
                <div key={request.id} className={`request-card ${request.status}`}>
                  <div className="request-header">
                    <div className="user-info">
                      <img src={request.to.avatar} alt={request.to.name} />
                      <div>
                        <h3>{request.to.name}</h3>
                        <span className="rating">⭐ {request.to.rating}</span>
                      </div>
                    </div>
                    <span className={`status-indicator ${request.status}`}>
                      {request.status === 'pending' ? '⏳ Pending' : '✓ Accepted'}
                    </span>
                  </div>
                  
                  <div className="exchange-info">
                    <div className="skill-box">
                      <span className="label">You offer</span>
                      <span className="skill">{request.skillOffered}</span>
                    </div>
                    <ArrowRight size={20} className="exchange-arrow" />
                    <div className="skill-box">
                      <span className="label">You want</span>
                      <span className="skill">{request.skillRequested}</span>
                    </div>
                  </div>

                  <p className="request-message">"{request.message}"</p>
                  <span className="request-date">Sent {request.date}</span>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'ongoing' && (
          <div className="ongoing-list">
            {requests.ongoing.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📚</div>
                <h3>No ongoing exchanges</h3>
                <p>Accept requests to start skill exchange sessions</p>
              </div>
            ) : (
              requests.ongoing.map(exchange => (
                <div key={exchange.id} className="ongoing-card">
                  <div className="ongoing-header">
                    <div className="partner-info">
                      <img src={exchange.partner.avatar} alt={exchange.partner.name} />
                      <div>
                        <h3>{exchange.partner.name}</h3>
                        <span className="next-session">
                          <Calendar size={14} />
                          Next: {exchange.nextSession}
                        </span>
                      </div>
                    </div>
                    <button className="btn-message">
                      <MessageSquare size={18} />
                    </button>
                  </div>

                  <div className="exchange-skills">
                    <div className="skill-item">
                      <span className="skill-label">You're teaching</span>
                      <span className="skill-name">{exchange.skillTeaching}</span>
                    </div>
                    <div className="skill-item">
                      <span className="skill-label">You're learning</span>
                      <span className="skill-name">{exchange.skillLearning}</span>
                    </div>
                  </div>

                  <div className="progress-section">
                    <div className="progress-header">
                      <span>Progress</span>
                      <span>{exchange.sessionsCompleted}/{exchange.totalSessions} sessions</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${exchange.progress}%` }}></div>
                    </div>
                  </div>

                  <div className="ongoing-actions">
                    <button className="btn-schedule">Schedule Session</button>
                    <button className="btn-complete">Mark Complete</button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default RequestsPage;