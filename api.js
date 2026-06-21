// Mock API service - in production, these would call Spring Boot REST API

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

// Mock data
const mockUsers = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    bio: 'Full-stack developer with 5+ years experience. Love teaching React and Node.js.',
    location: 'San Francisco, CA',
    skillsOffered: ['React', 'Node.js', 'Python', 'MongoDB'],
    skillsWanted: ['UI/UX Design', 'Machine Learning', 'Figma'],
    rating: 4.8,
    reviewCount: 24,
    joinedDate: '2024-01-15',
    availability: 'Weekends',
    xp: 1250,
    level: 5,
    badges: ['Quick Learner', 'Top Teacher', 'Community Star']
  },
  {
    id: '2',
    name: 'Sarah Wilson',
    email: 'sarah@example.com',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    bio: 'UI/UX Designer passionate about creating beautiful user experiences.',
    location: 'New York, NY',
    skillsOffered: ['Figma', 'UI/UX Design', 'Adobe XD', 'Sketch'],
    skillsWanted: ['React', 'JavaScript', 'Web Development'],
    rating: 4.9,
    reviewCount: 32,
    joinedDate: '2023-11-20',
    availability: 'Evenings',
    xp: 2100,
    level: 7,
    badges: ['Design Expert', 'Top Teacher', 'Helpful Mentor']
  },
  {
    id: '3',
    name: 'Mike Chen',
    email: 'mike@example.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    bio: 'Data Scientist & ML Engineer. Python enthusiast.',
    location: 'Seattle, WA',
    skillsOffered: ['Python', 'Machine Learning', 'Data Science', 'TensorFlow'],
    skillsWanted: ['Web Development', 'React', 'Cloud Computing'],
    rating: 4.7,
    reviewCount: 18,
    joinedDate: '2024-02-01',
    availability: 'Weekdays',
    xp: 890,
    level: 4,
    badges: ['ML Expert', 'Data Wizard']
  },
  {
    id: '4',
    name: 'Emma Rodriguez',
    email: 'emma@example.com',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    bio: 'Digital Marketing Specialist with expertise in SEO and Social Media.',
    location: 'Austin, TX',
    skillsOffered: ['Digital Marketing', 'SEO', 'Social Media Marketing', 'Content Writing'],
    skillsWanted: ['Graphic Design', 'Video Editing', 'Photography'],
    rating: 4.6,
    reviewCount: 15,
    joinedDate: '2024-03-10',
    availability: 'Flexible',
    xp: 650,
    level: 3,
    badges: ['Marketing Pro']
  },
  {
    id: '5',
    name: 'Alex Kim',
    email: 'alex@example.com',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    bio: 'Mobile App Developer specializing in React Native and Flutter.',
    location: 'Los Angeles, CA',
    skillsOffered: ['React Native', 'Flutter', 'iOS Development', 'Android'],
    skillsWanted: ['Backend Development', 'Node.js', 'PostgreSQL'],
    rating: 4.8,
    reviewCount: 21,
    joinedDate: '2023-12-05',
    availability: 'Weekends',
    xp: 1450,
    level: 5,
    badges: ['App Developer', 'Top Teacher']
  }
];

const mockSkills = [
  { id: '1', name: 'React', category: 'Programming', usersOffering: 45, popularity: 95 },
  { id: '2', name: 'Python', category: 'Programming', usersOffering: 52, popularity: 98 },
  { id: '3', name: 'UI/UX Design', category: 'Design', usersOffering: 38, popularity: 88 },
  { id: '4', name: 'Figma', category: 'Design', usersOffering: 35, popularity: 85 },
  { id: '5', name: 'Machine Learning', category: 'Data Science', usersOffering: 28, popularity: 92 },
  { id: '6', name: 'Node.js', category: 'Programming', usersOffering: 40, popularity: 90 },
  { id: '7', name: 'Digital Marketing', category: 'Marketing', usersOffering: 25, popularity: 78 },
  { id: '8', name: 'Data Science', category: 'Data Science', usersOffering: 30, popularity: 94 },
  { id: '9', name: 'JavaScript', category: 'Programming', usersOffering: 55, popularity: 97 },
  { id: '10', name: 'Graphic Design', category: 'Design', usersOffering: 32, popularity: 82 },
  { id: '11', name: 'SEO', category: 'Marketing', usersOffering: 22, popularity: 75 },
  { id: '12', name: 'Flutter', category: 'Programming', usersOffering: 18, popularity: 80 },
  { id: '13', name: 'Photography', category: 'Creative', usersOffering: 20, popularity: 72 },
  { id: '14', name: 'Video Editing', category: 'Creative', usersOffering: 15, popularity: 68 },
  { id: '15', name: 'Public Speaking', category: 'Business', usersOffering: 12, popularity: 65 }
];

