import React from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, Clock, Award } from 'lucide-react';
import './UserCard.css';

const UserCard = ({ user, showMatchScore, matchScore, matchedSkills }) => {
  return (
    <div className="user-card">
      {showMatchScore && (
        <div className="match-score-badge">
          {matchScore}% Match
        </div>
      )}
      
      <div className="user-card-header">
        <img src={user.avatar} alt={user.name} className="user-card-avatar" />
        <div className="user-card-info">
          <h3 className="user-card-name">{user.name}</h3>
          <div className="user-card-location">
            <MapPin size={14} /> {user.location}
          </div>
        </div>
      </div>
      
      <p className="user-card-bio">{user.bio}</p>
      
      <div className="user-card-stats">
        <div className="user-stat">
          <Star size={14} className="star-icon" />
          <span>{user.rating}</span>
          <span className="stat-label">({user.reviewCount})</span>
        </div>
        <div className="user-stat">
          <Award size={14} className="level-icon" />
          <span>Level {user.level}</span>
        </div>
        <div className="user-stat">
          <Clock size={14} />
          <span>{user.availability}</span>
        </div>
      </div>
      
      <div className="user-card-skills">
        <div className="skills-section">
          <span className="skills-label">Teaches:</span>
          <div className="skills-tags">
            {user.skillsOffered.slice(0, 3).map((skill, i) => (
              <span key={i} className="skill-tag teaches">{skill}</span>
            ))}
          </div>
        </div>
        <div className="skills-section">
          <span className="skills-label">Wants:</span>
          <div className="skills-tags">
            {user.skillsWanted.slice(0, 3).map((skill, i) => (
              <span key={i} className="skill-tag wants">{skill}</span>
            ))}
          </div>
        </div>
      </div>
      
      {matchedSkills && (
        <div className="matched-skills">
          <div className="match-item">
            <span className="match-label">You teach:</span>
            <span className="match-value">{matchedSkills.offer}</span>
          </div>
          <div className="match-arrow">→</div>
          <div className="match-item">
            <span className="match-label">They teach:</span>
            <span className="match-value">{matchedSkills.want}</span>
          </div>
        </div>
      )}
      
      <div className="user-card-actions">
        <Link to={`/profile/${user.id}`} className="btn btn-outline">View Profile</Link>
        <Link to={`/chat/${user.id}`} className="btn btn-primary">Send Request</Link>
      </div>
    </div>
  );
};

export default UserCard;