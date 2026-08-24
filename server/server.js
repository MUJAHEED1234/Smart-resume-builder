require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Security middleware
app.use(helmet());

// ─── CORS: allow localhost (dev) + production frontend URLs ──────────────────
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:3000',
  'https://smart-resume-builder-284cc.web.app',
  'https://smart-resume-builder-284cc.firebaseapp.com',
  process.env.CLIENT_URL // set this on Render/Railway to your frontend URL
].filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    // Allow non-browser requests (health checks, curl) which have no Origin header
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error(`Not allowed by CORS: ${origin}`));
  },
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 200 });
app.use('/api/', limiter);

// Body parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString(), storage: app.locals.useMemory ? 'in-memory' : 'mongodb' });
});

// Start server
const PORT = process.env.PORT || 5000;

async function start() {
  const dbConnected = await connectDB();
  app.locals.useMemory = !dbConnected;

  if (dbConnected) {
    // Use MongoDB-backed routes
    app.use('/api/auth', require('./routes/auth'));
    app.use('/api/resumes', require('./routes/resumes'));
    app.use('/api/jobs', require('./routes/jobs'));
  } else {
    // Use in-memory routes (no MongoDB required)
    setupInMemoryRoutes(app);
  }

  app.use(errorHandler);

  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📡 API available at http://localhost:${PORT}/api`);
  });
}

/**
 * In-memory storage routes - works without MongoDB
 */
