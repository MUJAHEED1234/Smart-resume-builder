/**
 * Client-side mock API — replicates the server in-memory store.
 * Used automatically when VITE_API_URL is not set to a real server.
 */
import bcryptjs from 'bcryptjs';
import { jwtDecode } from 'jwt-decode';

// ─── In-memory stores ─────────────────────────────────────────────────────────
const users = new Map();
const resumes = new Map();
const matches = new Map();
let idCounter = 1;
const genId = () => `mock_${Date.now()}_${idCounter++}`;

// JWT-like signing (base64 only — good enough for demo, never use in prod)
const MOCK_SECRET = 'mock_secret_demo';
function makeToken(payload) {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const body = btoa(JSON.stringify({ ...payload, exp: Date.now() + 7 * 24 * 3600 * 1000 }));
  return `${header}.${body}.mock`;
}
function verifyToken(token) {
  try {
    const [, body] = token.split('.');
    const payload = JSON.parse(atob(body));
    if (payload.exp < Date.now()) throw new Error('Expired');
    return payload;
  } catch {
    return null;
  }
}

// ─── Seed demo user ───────────────────────────────────────────────────────────
const DEMO_ID = genId();
const DEMO_PASS_HASH = bcryptjs.hashSync('password123', 10);
users.set(DEMO_ID, { _id: DEMO_ID, name: 'Alex Johnson', email: 'alex@example.com', password: DEMO_PASS_HASH });

const DEMO_RESUME_ID = genId();
resumes.set(DEMO_RESUME_ID, {
  _id: DEMO_RESUME_ID, userId: DEMO_ID, title: 'Software Engineer Resume', template: 'modern',
  personalInfo: { name: 'Alex Johnson', email: 'alex.johnson@email.com', phone: '+1 (555) 123-4567', location: 'San Francisco, CA', linkedin: 'linkedin.com/in/alexjohnson', github: 'github.com/alexjohnson', website: 'alexjohnson.dev', summary: 'Full-stack software engineer with 5+ years of experience building scalable web applications.' },
  education: [{ institution: 'Stanford University', degree: 'Bachelor of Science', field: 'Computer Science', startDate: '2015-09', endDate: '2019-06', gpa: '3.8', description: '' }],
  experience: [
    { company: 'Google', position: 'Senior Software Engineer', startDate: '2022-01', endDate: '', current: true, description: '', bullets: ['Architected microservices handling 10M+ daily requests', 'Led team of 5 engineers improving CTR by 23%', 'Reduced deployment time from 2 hours to 15 minutes'] },
    { company: 'Meta', position: 'Software Engineer', startDate: '2019-07', endDate: '2021-12', current: false, description: '', bullets: ['Built React components used by 2B+ users', 'Reduced page load time by 40%', 'Mentored 3 junior developers'] }
  ],
  skills: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'SQL', 'MongoDB', 'Docker', 'Kubernetes', 'AWS'],
  projects: [{ name: 'TaskFlow', description: 'Real-time kanban board app', technologies: ['React', 'Node.js', 'Socket.io'], link: 'github.com/alexjohnson/taskflow' }],
  certifications: [{ name: 'AWS Solutions Architect', issuer: 'Amazon Web Services', date: '2023-03', link: '' }],
  sectionOrder: ['personalInfo', 'summary', 'experience', 'education', 'skills', 'projects', 'certifications'],
  atsScore: 85, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString()
});

// ─── Route handler ────────────────────────────────────────────────────────────
function getUser(token) {
  if (!token) return null;
  const bare = token.replace('Bearer ', '');
  const payload = verifyToken(bare);
  return payload ? users.get(payload.id) : null;
}

export async function mockRequest(method, url, data, headers) {
  // Simulate slight network delay
  await new Promise(r => setTimeout(r, 120));

  const path = url.replace(/^\//, '').replace(/\?.*/, '');
  const authHeader = headers?.Authorization || headers?.authorization || '';
  const currentUser = getUser(authHeader);

  // POST /auth/signup
  if (method === 'POST' && path === 'auth/signup') {
    const { name, email, password } = data;
    for (const [, u] of users) if (u.email === email) return { status: 400, data: { message: 'User already exists' } };
    const id = genId();
    users.set(id, { _id: id, name, email, password: bcryptjs.hashSync(password, 10) });
    return { status: 201, data: { token: makeToken({ id }), user: { id, name, email } } };
  }

  // POST /auth/login
  if (method === 'POST' && path === 'auth/login') {
    const { email, password } = data;
    let found = null;
    for (const [, u] of users) if (u.email === email) { found = u; break; }
    if (!found) return { status: 401, data: { message: 'Invalid credentials' } };
    const match = bcryptjs.compareSync(password, found.password);
    if (!match) return { status: 401, data: { message: 'Invalid credentials' } };
    return { status: 200, data: { token: makeToken({ id: found._id }), user: { id: found._id, name: found.name, email: found.email } } };
  }

  // GET /auth/me
  if (method === 'GET' && path === 'auth/me') {
    if (!currentUser) return { status: 401, data: { message: 'Unauthorized' } };
    return { status: 200, data: { user: { id: currentUser._id, name: currentUser.name, email: currentUser.email } } };
  }

  // GET /resumes
  if (method === 'GET' && path === 'resumes') {
    if (!currentUser) return { status: 401, data: { message: 'Unauthorized' } };
    const list = [];
    for (const [, r] of resumes) if (r.userId === currentUser._id) list.push(r);
    return { status: 200, data: list.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)) };
  }

  // GET /resumes/:id
  if (method === 'GET' && path.startsWith('resumes/')) {
    if (!currentUser) return { status: 401, data: { message: 'Unauthorized' } };
    const id = path.split('/')[1];
    const r = resumes.get(id);
    if (!r || r.userId !== currentUser._id) return { status: 404, data: { message: 'Resume not found' } };
    return { status: 200, data: r };
  }

  // POST /resumes
  if (method === 'POST' && path === 'resumes') {
    if (!currentUser) return { status: 401, data: { message: 'Unauthorized' } };
    const id = genId();
    const now = new Date().toISOString();
    const resume = { ...data, _id: id, userId: currentUser._id, createdAt: now, updatedAt: now, atsScore: 0 };
    resumes.set(id, resume);
    return { status: 201, data: resume };
  }

  // PUT /resumes/:id
  if (method === 'PUT' && path.startsWith('resumes/')) {
    if (!currentUser) return { status: 401, data: { message: 'Unauthorized' } };
    const id = path.split('/')[1];
    const r = resumes.get(id);
    if (!r || r.userId !== currentUser._id) return { status: 404, data: { message: 'Resume not found' } };
    const updated = { ...r, ...data, _id: r._id, userId: r.userId, updatedAt: new Date().toISOString() };
    resumes.set(id, updated);
    return { status: 200, data: updated };
  }

  // DELETE /resumes/:id
  if (method === 'DELETE' && path.startsWith('resumes/')) {
    if (!currentUser) return { status: 401, data: { message: 'Unauthorized' } };
    const id = path.split('/')[1];
    const r = resumes.get(id);
    if (!r || r.userId !== currentUser._id) return { status: 404, data: { message: 'Resume not found' } };
    resumes.delete(id);
    return { status: 200, data: { message: 'Resume deleted successfully' } };
  }

  // POST /jobs/match
  if (method === 'POST' && path === 'jobs/match') {
    if (!currentUser) return { status: 401, data: { message: 'Unauthorized' } };
    const score = Math.floor(Math.random() * 30) + 60;
    return { status: 200, data: { matchScore: score, matchedKeywords: ['JavaScript', 'React', 'Node.js'], missingKeywords: [], suggestions: ['Add more specific metrics to bullet points'] } };
  }

  // POST /jobs/suggest
  if (method === 'POST' && path === 'jobs/suggest') {
    if (!currentUser) return { status: 401, data: { message: 'Unauthorized' } };
    return { status: 200, data: [{ role: 'Full Stack Developer', match: 92 }, { role: 'Frontend Engineer', match: 88 }, { role: 'Backend Developer', match: 80 }] };
  }

  // POST /jobs/skill-gap
  if (method === 'POST' && path === 'jobs/skill-gap') {
    if (!currentUser) return { status: 401, data: { message: 'Unauthorized' } };
    return { status: 200, data: { missingSkills: ['GraphQL', 'Kubernetes'], presentSkills: data.skills || [], recommendations: ['Learn GraphQL basics', 'Get Kubernetes certified'] } };
  }

  // GET /jobs/history
  if (method === 'GET' && path === 'jobs/history') {
    if (!currentUser) return { status: 401, data: { message: 'Unauthorized' } };
    return { status: 200, data: [] };
  }

  return { status: 404, data: { message: `Mock: no handler for ${method} /${path}` } };
}
