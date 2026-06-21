import React, { useState } from 'react';
import { Briefcase, MapPin, Clock, DollarSign, Search, Filter, Building, ExternalLink } from 'lucide-react';
import './CareersPage.css';

const CareersPage = () => {
  const [activeTab, setActiveTab] = useState('jobs');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');

  const jobs = [
    {
      id: 1,
      title: 'Frontend Developer Intern',
      company: 'TechCorp',
      logo: 'https://images.unsplash.com/photo-1549924231-f129b911e442?w=50&h=50&fit=crop',
      location: 'Remote',
      type: 'Internship',
      salary: '$25/hr',
      skills: ['React', 'JavaScript', 'CSS'],
      posted: '2 days ago',
      description: 'Join our team to build modern web applications using React. Great opportunity for students!'
    },
    {
      id: 2,
      title: 'UI/UX Designer',
      company: 'DesignHub',
      logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=50&h=50&fit=crop',
      location: 'New York, NY',
      type: 'Full-time',
      salary: '$80k-100k',
      skills: ['Figma', 'UI/UX Design', 'Prototyping'],
      posted: '1 week ago',
      description: 'Create beautiful user experiences for our clients. 2+ years experience required.'
    },
    {
      id: 3,
      title: 'Python Developer',
      company: 'DataSoft',
      logo: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=50&h=50&fit=crop',
      location: 'San Francisco, CA',
      type: 'Full-time',
      salary: '$100k-130k',
      skills: ['Python', 'Django', 'PostgreSQL'],
      posted: '3 days ago',
      description: 'Build scalable backend systems for our data platform. Remote-friendly!'
    },
    {
      id: 4,
      title: 'Marketing Intern',
      company: 'GrowthLabs',
      logo: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=50&h=50&fit=crop',
      location: 'Remote',
      type: 'Internship',
      salary: '$20/hr',
      skills: ['Digital Marketing', 'SEO', 'Content Writing'],
      posted: '5 days ago',
      description: 'Learn digital marketing from industry experts. Perfect for students!'
    },
    {
      id: 5,
      title: 'Freelance Web Developer',
      company: 'StartupXYZ',
      logo: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=50&h=50&fit=crop',
      location: 'Remote',
      type: 'Freelance',
      salary: '$50/hr',
      skills: ['React', 'Node.js', 'MongoDB'],
      posted: '1 day ago',
      description: 'Help us build our MVP. Looking for a skilled full-stack developer.'
    }
  ];

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesType = selectedType === 'all' || job.type.toLowerCase() === selectedType.toLowerCase();
    return matchesSearch && matchesType;
  });

  return (
    <div className="careers-page">
      <div className="careers-header">
        <h1>Career Opportunities</h1>
        <p>Find internships, jobs, and freelance projects from companies that value skill exchange</p>
      </div>

      {/* Stats */}
      <div className="career-stats">
        <div className="stat-card">
          <Briefcase size={24} />
          <div>
            <span className="stat-value">156</span>
            <span className="stat-label">Active Jobs</span>
          </div>
        </div>
        <div className="stat-card">
          <Building size={24} />
          <div>
            <span className="stat-value">48</span>
            <span className="stat-label">Companies Hiring</span>
          </div>
        </div>
        <div className="stat-card">
          <DollarSign size={24} />
          <div>
            <span className="stat-value">$75k</span>
            <span className="stat-label">Avg. Salary</span>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="careers-filters">
        <div className="search-box">
          <Search size={18} />
          <input 
            type="text" 
            placeholder="Search jobs, companies, or skills..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="filter-buttons">
          {['all', 'full-time', 'internship', 'freelance'].map(type => (
            <button
              key={type}
              className={`filter-btn ${selectedType === type ? 'active' : ''}`}
              onClick={() => setSelectedType(type)}
            >
              {type.charAt(0).toUpperCase() + type.slice(1).replace('-', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Jobs List */}
      <div className="jobs-list">
        {filteredJobs.length === 0 ? (
          <div className="empty-state">
            <Briefcase size={48} />
            <h3>No jobs found</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        ) : (
          filteredJobs.map(job => (
            <div key={job.id} className="job-card">
              <div className="job-header">
                <img src={job.logo} alt={job.company} className="company-logo" />
                <div className="job-info">
                  <h3>{job.title}</h3>
                  <div className="job-meta">
                    <span className="company-name">{job.company}</span>
                    <span className="separator">•</span>
                    <span><MapPin size={14} /> {job.location}</span>
                  </div>
                </div>
                <span className={`job-type ${job.type.toLowerCase()}`}>{job.type}</span>
              </div>

              <p className="job-description">{job.description}</p>

              <div className="job-skills">
                {job.skills.map((skill, i) => (
                  <span key={i} className="skill-tag">{skill}</span>
                ))}
              </div>

              <div className="job-footer">
                <div className="job-details">
                  <span><DollarSign size={14} /> {job.salary}</span>
                  <span><Clock size={14} /> {job.posted}</span>
                </div>
                <div className="job-actions">
                  <button className="apply-btn">Apply Now</button>
                  <button className="save-btn">Save</button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Resume Builder CTA */}
      <div className="resume-cta">
        <div className="cta-content">
          <h3>Build Your Resume</h3>
          <p>Create a professional resume highlighting your skills and learning journey</p>
          <button className="cta-btn">Start Building</button>
        </div>
      </div>
    </div>
  );
};

export default CareersPage;