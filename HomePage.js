import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Repeat, Award, Star, Zap, Globe, BookOpen, MessageSquare, TrendingUp } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import './HomePage.css';

const HomePage = () => {
  const { isAuthenticated } = useAuth();

  const popularSkills = [
    { name: 'React', users: 45, image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=100&h=100&fit=crop' },
    { name: 'Python', users: 52, image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=100&h=100&fit=crop' },
    { name: 'UI/UX Design', users: 38, image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=100&h=100&fit=crop' },
    { name: 'Machine Learning', users: 28, image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=100&h=100&fit=crop' },
    { name: 'Digital Marketing', users: 25, image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=100&h=100&fit=crop' },
    { name: 'Node.js', users: 40, image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=100&h=100&fit=crop' }
  ];

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Software Engineer at Google',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
      quote: 'SkillSwap helped me learn UI/UX design from an amazing designer while teaching her Python. Now I create better products!',
      rating: 5
    },
    {
      name: 'Mike Rodriguez',
      role: 'Startup Founder',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      quote: 'I learned digital marketing skills that helped me grow my startup 3x. The skill exchange model is brilliant!',
      rating: 5
    },
    {
      name: 'Emily Watson',
      role: 'Data Scientist',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      quote: 'Found an amazing React teacher who wanted to learn machine learning. We both grew our careers together!',
      rating: 5
    }
  ];

  const stats = [
    { label: 'Active Users', value: '10,000+', icon: <Users /> },
    { label: 'Skills Exchanged', value: '25,000+', icon: <Repeat /> },
    { label: 'Countries', value: '50+', icon: <Globe /> },
    { label: 'Success Rate', value: '94%', icon: <Award /> }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="hero-gradient"></div>
          <div className="hero-pattern"></div>
        </div>
        
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <Zap size={14} />
              <span>No money needed - just skills!</span>
            </div>
            
            <h1 className="hero-title">
              Exchange Skills,<br />
              <span className="gradient-text">Grow Together</span>
            </h1>
            
            <p className="hero-subtitle">
              Connect with people who want to learn what you know and teach what you want to learn.
              Build your skills without spending a dime.
            </p>
            
            <div className="hero-actions">
              {isAuthenticated ? (
                <Link to="/dashboard" className="btn btn-primary btn-lg">
                  Go to Dashboard
                  <ArrowRight size={18} />
                </Link>
              ) : (
                <>
                  <Link to="/signup" className="btn btn-primary btn-lg">
                    Start Learning Free
                    <ArrowRight size={18} />
                  </Link>
                  <Link to="/marketplace" className="btn btn-outline btn-lg">
                    Explore Skills
                  </Link>
                </>
              )}
            </div>
            
            <div className="hero-stats">
              {stats.map((stat, index) => (
                <div key={index} className="hero-stat">
                  <div className="hero-stat-icon">{stat.icon}</div>
                  <div className="hero-stat-value">{stat.value}</div>
                  <div className="hero-stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="hero-visual">
            <div className="hero-card-stack">
              <div className="hero-card card-1">
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face" alt="User" />
                <div className="hero-card-info">
                  <span className="hero-card-name">Sarah Wilson</span>
                  <span className="hero-card-skill">Teaches: Figma</span>
                </div>
              </div>
              <div className="hero-card card-2">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face" alt="User" />
                <div className="hero-card-info">
                  <span className="hero-card-name">Mike Chen</span>
                  <span className="hero-card-skill">Teaches: Python</span>
                </div>
              </div>
              <div className="hero-card card-3">
                <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face" alt="User" />
                <div className="hero-card-info">
                  <span className="hero-card-name">Emma Rodriguez</span>
                  <span className="hero-card-skill">Teaches: Marketing</span>
                </div>
              </div>
              <div className="exchange-visual">
                <Repeat size={48} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">How SkillSwap Works</h2>
            <p className="section-subtitle">Get started in just 3 simple steps</p>
          </div>
          
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <div className="step-icon">
                <BookOpen size={32} />
              </div>
              <h3 className="step-title">List Your Skills</h3>
              <p className="step-description">
                Tell us what skills you can teach and what you want to learn. 
                Add your experience level and availability.
              </p>
            </div>
            
            <div className="step-card">
              <div className="step-number">2</div>
              <div className="step-icon">
                <Users size={32} />
              </div>
              <h3 className="step-title">Find Your Match</h3>
              <p className="step-description">
                Our AI-powered system finds perfect matches who have the skills 
                you want and want the skills you have.
              </p>
            </div>
            
            <div className="step-card">
              <div className="step-number">3</div>
              <div className="step-icon">
                <MessageSquare size={32} />
              </div>
              <h3 className="step-title">Start Learning</h3>
              <p className="step-description">
                Connect with your match, schedule sessions, and start exchanging 
                knowledge. Grow together!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Skills Section */}
      <section className="popular-skills">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Popular Skills Being Exchanged</h2>
            <p className="section-subtitle">Discover what others are learning and teaching</p>
          </div>
          
          <div className="skills-grid">
            {popularSkills.map((skill, index) => (
              <Link to="/marketplace" key={index} className="popular-skill-card">
                <img src={skill.image} alt={skill.name} className="skill-image" />
                <div className="skill-overlay">
                  <h3 className="skill-name">{skill.name}</h3>
                  <span className="skill-users">{skill.users} teachers</span>
                </div>
              </Link>
            ))}
          </div>
          
          <div className="section-cta">
            <Link to="/marketplace" className="btn btn-primary btn-lg">
              Explore All Skills
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Success Stories</h2>
            <p className="section-subtitle">See how SkillSwap has helped thousands grow their skills</p>
          </div>
          
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="testimonial-quote">"{testimonial.quote}"</p>
                <div className="testimonial-author">
                  <img src={testimonial.avatar} alt={testimonial.name} />
                  <div className="author-info">
                    <span className="author-name">{testimonial.name}</span>
                    <span className="author-role">{testimonial.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Start Your Learning Journey?</h2>
            <p className="cta-subtitle">
              Join thousands of learners and teachers exchanging skills every day.
              No money required - just your knowledge and willingness to learn.
            </p>
            <div className="cta-actions">
              <Link to="/signup" className="btn btn-white btn-lg">
                Get Started Free
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <div className="footer-logo">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
                <span>SkillSwap</span>
              </div>
              <p className="footer-tagline">Exchange skills, grow together. The collaborative learning platform for everyone.</p>
            </div>
            
            <div className="footer-links">
              <div className="footer-column">
                <h4>Platform</h4>
                <Link to="/marketplace">Explore Skills</Link>
                <Link to="/matches">AI Match</Link>
                <Link to="/community">Community</Link>
                <Link to="/careers">Careers</Link>
              </div>
              <div className="footer-column">
                <h4>Company</h4>
                <a href="#about">About Us</a>
                <a href="#blog">Blog</a>
                <a href="#careers">Careers</a>
                <a href="#contact">Contact</a>
              </div>
              <div className="footer-column">
                <h4>Support</h4>
                <a href="#help">Help Center</a>
                <a href="#safety">Safety Tips</a>
                <a href="#guidelines">Community Guidelines</a>
                <a href="#report">Report Issue</a>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; 2024 SkillSwap. All rights reserved.</p>
            <div className="footer-legal">
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;