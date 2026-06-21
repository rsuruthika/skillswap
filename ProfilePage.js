import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  MapPin, Calendar, Clock, Star, Award, Edit2, Camera, Plus, X,
  Github, Linkedin, Globe, Save
} from 'lucide-react';
import './ProfilePage.css';

const ProfilePage = () => {
  const { user, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('about');
  const [editData, setEditData] = useState({
    bio: user?.bio || '',
    location: user?.location || '',
    availability: user?.availability || 'Flexible',
    skillsOffered: user?.skillsOffered || [],
    skillsWanted: user?.skillsWanted || []
  });
  const [newSkillOffered, setNewSkillOffered] = useState('');
  const [newSkillWanted, setNewSkillWanted] = useState('');

  const handleSave = () => {
    updateProfile(editData);
    setIsEditing(false);
  };

  const addSkillOffered = () => {
    if (newSkillOffered.trim()) {
      setEditData(prev => ({
        ...prev,
        skillsOffered: [...prev.skillsOffered, newSkillOffered.trim()]
      }));
      setNewSkillOffered('');
    }
  };

  const removeSkillOffered = (skill) => {
    setEditData(prev => ({
      ...prev,
      skillsOffered: prev.skillsOffered.filter(s => s !== skill)
    }));
  };

  const addSkillWanted = () => {
    if (newSkillWanted.trim()) {
      setEditData(prev => ({
        ...prev,
        skillsWanted: [...prev.skillsWanted, newSkillWanted.trim()]
      }));
      setNewSkillWanted('');
    }
  };

  const removeSkillWanted = (skill) => {
    setEditData(prev => ({
      ...prev,
      skillsWanted: prev.skillsWanted.filter(s => s !== skill)
    }));
  };

  const reviews = [
    { id: 1, author: 'Sarah Wilson', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop&crop=face', rating: 5, comment: 'Excellent teacher! Explained React concepts clearly and patiently.', date: '1 week ago' },
    { id: 2, author: 'Mike Chen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face', rating: 5, comment: 'Great session on Node.js. Very knowledgeable and helpful.', date: '2 weeks ago' }
  ];

  return (
    <div className="profile-page">
      {/* Cover Photo */}
      <div className="profile-cover">
        <div className="cover-gradient"></div>
        <button className="edit-cover-btn">
          <Camera size={18} />
        </button>
      </div>

      {/* Profile Header */}
      <div className="profile-header">
        <div className="profile-avatar-section">
          <div className="avatar-container">
            <img src={user?.avatar} alt={user?.name} className="profile-avatar" />
            <button className="edit-avatar-btn">
              <Camera size={16} />
            </button>
          </div>
          <div className="profile-info">
            <h1>{user?.name}</h1>
            <div className="profile-meta">
              <span><MapPin size={14} /> {user?.location}</span>
              <span><Calendar size={14} /> Joined {user?.joinedDate}</span>
            </div>
            <div className="profile-stats">
              <div className="stat">
                <Star size={16} className="star-icon" />
                <span className="value">{user?.rating}</span>
                <span className="label">({user?.reviewCount} reviews)</span>
              </div>
              <div className="stat">
                <Award size={16} className="level-icon" />
                <span className="value">Level {user?.level}</span>
              </div>
              <div className="stat">
                <span className="xp-value">{user?.xp} XP</span>
              </div>
            </div>
          </div>
        </div>
        <button className="edit-profile-btn" onClick={() => setIsEditing(!isEditing)}>
          {isEditing ? <><X size={18} /> Cancel</> : <><Edit2 size={18} /> Edit Profile</>}
        </button>
      </div>

      {/* Badges */}
      <div className="profile-badges">
        {user?.badges?.map((badge, index) => (
          <span key={index} className="badge">{badge}</span>
        ))}
      </div>

      {/* Tabs */}
      <div className="profile-tabs">
        <button 
          className={`tab-btn ${activeTab === 'about' ? 'active' : ''}`}
          onClick={() => setActiveTab('about')}
        >
          About
        </button>
        <button 
          className={`tab-btn ${activeTab === 'skills' ? 'active' : ''}`}
          onClick={() => setActiveTab('skills')}
        >
          Skills
        </button>
        <button 
          className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
          onClick={() => setActiveTab('reviews')}
        >
          Reviews
        </button>
      </div>

      {/* Tab Content */}
      <div className="profile-content">
        {activeTab === 'about' && (
          <div className="about-section">
            <div className="about-card">
              <h3>Bio</h3>
              {isEditing ? (
                <textarea
                  value={editData.bio}
                  onChange={(e) => setEditData(prev => ({ ...prev, bio: e.target.value }))}
                  placeholder="Tell others about yourself..."
                  rows={4}
                />
              ) : (
                <p>{user?.bio || 'No bio yet.'}</p>
              )}
            </div>

            <div className="about-card">
              <h3>Details</h3>
              <div className="details-grid">
                <div className="detail-item">
                  <MapPin size={18} />
                  <span className="label">Location</span>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editData.location}
                      onChange={(e) => setEditData(prev => ({ ...prev, location: e.target.value }))}
                      placeholder="Your location"
                    />
                  ) : (
                    <span className="value">{user?.location || 'Not specified'}</span>
                  )}
                </div>
                <div className="detail-item">
                  <Clock size={18} />
                  <span className="label">Availability</span>
                  {isEditing ? (
                    <select
                      value={editData.availability}
                      onChange={(e) => setEditData(prev => ({ ...prev, availability: e.target.value }))}
                    >
                      <option value="Flexible">Flexible</option>
                      <option value="Weekdays">Weekdays</option>
                      <option value="Weekends">Weekends</option>
                      <option value="Evenings">Evenings</option>
                    </select>
                  ) : (
                    <span className="value">{user?.availability}</span>
                  )}
                </div>
              </div>
            </div>

            <div className="about-card">
              <h3>Portfolio Links</h3>
              <div className="portfolio-links">
                <a href="#" className="portfolio-link">
                  <Github size={18} /> GitHub
                </a>
                <a href="#" className="portfolio-link">
                  <Linkedin size={18} /> LinkedIn
                </a>
                <a href="#" className="portfolio-link">
                  <Globe size={18} /> Portfolio
                </a>
              </div>
            </div>

            {isEditing && (
              <button className="save-btn" onClick={handleSave}>
                <Save size={18} /> Save Changes
              </button>
            )}
          </div>
        )}

        {activeTab === 'skills' && (
          <div className="skills-section">
            <div className="skills-card">
              <h3>Skills I Can Teach</h3>
              <div className="skills-list">
                {(isEditing ? editData.skillsOffered : user?.skillsOffered)?.map((skill, index) => (
                  <span key={index} className="skill-tag teaches">
                    {skill}
                    {isEditing && (
                      <button onClick={() => removeSkillOffered(skill)}>
                        <X size={14} />
                      </button>
                    )}
                  </span>
                ))}
              </div>
              {isEditing && (
                <div className="add-skill">
                  <input
                    type="text"
                    placeholder="Add a skill..."
                    value={newSkillOffered}
                    onChange={(e) => setNewSkillOffered(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addSkillOffered()}
                  />
                  <button onClick={addSkillOffered}><Plus size={18} /></button>
                </div>
              )}
            </div>

            <div className="skills-card">
              <h3>Skills I Want to Learn</h3>
              <div className="skills-list">
                {(isEditing ? editData.skillsWanted : user?.skillsWanted)?.map((skill, index) => (
                  <span key={index} className="skill-tag wants">
                    {skill}
                    {isEditing && (
                      <button onClick={() => removeSkillWanted(skill)}>
                        <X size={14} />
                      </button>
                    )}
                  </span>
                ))}
              </div>
              {isEditing && (
                <div className="add-skill">
                  <input
                    type="text"
                    placeholder="Add a skill..."
                    value={newSkillWanted}
                    onChange={(e) => setNewSkillWanted(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addSkillWanted()}
                  />
                  <button onClick={addSkillWanted}><Plus size={18} /></button>
                </div>
              )}
            </div>

            {isEditing && (
              <button className="save-btn" onClick={handleSave}>
                <Save size={18} /> Save Changes
              </button>
            )}
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="reviews-section">
            <div className="reviews-summary">
              <div className="rating-big">
                <Star size={32} fill="currentColor" />
                <span>{user?.rating}</span>
              </div>
              <div className="rating-details">
                <span>Based on {user?.reviewCount} reviews</span>
              </div>
            </div>

            <div className="reviews-list">
              {reviews.map(review => (
                <div key={review.id} className="review-card">
                  <div className="review-header">
                    <img src={review.avatar} alt={review.author} />
                    <div>
                      <h4>{review.author}</h4>
                      <div className="review-rating">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} size={12} fill="currentColor" />
                        ))}
                      </div>
                    </div>
                    <span className="review-date">{review.date}</span>
                  </div>
                  <p>{review.comment}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;