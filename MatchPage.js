import React, { useState, useEffect } from 'react';
import { Sparkles, RefreshCw, Filter, X, Zap, Users, Star } from 'lucide-react';
import UserCard from '../../components/common/UserCard';
import { usersAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import './MatchPage.css';

const MatchPage = () => {
  const { user } = useAuth();
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [filterMode, setFilterMode] = useState('all');

  useEffect(() => {
    loadMatches();
  }, []);

  const loadMatches = async () => {
    setLoading(true);
    try {
      const matchesData = await usersAPI.getMatches(user?.id);
      setMatches(matchesData);
    } catch (error) {
      console.error('Failed to load matches:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadMatches();
    setTimeout(() => setRefreshing(false), 1000);
  };

  const filteredMatches = matches.filter(match => {
    if (filterMode === 'all') return true;
    if (filterMode === 'high') return match.compatibility >= 85;
    if (filterMode === 'medium') return match.compatibility >= 70 && match.compatibility < 85;
    return true;
  });

  return (
    <div className="match-page">
      <div className="match-header">
        <div className="header-content">
          <div className="header-icon">
            <Sparkles size={32} />
          </div>
          <div>
            <h1>AI Skill Matching</h1>
            <p>Find your perfect skill exchange partner with AI-powered matching</p>
          </div>
        </div>
        <button className={`refresh-btn ${refreshing ? 'refreshing' : ''}`} onClick={handleRefresh}>
          <RefreshCw size={18} />
          Refresh Matches
        </button>
      </div>

      {/* How It Works */}
      <div className="match-info">
        <div className="info-card">
          <Zap size={24} className="info-icon" />
          <div>
            <h3>Smart Matching</h3>
            <p>Our AI analyzes skills, experience, and availability to find the best matches.</p>
          </div>
        </div>
        <div className="info-card">
          <Users size={24} className="info-icon" />
          <div>
            <h3>Mutual Benefit</h3>
            <p>We find partners who want to learn what you teach and teach what you want to learn.</p>
          </div>
        </div>
        <div className="info-card">
          <Star size={24} className="info-icon" />
          <div>
            <h3>Compatibility Score</h3>
            <p>Higher scores mean better skill alignment and learning potential.</p>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="match-filters">
        <button 
          className={`filter-tab ${filterMode === 'all' ? 'active' : ''}`}
          onClick={() => setFilterMode('all')}
        >
          All Matches
        </button>
        <button 
          className={`filter-tab ${filterMode === 'high' ? 'active' : ''}`}
          onClick={() => setFilterMode('high')}
        >
          High Compatibility (85%+)
        </button>
        <button 
          className={`filter-tab ${filterMode === 'medium' ? 'active' : ''}`}
          onClick={() => setFilterMode('medium')}
        >
          Good Match (70-84%)
        </button>
      </div>

      {/* Matches Grid */}
      {loading ? (
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Finding your perfect matches...</p>
        </div>
      ) : filteredMatches.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <h3>No matches found</h3>
          <p>Complete your profile with more skills to get better matches</p>
        </div>
      ) : (
        <div className="matches-grid">
          {filteredMatches.map((match, index) => (
            <UserCard 
              key={match.user.id}
              user={match.user}
              showMatchScore={true}
              matchScore={match.compatibility}
              matchedSkills={match.matchedSkills}
            />
          ))}
        </div>
      )}

      {/* Match Details Modal */}
      {selectedMatch && (
        <div className="match-modal-overlay" onClick={() => setSelectedMatch(null)}>
          <div className="match-modal" onClick={e => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setSelectedMatch(null)}>
              <X size={20} />
            </button>
            <div className="modal-content">
              {/* Modal content here */}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MatchPage;