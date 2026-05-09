/**
 * NLP Engine - Server-side
 * ATS scoring, bullet analysis, keyword extraction
 */

const ACTION_VERBS = {
  leadership: ['Spearheaded', 'Orchestrated', 'Championed', 'Directed', 'Oversaw', 'Mentored', 'Pioneered'],
  achievement: ['Achieved', 'Exceeded', 'Surpassed', 'Delivered', 'Accomplished', 'Generated', 'Maximized'],
  technical: ['Engineered', 'Architected', 'Developed', 'Implemented', 'Automated', 'Optimized', 'Integrated', 'Deployed'],
  analysis: ['Analyzed', 'Evaluated', 'Assessed', 'Investigated', 'Researched', 'Identified', 'Quantified'],
  improvement: ['Improved', 'Enhanced', 'Streamlined', 'Revamped', 'Transformed', 'Modernized', 'Accelerated'],
  creation: ['Created', 'Designed', 'Built', 'Established', 'Launched', 'Initiated', 'Devised'],
  management: ['Managed', 'Coordinated', 'Supervised', 'Organized', 'Prioritized', 'Delegated', 'Maintained']
};

const WEAK_PHRASES = [
  { weak: 'responsible for', suggestion: 'Led / Managed' },
  { weak: 'helped with', suggestion: 'Contributed to / Facilitated' },
  { weak: 'worked on', suggestion: 'Developed / Engineered / Built' },
  { weak: 'was involved in', suggestion: 'Drove / Participated in' },
  { weak: 'duties included', suggestion: 'Executed / Delivered' },
  { weak: 'assisted', suggestion: 'Supported / Enabled' },
  { weak: 'handled', suggestion: 'Managed / Oversaw' },
  { weak: 'in charge of', suggestion: 'Directed / Led' },
  { weak: 'tasked with', suggestion: 'Executed / Accomplished' }
];

function calculateATSScore(resume) {
  let score = 0;
  // Contact info (15pts)
  const cf = ['name', 'email', 'phone', 'location'];
  score += Math.round((cf.filter(f => resume.personalInfo?.[f]?.trim()).length / cf.length) * 15);
  // Summary (10pts)
  const sl = (resume.personalInfo?.summary || '').length;
  score += sl >= 50 ? 10 : sl >= 20 ? 5 : 0;
  // Experience (25pts)
  if (resume.experience?.length > 0) {
    score += 10;
    const bc = resume.experience.reduce((s, e) => s + (e.bullets?.length || 0), 0);
    if (bc >= 3) score += 5;
    if (bc >= 6) score += 5;
    const allV = Object.values(ACTION_VERBS).flat();
    const allB = resume.experience.flatMap(e => e.bullets || []);
    if (allB.some(b => allV.some(v => b.toLowerCase().startsWith(v.toLowerCase())))) score += 5;
  }
  // Education (10pts)
  if (resume.education?.length > 0) score += resume.education.some(e => e.institution && e.degree) ? 10 : 5;
  // Skills (20pts)
  const sc = resume.skills?.length || 0;
  if (sc >= 1) score += 5; if (sc >= 5) score += 5; if (sc >= 10) score += 5; if (sc >= 15) score += 5;
  // Projects (10pts)
  if (resume.projects?.length > 0) {
    score += 5;
    if (resume.projects.some(p => p.description && p.technologies?.length > 0)) score += 5;
  }
  // Certs (5pts)
  if (resume.certifications?.length > 0) score += 5;
  // Completeness (5pts)
  const req = ['personalInfo', 'experience', 'education', 'skills'];
  const filled = req.filter(s => s === 'personalInfo' ? resume.personalInfo?.name : resume[s]?.length > 0).length;
  if (filled === req.length) score += 5;
  return Math.min(score, 100);
}

function extractKeywords(text) {
  if (!text) return [];
  const stops = new Set(['the','a','an','and','or','but','in','on','at','to','for','of','with','by','from','as','is','was','are','were','been','be','have','has','had','do','does','did','will','would','could','should','this','that','these','those','i','me','my','we','our','you','your','he','she','it','they','them','their','what','which','who','when','where','why','how','all','each','every','both','few','more','most','other','some','such','no','not','only','own','same','so','than','too','very','just','also','about','into','over','under','through','during','before','after']);
  const words = text.toLowerCase().replace(/[^a-z0-9\s\+\#\.]/gi, ' ').split(/\s+/).filter(w => w.length > 2 && !stops.has(w));
  const freq = {};
  words.forEach(w => { freq[w] = (freq[w] || 0) + 1; });
  return Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 30).map(([w]) => w);
}

module.exports = { calculateATSScore, extractKeywords, ACTION_VERBS, WEAK_PHRASES };