const mockSwapRequests = [
  { id: '1', senderId: '2', receiverId: '1', skillOffered: 'Figma', skillRequested: 'React', status: 'pending', createdAt: new Date(Date.now() - 86400000) },
  { id: '2', senderId: '1', receiverId: '3', skillOffered: 'React', skillRequested: 'Python', status: 'accepted', createdAt: new Date(Date.now() - 172800000) },
  { id: '3', senderId: '4', receiverId: '1', skillOffered: 'Digital Marketing', skillRequested: 'Node.js', status: 'pending', createdAt: new Date(Date.now() - 43200000) }
];

const mockMessages = [
  { id: '1', senderId: '2', receiverId: '1', message: 'Hi! I saw you teach React. I\'d love to learn from you!', timestamp: new Date(Date.now() - 3600000) },
  { id: '2', senderId: '1', receiverId: '2', message: 'Hey Sarah! Sure, I\'d be happy to help. When are you available?', timestamp: new Date(Date.now() - 3000000) },
  { id: '3', senderId: '2', receiverId: '1', message: 'I\'m free on weekends. How about Saturday at 2 PM?', timestamp: new Date(Date.now() - 2400000) }
];

const mockReviews = [
  { id: '1', reviewerId: '2', reviewedUserId: '1', rating: 5, comment: 'John is an excellent teacher! He explained React concepts clearly and patiently.', timestamp: new Date(Date.now() - 604800000) },
  { id: '2', reviewerId: '3', reviewedUserId: '1', rating: 4, comment: 'Great session on Node.js. Very knowledgeable and helpful.', timestamp: new Date(Date.now() - 1209600000) }
];

// Simulated API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Auth API
export const authAPI = {
  login: async (email, password) => {
    await delay(500);
    const user = mockUsers.find(u => u.email === email);
    if (user) {
      return { success: true, user, token: 'jwt_token_' + Date.now() };
    }
    throw new Error('Invalid credentials');
  },
  
  signup: async (userData) => {
    await delay(500);
    const newUser = {
      id: Date.now().toString(),
      ...userData,
      rating: 0,
      reviewCount: 0,
      joinedDate: new Date().toISOString().split('T')[0],
      xp: 0,
      level: 1,
      badges: []
    };
    return { success: true, user: newUser };
  },
  
  forgotPassword: async (email) => {
    await delay(500);
    return { success: true, message: 'Password reset email sent' };
  }
};

// Users API
export const usersAPI = {
  getAll: async () => {
    await delay(300);
    return mockUsers;
  },
  
  getById: async (id) => {
    await delay(200);
    const user = mockUsers.find(u => u.id === id);
    if (!user) throw new Error('User not found');
    return user;
  },
  
  updateProfile: async (id, updates) => {
    await delay(300);
    return { success: true };
  },
  
  getMatches: async (userId) => {
    await delay(400);
    // Simulated AI matching
    return [
      { user: mockUsers[1], compatibility: 92, matchedSkills: { offer: 'React', want: 'Figma' } },
      { user: mockUsers[2], compatibility: 85, matchedSkills: { offer: 'Python', want: 'React' } },
      { user: mockUsers[3], compatibility: 78, matchedSkills: { offer: 'Digital Marketing', want: 'Node.js' } }
    ];
  }
};

