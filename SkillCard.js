import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Users, Clock } from 'lucide-react';
import './SkillCard.css';

const SkillCard = ({ skill, user }) => {
  return (
    <Link to={user ? `/profile/${user.id}` : `/skill/${skill.id}`} className="skill-card">
      <div className="skill-card-header">
        <span className="skill-category">{skill.category}</span>
        <span className="skill-popularity">
          <Star size={14} /> {skill.popularity}%
        </span>
      </div>
      
      <h3 className="skill-name">{skill.name}</h3>
      
      {user && (
        <div className="skill-user">
          <img src={user.avatar} alt={user.name} className="skill-user-avatar" />
          <div className="skill-user-info">
            <span className="skill-user-name">{user.name}</span>
            <div className="skill-user-rating">
              <Star size={12} /> {user.rating} ({user.reviewCount} reviews)
            </div>
          </div>
        </div>
      )}
      
      <div className="skill-meta">
        <span><Users size={14} /> {skill.usersOffering} teachers</span>
      </div>
      
      <button className="skill-card-btn">View Details</button>
    </Link>
  );
};

export default SkillCard;