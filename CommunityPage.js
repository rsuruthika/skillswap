import React, { useState } from 'react';
import { Users, MessageSquare, Heart, Share2, Bookmark, Plus, Search, TrendingUp, Clock } from 'lucide-react';
import './CommunityPage.css';

const CommunityPage = () => {
  const [activeTab, setActiveTab] = useState('feed');

  const posts = [
    {
      id: 1,
      author: { name: 'Sarah Wilson', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop&crop=face', role: 'UI/UX Designer' },
      title: 'Best resources for learning React in 2024?',
      content: 'I\'ve been learning React for a few weeks now and I\'m looking for the best resources to deepen my understanding. Any recommendations for intermediate-level tutorials or courses?',
      likes: 24,
      comments: 12,
      time: '2 hours ago',
      tags: ['React', 'Learning']
    },
    {
      id: 2,
      author: { name: 'Mike Chen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face', role: 'Data Scientist' },
      title: 'Machine Learning Roadmap for Beginners',
      content: 'Here\'s a comprehensive roadmap I created for anyone starting their ML journey. It covers Python basics, math fundamentals, and progresses to deep learning. Happy to answer any questions!',
      likes: 56,
      comments: 18,
      time: '5 hours ago',
      tags: ['Machine Learning', 'Python', 'Career'],
      isPinned: true
    },
    {
      id: 3,
      author: { name: 'Emma Rodriguez', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face', role: 'Marketing Specialist' },
      title: 'Just completed my 10th skill swap session!',
      content: 'So excited to share that I\'ve completed 10 sessions teaching Digital Marketing while learning Web Development. This platform has been amazing for my growth. Thank you all!',
      likes: 89,
      comments: 24,
      time: '1 day ago',
      tags: ['Success Story', 'Community'],
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=300&fit=crop'
    }
  ];

  const groups = [
    { id: 1, name: 'Python Developers', members: 1256, image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=100&h=100&fit=crop', weeklyPosts: 42 },
    { id: 2, name: 'UI/UX Designers', members: 892, image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=100&h=100&fit=crop', weeklyPosts: 35 },
    { id: 3, name: 'Web Development', members: 1543, image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=100&h=100&fit=crop', weeklyPosts: 58 },
    { id: 4, name: 'Data Science', members: 678, image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100&h=100&fit=crop', weeklyPosts: 28 },
    { id: 5, name: 'Mobile Development', members: 534, image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=100&h=100&fit=crop', weeklyPosts: 22 },
    { id: 6, name: 'Digital Marketing', members: 423, image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=100&h=100&fit=crop', weeklyPosts: 18 }
  ];

  const trendingTopics = [
    { name: '#ReactJS', posts: 234 },
    { name: '#MachineLearning', posts: 189 },
    { name: '#Python', posts: 156 },
    { name: '#WebDev', posts: 142 },
    { name: '#CareerGrowth', posts: 98 }
  ];

  return (
    <div className="community-page">
      <div className="community-header">
        <h1>Community</h1>
        <p>Connect, learn, and grow with fellow skill enthusiasts</p>
      </div>

      <div className="community-content">
        {/* Main Feed */}
        <div className="feed-section">
          {/* Create Post */}
          <div className="create-post-card">
            <div className="create-post-input">
              <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face" alt="You" />
              <input type="text" placeholder="Start a discussion or share your thoughts..." />
            </div>
            <div className="create-post-actions">
              <button className="create-btn">
                <Plus size={18} />
                Create Post
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="feed-tabs">
            <button className={`tab ${activeTab === 'feed' ? 'active' : ''}`} onClick={() => setActiveTab('feed')}>
              <Clock size={16} />
              Latest
            </button>
            <button className={`tab ${activeTab === 'trending' ? 'active' : ''}`} onClick={() => setActiveTab('trending')}>
              <TrendingUp size={16} />
              Trending
            </button>
          </div>

          {/* Posts */}
          <div className="posts-list">
            {posts.map(post => (
              <div key={post.id} className={`post-card ${post.isPinned ? 'pinned' : ''}`}>
                {post.isPinned && <span className="pinned-badge">📌 Pinned</span>}
                
                <div className="post-header">
                  <img src={post.author.avatar} alt={post.author.name} />
                  <div className="post-author-info">
                    <span className="author-name">{post.author.name}</span>
                    <span className="author-role">{post.author.role}</span>
                    <span className="post-time">{post.time}</span>
                  </div>
                </div>

                <div className="post-content">
                  <h3>{post.title}</h3>
                  <p>{post.content}</p>
                  {post.image && <img src={post.image} alt="" className="post-image" />}
                </div>

                <div className="post-tags">
                  {post.tags.map((tag, i) => (
                    <span key={i} className="tag">{tag}</span>
                  ))}
                </div>

                <div className="post-actions">
                  <button className="action-btn">
                    <Heart size={18} />
                    <span>{post.likes}</span>
                  </button>
                  <button className="action-btn">
                    <MessageSquare size={18} />
                    <span>{post.comments}</span>
                  </button>
                  <button className="action-btn">
                    <Bookmark size={18} />
                  </button>
                  <button className="action-btn">
                    <Share2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="community-sidebar">
          {/* Trending Topics */}
          <div className="sidebar-card">
            <h3><TrendingUp size={18} /> Trending Topics</h3>
            <div className="trending-list">
              {trendingTopics.map((topic, i) => (
                <div key={i} className="trending-item">
                  <span className="topic-name">{topic.name}</span>
                  <span className="topic-posts">{topic.posts} posts</span>
                </div>
              ))}
            </div>
          </div>

          {/* Groups */}
          <div className="sidebar-card">
            <div className="card-header">
              <h3><Users size={18} /> Popular Groups</h3>
              <a href="#all">See all</a>
            </div>
            <div className="groups-list">
              {groups.slice(0, 4).map(group => (
                <div key={group.id} className="group-item">
                  <img src={group.image} alt={group.name} />
                  <div className="group-info">
                    <span className="group-name">{group.name}</span>
                    <span className="group-members">{group.members.toLocaleString()} members</span>
                  </div>
                  <button className="join-btn">Join</button>
                </div>
              ))}
            </div>
          </div>

          {/* Weekly Challenge */}
          <div className="sidebar-card challenge-card">
            <div className="challenge-badge">🏆 Weekly Challenge</div>
            <h3>Build a Portfolio Website</h3>
            <p>Create a personal portfolio using any technology of your choice. Share your work with the community!</p>
            <div className="challenge-stats">
              <span>👥 234 participants</span>
              <span>⏰ 3 days left</span>
            </div>
            <button className="challenge-btn">Join Challenge</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityPage;