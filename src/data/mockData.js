export const PROJECTS = [
  {
    id: 1, title: 'IPhone 3D', dept: '3D', level: 'Intermediate',
    techs: ['three.js', 'figma', 'gsap', 'React'],
    desc: 'A 3D clone for apple website using three.js and react-three-fiber. It features interactive animations, responsive design, and realistic rendering to showcase the iPhone in a web environment.',
    author: 'Arjun Mehta', authorId: 'u2', year: '2025', batch: '2022-26',
    status: 'approved', private: false, phone: '+91 98765 12345',
    github: 'https://github.com/msrankit/IPhone', featured: true, views: 142, saves: 23,
  },
  {
    id: 2, title: 'Smart Attendance via Face Recognition', dept: 'WEB', level: 'Beginner',
    techs: ['Python', 'OpenCV', 'Flask', 'MySQL'],
    desc: 'Automates student attendance using real-time face recognition. Reduces manual roll-call time by 95%.',
    author: 'Sneha Patel', authorId: 'u3', year: '2025', batch: '2022-26',
    status: 'approved', private: false, phone: null,
    github: 'https://github.com/msrankit/IPhone', featured: true, views: 98, saves: 17,
  },
  {
    id: 3, title: 'Eco-Friendly Vehicle Tracker', dept: 'CS', level: 'Beginner',
    techs: ['React', 'Node.js', 'MongoDB', 'IoT'],
    desc: 'Solar-powered electric vehicle design with real-time battery monitoring dashboard and route optimization.',
    author: 'Vikram Nair', authorId: 'u4', year: '2024', batch: '2021-25',
    status: 'approved', private: false, phone: '+91 99001 23456',
    github: 'https://github.com/msrankit/IPhone', featured: true, views: 211, saves: 41,
  },
  {
    id: 4, title: 'Crop Disease Predictor CNN', dept: 'AI', level: 'Advanced',
    techs: ['TensorFlow', 'CNN', 'Python', 'Keras'],
    desc: 'Identifies plant diseases from leaf images using Convolutional Neural Networks. 94% accuracy on PlantVillage dataset.',
    author: 'Divya Rawat', authorId: 'u5', year: '2025', batch: '2022-26',
    status: 'approved', private: false, phone: null,
    github: 'https://github.com/msrankit/IPhone', featured: true, views: 87, saves: 19,
  },
  {
    id: 5, title: 'Campus AI Chatbot', dept: 'CS', level: 'Intermediate',
    techs: ['Python', 'NLP', 'React', 'FastAPI'],
    desc: 'AI-powered chatbot answering college queries — timetables, results, faculty contacts — using NLP and retrieval-augmented generation.',
    author: 'Karan Bose', authorId: 'u6', year: '2024', batch: '2021-25',
    status: 'approved', private: false, phone: '+91 87654 98765',
    github: null, featured: false, views: 63, saves: 11,
  },
  {
    id: 6, title: 'Library Management System', dept: 'CS', level: 'Beginner',
    techs: ['Java', 'MySQL', 'Spring Boot', 'Thymeleaf'],
    desc: 'Comprehensive library system with book catalog, student record tracking, fine calculation, and email notifications.',
    author: 'Pooja Sharma', authorId: 'u7', year: '2024', batch: '2021-25',
    status: 'approved', private: false, phone: null,
    github: 'https://github.com/msrankit/IPhone', featured: false, views: 44, saves: 8,
  },
  {
    id: 7, title: 'Personal Finance Tracker', dept: 'WEB', level: 'Beginner',
    techs: ['React', 'JavaScript', 'CSS', 'LocalStorage'],
    desc: 'Full-featured expense tracker with charts, category breakdown, monthly budgets, and CSV export.',
    author: 'Rahul Sharma', authorId: 'u1', year: '2025', batch: '2022-26',
    status: 'pending', private: true, phone: '+91 77889 00112',
    github: 'https://github.com', featured: false, views: 0, saves: 0,
  },
  {
    id: 8, title: 'Smart Home IoT Dashboard', dept: 'CS', level: 'Advanced',
    techs: ['Python', 'MQTT', 'React', 'Raspberry Pi'],
    desc: 'Control home appliances remotely with voice commands, automation rules, and energy consumption monitoring.',
    author: 'Ananya Gupta', authorId: 'u8', year: '2025', batch: '2022-26',
    status: 'pending', private: false, phone: null,
    github: null, featured: false, views: 0, saves: 0,
  },
  {
    id: 9, title: 'E-Commerce Price Tracker', dept: 'WEB', level: 'Intermediate',
    techs: ['Python', 'BeautifulSoup', 'React', 'PostgreSQL'],
    desc: 'Track product prices across Amazon, Flipkart and Meesho. Get email alerts when prices drop.',
    author: 'Manish Yadav', authorId: 'u9', year: '2024', batch: '2021-25',
    status: 'approved', private: false, phone: '+91 90909 12345',
    github: 'https://github.com', featured: false, views: 55, saves: 14,
  },
];

