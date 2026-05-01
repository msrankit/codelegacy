import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { USERS, PROJECTS } from './src/data/mockData.js';

const app = express();
const PORT = process.env.PORT || 4000;
const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret';
const JWT_EXPIRES = '7d';

app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());

const users = [];
const projects = [...PROJECTS];

await Promise.all(USERS.map(async (user) => {
  const password = 'demo123';
  const hash = await bcrypt.hash(password, 10);
  users.push({ ...user, password: hash });
}));

const sendError = (res, status, message) => res.status(status).json({ error: message });

const createToken = (user) => jwt.sign({ id: user.id, email: user.email, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: JWT_EXPIRES });

const authenticateToken = (req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) return sendError(res, 401, 'Authentication token required');

  const token = auth.split(' ')[1];
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch (error) {
    return sendError(res, 401, 'Invalid or expired token');
  }
};

const authorizeRoles = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) return sendError(res, 403, 'Forbidden');
  next();
};

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', backend: true });
});

app.post('/api/auth/signup', async (req, res) => {
  const { name, email, password, role, dept, batch, semester } = req.body;
  if (!name?.trim() || !email?.trim() || !password || !role) return sendError(res, 400, 'Missing required fields');

  const normalizedEmail = email.trim().toLowerCase();
  if (!normalizedEmail.endsWith('@krmu.edu.in')) return sendError(res, 400, 'Only @krmu.edu.in emails are allowed');
  if (users.some((user) => user.email === normalizedEmail)) return sendError(res, 409, 'Email already registered');
  if (password.length < 6) return sendError(res, 400, 'Password must be at least 6 characters');

  const hashedPassword = await bcrypt.hash(password, 10);
  const idPrefix = role === 'teacher' ? 't' : role === 'senior' ? 'u' : 'j';
  const newUser = {
    id: `${idPrefix}${Date.now()}`,
    name: name.trim(),
    email: normalizedEmail,
    role,
    dept: dept || 'CSE',
    batch: batch || null,
    semester: role !== 'teacher' ? Number(semester) || null : null,
    designation: role === 'teacher' ? 'Faculty' : null,
    avatar: role === 'teacher' ? '👩‍🏫' : role === 'senior' ? '👨‍💻' : '👩‍🎓',
    password: hashedPassword,
  };

  users.push(newUser);
  const token = createToken(newUser);
  const responseUser = { ...newUser };
  delete responseUser.password;
  res.status(201).json({ user: responseUser, token });
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password, role } = req.body;
  if (!email?.trim() || !password || !role) return sendError(res, 400, 'Email, role and password are required');

  const normalizedEmail = email.trim().toLowerCase();
  const user = users.find((u) => u.email === normalizedEmail && u.role === role);
  if (!user) return sendError(res, 401, 'Invalid email, role, or password');

  const validPassword = await bcrypt.compare(password, user.password);
  if (!validPassword) return sendError(res, 401, 'Invalid email, role, or password');

  const token = createToken(user);
  const responseUser = { ...user };
  delete responseUser.password;
  res.json({ user: responseUser, token });
});

app.get('/api/auth/me', authenticateToken, (req, res) => {
  const user = users.find((u) => u.id === req.user.id);
  if (!user) return sendError(res, 401, 'User not found');

  const responseUser = { ...user };
  delete responseUser.password;
  res.json({ user: responseUser });
});

app.get('/api/projects', authenticateToken, (req, res) => {
  const filteredProjects = projects.filter((project) => !(project.private && req.user.role === 'junior'));
  res.json({ projects: filteredProjects });
});

app.post('/api/projects', authenticateToken, authorizeRoles('senior'), (req, res) => {
  const { title, desc, dept, techs, github, private: isPrivate } = req.body;
  if (!title?.trim() || !desc?.trim()) return sendError(res, 400, 'Title and description are required');

  const newProject = {
    id: projects.length + 1,
    title: title.trim(),
    desc: desc.trim(),
    dept: dept || 'CS',
    level: 'Intermediate',
    techs: Array.isArray(techs) ? techs : [],
    author: req.user.name,
    authorId: req.user.id,
    year: `${new Date().getFullYear()}`,
    batch: req.user.batch || '2024-28',
    status: 'pending',
    private: Boolean(isPrivate),
    phone: null,
    github: github || null,
    featured: false,
    views: 0,
    saves: 0,
  };

  projects.push(newProject);
  res.status(201).json({ project: newProject });
});

app.get('/api/users', authenticateToken, authorizeRoles('teacher'), (req, res) => {
  const safeUsers = users.map(({ password, ...rest }) => rest);
  res.json({ users: safeUsers });
});

app.get('/api/secure', authenticateToken, (req, res) => {
  res.json({ message: `Hello ${req.user.name}, this route is protected`, user: req.user });
});

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`Backend server running: http://localhost:${PORT}`);
});
