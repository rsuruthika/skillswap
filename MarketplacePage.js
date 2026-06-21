import React, { useState, useEffect } from 'react';
import { Search, Filter, Grid, List, ChevronDown, X } from 'lucide-react';
import SkillCard from '../../components/common/SkillCard';
import { skillsAPI, usersAPI } from '../../services/api';
import './MarketplacePage.css';

const MarketplacePage = () => {
  const [skills, setSkills] = useState([]);
  const [filteredSkills, setFilteredSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('popularity');

  const categories = ['All', 'Programming', 'Design', 'Data Science', 'Marketing', 'Business', 'Creative', 'Language'];

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    filterSkills();
  }, [skills, searchQuery, selectedCategory, sortBy]);

  const loadData = async () => {
    try {
      const skillsData = await skillsAPI.getAll();
      setSkills(skillsData);
      setFilteredSkills(skillsData);
    } catch (error) {
      console.error('Failed to load skills:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterSkills = () => {
    let filtered = [...skills];

    if (searchQuery) {
      filtered = filtered.filter(skill =>
        skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        skill.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedCategory !== 'All') {
      filtered = filtered.filter(skill => skill.category === selectedCategory);
    }

    filtered.sort((a, b) => {
      if (sortBy === 'popularity') return b.popularity - a.popularity;
      if (sortBy === 'teachers') return b.usersOffering - a.usersOffering;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return 0;
    });

    setFilteredSkills(filtered);
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSortBy('popularity');
  };

  return (
    <div className="marketplace-page">
      <div className="marketplace-header">
        <div className="header-content">
          <h1>Skill Marketplace</h1>
          <p>Discover skills to learn and find the perfect teachers</p>
        </div>
      </div>

      <div className="marketplace-toolbar">
        <div className="search-box">
          <Search size={20} className="search-icon" />
          <input
            type="text"
            placeholder="Search skills..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="clear-search" onClick={() => setSearchQuery('')}>
              <X size={16} />
            </button>
          )}
        </div>

        <div className="toolbar-actions">
          <button className="filter-toggle" onClick={() => setShowFilters(!showFilters)}>
            <Filter size={18} />
            Filters
          </button>

          <div className="sort-select">
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="popularity">Most Popular</option>
              <option value="teachers">Most Teachers</option>
              <option value="name">Alphabetical</option>
            </select>
            <ChevronDown size={16} />
          </div>

          <div className="view-toggle">
            <button 
              className={viewMode === 'grid' ? 'active' : ''} 
              onClick={() => setViewMode('grid')}
            >
              <Grid size={18} />
            </button>
            <button 
              className={viewMode === 'list' ? 'active' : ''} 
              onClick={() => setViewMode('list')}
            >
              <List size={18} />
            </button>
          </div>
        </div>
      </div>

      {showFilters && (
        <div className="filters-panel">
          <div className="filter-group">
            <label>Categories</label>
            <div className="category-chips">
              {categories.map(category => (
                <button
                  key={category}
                  className={`category-chip ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {(selectedCategory !== 'All' || searchQuery) && (
            <button className="clear-filters" onClick={clearFilters}>
              Clear All Filters
            </button>
          )}
        </div>
      )}

      <div className="results-info">
        <span>{filteredSkills.length} skills found</span>
        {selectedCategory !== 'All' && (
          <span className="active-filter">
            in {selectedCategory}
            <button onClick={() => setSelectedCategory('All')}>
              <X size={14} />
            </button>
          </span>
        )}
      </div>

      {loading ? (
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Loading skills...</p>
        </div>
      ) : filteredSkills.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <h3>No skills found</h3>
          <p>Try adjusting your search or filters</p>
          <button className="btn btn-primary" onClick={clearFilters}>Clear Filters</button>
        </div>
      ) : (
        <div className={`skills-grid ${viewMode}`}>
          {filteredSkills.map(skill => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </div>
      )}

      {/* Featured Teachers Section */}
      <section className="featured-teachers">
        <h2>Featured Teachers</h2>
        <p>Learn from our top-rated skill exchange partners</p>
        
        <div className="teachers-grid">
          {[
            { name: 'Sarah Wilson', skill: 'Figma', rating: 4.9, sessions: 32, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face' },
            { name: 'Mike Chen', skill: 'Python', rating: 4.8, sessions: 28, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face' },
            { name: 'Emma Rodriguez', skill: 'Digital Marketing', rating: 4.7, sessions: 24, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face' }
          ].map((teacher, index) => (
            <div key={index} className="teacher-card">
              <img src={teacher.avatar} alt={teacher.name} />
              <div className="teacher-info">
                <h3>{teacher.name}</h3>
                <span className="teacher-skill">{teacher.skill} Expert</span>
                <div className="teacher-stats">
                  <span>⭐ {teacher.rating}</span>
                  <span>📚 {teacher.sessions} sessions</span>
                </div>
              </div>
              <button className="view-profile-btn">View Profile</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default MarketplacePage;