export const USERS = [
  { id: 'u1', name: 'Rahul Sharma', email: 'rahul.sharma@krmu.edu.in', role: 'senior', batch: '2022-26', dept: 'CSE', semester: 6, avatar: '👨‍💻' },
  { id: 'u2', name: 'Arjun Mehta', email: 'arjun.mehta@krmu.edu.in', role: 'senior', batch: '2022-26', dept: 'CSE', semester: 6, avatar: '🧑‍💻' },
  { id: 'j1', name: 'Priya Singh', email: 'priya.singh@krmu.edu.in', role: 'junior', batch: '2025-29', dept: 'CSE', semester: 2, avatar: '👩‍🎓' },
  { id: 'j2', name: 'Neetu Sheoran', email: 'neetu.sheoran@krmu.edu.in', role: 'junior', batch: '2025-29', dept: 'CSE', semester: 2, avatar: '👩‍💻' },
  { id: 't1', name: 'Dr. Amit Kumar', email: 'amit.kumar@krmu.edu.in', role: 'teacher', dept: 'CSE', designation: 'Senior Professor', avatar: '👨‍🏫' },
  { id: 't2', name: 'Dr. Sunita Rao', email: 'sunita.rao@krmu.edu.in', role: 'teacher', dept: 'CSE', designation: 'Associate Professor', avatar: '👩‍🏫' },
];

export const DEPT_MAP = { CS: 'Computer Science', AI: 'AI / ML', WEB: 'Web Dev', Design: 'Design' };
export const DEPT_LIST = ['CS', 'AI', 'WEB', 'Design'];
export const TECH_LIST = ['Python', 'React', 'JavaScript', 'TensorFlow', 'OpenCV', 'Java', 'Node.js', 'Flask', 'MySQL', 'MongoDB'];
export const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

export const NOTIFICATIONS = {
  senior: [
    { id: 1, title: '✅ Project Approved', body: '"Personal Finance Tracker" was approved by Dr. Amit Kumar.', time: '2h ago', read: false },
    { id: 2, title: '👀 New View', body: 'A junior student viewed your project.', time: '5h ago', read: false },
    { id: 3, title: '📊 Weekly Stats', body: 'Your projects got 23 views this week.', time: '1d ago', read: true },
  ],
  junior: [
    { id: 1, title: '🆕 New Project', body: 'A new project was added in Web Dev.', time: '3h ago', read: false },
    { id: 2, title: '🔔 Reminder', body: 'Don\'t forget to explore this week\'s featured projects!', time: '1d ago', read: true },
  ],
  teacher: [
    { id: 1, title: '⚠️ 3 Pending Reviews', body: 'Students are waiting for project approval.', time: '1h ago', read: false },
    { id: 2, title: '📨 New Submission', body: 'Ananya Gupta submitted "Smart Home IoT Dashboard".', time: '4h ago', read: false },
    { id: 3, title: '📊 Monthly Report', body: 'April activity report is ready.', time: '2d ago', read: true },
  ],
};