// Skills API
export const skillsAPI = {
  getAll: async () => {
    await delay(200);
    return mockSkills;
  },
  
  getByCategory: async (category) => {
    await delay(200);
    return mockSkills.filter(s => s.category === category);
  },
  
  getCategories: async () => {
    await delay(100);
    return ['Programming', 'Design', 'Data Science', 'Marketing', 'Business', 'Creative', 'Language'];
  },
  
  search: async (query) => {
    await delay(200);
    return mockSkills.filter(s => 
      s.name.toLowerCase().includes(query.toLowerCase())
    );
  }
};

// Swap Requests API
export const swapRequestsAPI = {
  getAll: async (userId) => {
    await delay(300);
    return mockSwapRequests;
  },
  
  create: async (data) => {
    await delay(300);
    return { success: true, id: Date.now().toString() };
  },
  
  updateStatus: async (id, status) => {
    await delay(200);
    return { success: true };
  }
};

// Messages API
export const messagesAPI = {
  getConversation: async (userId1, userId2) => {
    await delay(200);
    return mockMessages;
  },
  
  send: async (data) => {
    await delay(100);
    return { success: true, id: Date.now().toString() };
  }
};

// Reviews API
export const reviewsAPI = {
  getByUser: async (userId) => {
    await delay(200);
    return mockReviews;
  },
  
  create: async (data) => {
    await delay(300);
    return { success: true, id: Date.now().toString() };
  }
};

// Community API
export const communityAPI = {
  getPosts: async () => {
    await delay(300);
    return [
      { id: '1', author: mockUsers[0], title: 'Best resources for learning React in 2024?', content: 'Looking for recommendations...', likes: 15, comments: 8, timestamp: new Date(Date.now() - 3600000) },
      { id: '2', author: mockUsers[1], title: 'UI/UX Design Tips for Beginners', content: 'Here are my top 10 tips...', likes: 32, comments: 12, timestamp: new Date(Date.now() - 7200000) },
      { id: '3', author: mockUsers[2], title: 'Machine Learning Roadmap', content: 'Complete guide to getting started with ML...', likes: 45, comments: 18, timestamp: new Date(Date.now() - 86400000) }
    ];
  },
  
  getGroups: async () => {
    await delay(200);
    return [
      { id: '1', name: 'Python Developers', members: 256, image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=100&h=100&fit=crop' },
      { id: '2', name: 'UI/UX Designers', members: 189, image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=100&h=100&fit=crop' },
      { id: '3', name: 'Web Development', members: 342, image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=100&h=100&fit=crop' },
      { id: '4', name: 'Data Science', members: 178, image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100&h=100&fit=crop' }
    ];
  }
};

// Jobs API
export const jobsAPI = {
  getAll: async () => {
    await delay(300);
    return [
      { id: '1', title: 'Frontend Developer Intern', company: 'TechCorp', location: 'Remote', type: 'Internship', salary: '$25/hr', skills: ['React', 'JavaScript'], posted: '2 days ago' },
      { id: '2', title: 'UI/UX Designer', company: 'DesignHub', location: 'New York, NY', type: 'Full-time', salary: '$80k-100k', skills: ['Figma', 'UI/UX Design'], posted: '1 week ago' },
      { id: '3', title: 'Python Developer', company: 'DataSoft', location: 'San Francisco, CA', type: 'Full-time', salary: '$100k-130k', skills: ['Python', 'Django'], posted: '3 days ago' },
      { id: '4', title: 'Marketing Intern', company: 'GrowthLabs', location: 'Remote', type: 'Internship', salary: '$20/hr', skills: ['Digital Marketing', 'SEO'], posted: '5 days ago' },
      { id: '5', title: 'Freelance Web Developer', company: 'StartupXYZ', location: 'Remote', type: 'Freelance', salary: '$50/hr', skills: ['React', 'Node.js'], posted: '1 day ago' }
    ];
  }
};

// Analytics API (for admin)
export const analyticsAPI = {
  getStats: async () => {
    await delay(200);
    return {
      totalUsers: 1250,
      activeSwaps: 342,
      skillsExchanged: 856,
      avgRating: 4.7,
      monthlyGrowth: 15.2
    };
  }
};