function setupInMemoryRoutes(app) {
  const jwt = require('jsonwebtoken');
  const bcrypt = require('bcryptjs');
  const { calculateATSScore } = require('./utils/nlpEngine');
  const { matchResumeToJob, suggestJobRoles, analyzeSkillGap } = require('./utils/skillMatcher');

  // In-memory stores
  const users = new Map();
  const resumes = new Map();
  const matches = new Map();
  let idCounter = 1;
  const genId = () => `mem_${Date.now()}_${idCounter++}`;

  // Create default demo user
  const salt = bcrypt.genSaltSync(10);
  const demoId = genId();
  users.set(demoId, { _id: demoId, name: 'Alex Johnson', email: 'alex@example.com', password: bcrypt.hashSync('password123', salt) });

  // Create demo resume
  const demoResumeId = genId();
  resumes.set(demoResumeId, {
    _id: demoResumeId, userId: demoId, title: 'Software Engineer Resume', template: 'modern',
    personalInfo: { name: 'Alex Johnson', email: 'alex.johnson@email.com', phone: '+1 (555) 123-4567', location: 'San Francisco, CA', linkedin: 'linkedin.com/in/alexjohnson', github: 'github.com/alexjohnson', website: 'alexjohnson.dev', summary: 'Full-stack software engineer with 5+ years of experience building scalable web applications. Proficient in React, Node.js, and cloud technologies.' },
    education: [{ institution: 'Stanford University', degree: 'Bachelor of Science', field: 'Computer Science', startDate: '2015-09', endDate: '2019-06', gpa: '3.8', description: '' }],
    experience: [
      { company: 'Google', position: 'Senior Software Engineer', startDate: '2022-01', endDate: '', current: true, description: '', bullets: ['Architected microservices handling 10M+ daily requests with 99.9% uptime', 'Led team of 5 engineers in redesigning the recommendation engine, improving CTR by 23%', 'Implemented CI/CD pipelines reducing deployment time from 2 hours to 15 minutes'] },
      { company: 'Meta', position: 'Software Engineer', startDate: '2019-07', endDate: '2021-12', current: false, description: '', bullets: ['Developed React components used by 2B+ users globally', 'Optimized database queries reducing page load time by 40%', 'Mentored 3 junior developers through onboarding process'] }
    ],
    skills: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'SQL', 'MongoDB', 'Docker', 'Kubernetes', 'AWS', 'Git', 'GraphQL', 'REST API', 'Agile', 'CI/CD'],
    projects: [
      { name: 'TaskFlow', description: 'Real-time project management app with drag-and-drop kanban boards', technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB'], link: 'github.com/alexjohnson/taskflow' },
      { name: 'DataViz Pro', description: 'Interactive data visualization dashboard', technologies: ['D3.js', 'Python', 'Flask', 'PostgreSQL'], link: '' }
    ],
    certifications: [
      { name: 'AWS Solutions Architect', issuer: 'Amazon Web Services', date: '2023-03', link: '' },
      { name: 'Google Cloud Professional', issuer: 'Google', date: '2022-08', link: '' }
    ],
    sectionOrder: ['personalInfo', 'summary', 'experience', 'education', 'skills', 'projects', 'certifications'],
    atsScore: 85, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString()
  });

  // Auth middleware for in-memory
  const authMw = (req, res, next) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith('Bearer ')) return res.status(401).json({ message: 'No token' });
      const decoded = jwt.verify(authHeader.split(' ')[1], process.env.JWT_SECRET);
      const user = users.get(decoded.id);
      if (!user) return res.status(401).json({ message: 'User not found' });
      req.user = { id: user._id, name: user.name, email: user.email };
      next();
    } catch (e) { res.status(401).json({ message: 'Invalid token' }); }
  };

  const makeToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

  // AUTH ROUTES
  app.post('/api/auth/signup', async (req, res) => {
    const { name, email, password } = req.body;
    for (const [, u] of users) { if (u.email === email) return res.status(400).json({ message: 'User already exists' }); }
    const id = genId();
    const hashed = await bcrypt.hash(password, 10);
    users.set(id, { _id: id, name, email, password: hashed });
    res.status(201).json({ token: makeToken(id), user: { id, name, email } });
  });

  app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;
    let found = null;
    for (const [, u] of users) { if (u.email === email) { found = u; break; } }
    if (!found) return res.status(401).json({ message: 'Invalid credentials' });
    const match = await bcrypt.compare(password, found.password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });
    res.json({ token: makeToken(found._id), user: { id: found._id, name: found.name, email: found.email } });
  });

  app.get('/api/auth/me', authMw, (req, res) => {
    res.json({ user: { id: req.user.id, name: req.user.name, email: req.user.email } });
  });

  // RESUME ROUTES
  app.get('/api/resumes', authMw, (req, res) => {
    const userResumes = [];
    for (const [, r] of resumes) { if (r.userId === req.user.id) userResumes.push(r); }
    userResumes.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    res.json(userResumes);
  });

  app.get('/api/resumes/:id', authMw, (req, res) => {
    const r = resumes.get(req.params.id);
    if (!r || r.userId !== req.user.id) return res.status(404).json({ message: 'Resume not found' });
    res.json(r);
  });

  app.post('/api/resumes', authMw, (req, res) => {
    const id = genId();
    const now = new Date().toISOString();
    const data = {
      ...req.body, _id: id, userId: req.user.id, createdAt: now, updatedAt: now,
      atsScore: calculateATSScore(req.body),
      personalInfo: req.body.personalInfo || { name: '', email: '', phone: '', location: '', linkedin: '', github: '', website: '', summary: '' },
      education: req.body.education || [], experience: req.body.experience || [], skills: req.body.skills || [],
      projects: req.body.projects || [], certifications: req.body.certifications || [],
      sectionOrder: req.body.sectionOrder || ['personalInfo', 'summary', 'experience', 'education', 'skills', 'projects', 'certifications'],
      template: req.body.template || 'modern', title: req.body.title || 'Untitled Resume'
    };
    resumes.set(id, data);
    res.status(201).json(data);
  });

  app.put('/api/resumes/:id', authMw, (req, res) => {
    const r = resumes.get(req.params.id);
    if (!r || r.userId !== req.user.id) return res.status(404).json({ message: 'Resume not found' });
    const updated = { ...r, ...req.body, _id: r._id, userId: r.userId, updatedAt: new Date().toISOString() };
    updated.atsScore = calculateATSScore(updated);
    resumes.set(req.params.id, updated);
    res.json(updated);
  });

  app.delete('/api/resumes/:id', authMw, (req, res) => {
    const r = resumes.get(req.params.id);
    if (!r || r.userId !== req.user.id) return res.status(404).json({ message: 'Resume not found' });
    resumes.delete(req.params.id);
    res.json({ message: 'Resume deleted successfully' });
  });

  // JOB ROUTES
  app.post('/api/jobs/match', authMw, (req, res) => {
    const { resumeId, jobDescription, jobTitle } = req.body;
    const r = resumes.get(resumeId);
    if (!r) return res.status(404).json({ message: 'Resume not found' });
    const result = matchResumeToJob(r, jobDescription);
    const id = genId();
    const matchData = { _id: id, userId: req.user.id, resumeId, jobTitle: jobTitle || 'Untitled', jobDescription, ...result, createdAt: new Date().toISOString() };
    matches.set(id, matchData);
    res.json(matchData);
  });

  app.post('/api/jobs/suggest', authMw, (req, res) => {
    const { skills, experience } = req.body;
    if (!skills || skills.length === 0) return res.status(400).json({ message: 'Skills required' });
    res.json(suggestJobRoles(skills, experience || []));
  });

  app.post('/api/jobs/skill-gap', authMw, (req, res) => {
    const { skills, targetRole } = req.body;
    if (!skills || !targetRole) return res.status(400).json({ message: 'Skills and target role required' });
    res.json(analyzeSkillGap(skills, targetRole));
  });

  app.get('/api/jobs/history', authMw, (req, res) => {
    const history = [];
    for (const [, m] of matches) { if (m.userId === req.user.id) history.push(m); }
    res.json(history.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 20));
  });

  console.log('📦 In-memory storage initialized with demo data');
  console.log('👤 Demo login: alex@example.com / password123');
}

start();
