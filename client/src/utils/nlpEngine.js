/**
 * Client-side NLP Engine
 * Provides instant AI-like feedback without external API calls
 */

export const ACTION_VERBS = {
  leadership: ['Spearheaded', 'Orchestrated', 'Championed', 'Directed', 'Oversaw', 'Mentored', 'Pioneered', 'Mobilized'],
  achievement: ['Achieved', 'Exceeded', 'Surpassed', 'Delivered', 'Accomplished', 'Generated', 'Maximized', 'Outperformed'],
  technical: ['Engineered', 'Architected', 'Developed', 'Implemented', 'Automated', 'Optimized', 'Integrated', 'Deployed', 'Configured'],
  analysis: ['Analyzed', 'Evaluated', 'Assessed', 'Investigated', 'Researched', 'Identified', 'Quantified', 'Forecasted'],
  improvement: ['Improved', 'Enhanced', 'Streamlined', 'Revamped', 'Transformed', 'Modernized', 'Accelerated', 'Upgraded'],
  creation: ['Created', 'Designed', 'Built', 'Established', 'Launched', 'Initiated', 'Devised', 'Formulated'],
  management: ['Managed', 'Coordinated', 'Supervised', 'Organized', 'Prioritized', 'Delegated', 'Maintained', 'Administered']
};

export const WEAK_PHRASES = [
  { weak: 'responsible for', suggestion: 'Led / Managed', explanation: 'Use active verbs instead of passive descriptions' },
  { weak: 'helped with', suggestion: 'Contributed to / Facilitated', explanation: 'Be more specific about your contribution' },
  { weak: 'worked on', suggestion: 'Developed / Engineered / Built', explanation: 'Specify what you actually did' },
  { weak: 'was involved in', suggestion: 'Participated in / Drove', explanation: 'Show your active role' },
  { weak: 'duties included', suggestion: 'Executed / Delivered', explanation: 'Focus on achievements, not duties' },
  { weak: 'assisted', suggestion: 'Supported / Enabled / Facilitated', explanation: 'Show the impact of your assistance' },
  { weak: 'handled', suggestion: 'Managed / Oversaw / Directed', explanation: 'Use more professional verbs' },
  { weak: 'in charge of', suggestion: 'Directed / Managed / Led', explanation: 'Use authoritative action verbs' },
  { weak: 'tasked with', suggestion: 'Executed / Delivered / Accomplished', explanation: 'Focus on results, not assignments' }
];

export function analyzeBulletPoints(bullets) {
  const allVerbs = Object.values(ACTION_VERBS).flat();
  return bullets.map((bullet, idx) => {
    const suggestions = [];
    WEAK_PHRASES.forEach(({ weak, suggestion, explanation }) => {
      if (bullet.toLowerCase().includes(weak)) suggestions.push({ type: 'weak_phrase', original: weak, suggestion, explanation });
    });
    if (!allVerbs.some(v => bullet.trim().toLowerCase().startsWith(v.toLowerCase())) && bullet.trim().length > 0) {
      suggestions.push({ type: 'missing_action_verb', suggestion: 'Start with a strong action verb', examples: allVerbs.slice(0, 5).join(', ') });
    }
    if (!/\d+/.test(bullet) && bullet.length > 20) {
      suggestions.push({ type: 'no_metrics', suggestion: 'Add quantifiable metrics (%, $, numbers)' });
    }
    if (bullet.length > 150) suggestions.push({ type: 'too_long', suggestion: 'Keep under 150 characters' });
    return { index: idx, text: bullet, suggestions, score: suggestions.length === 0 ? 100 : Math.max(0, 100 - suggestions.length * 25) };
  });
}

export function calculateATSScore(resume) {
  let score = 0;
  const cf = ['name', 'email', 'phone', 'location'];
  score += Math.round((cf.filter(f => resume.personalInfo?.[f]?.trim()).length / cf.length) * 15);
  const sl = (resume.personalInfo?.summary || '').length;
  score += sl >= 50 ? 10 : sl >= 20 ? 5 : 0;
  if (resume.experience?.length > 0) {
    score += 10;
    const bc = resume.experience.reduce((s, e) => s + (e.bullets?.length || 0), 0);
    if (bc >= 3) score += 5; if (bc >= 6) score += 5;
    const allV = Object.values(ACTION_VERBS).flat();
    if (resume.experience.flatMap(e => e.bullets || []).some(b => allV.some(v => b.toLowerCase().startsWith(v.toLowerCase())))) score += 5;
  }
  if (resume.education?.length > 0) score += resume.education.some(e => e.institution && e.degree) ? 10 : 5;
  const sc = resume.skills?.length || 0;
  if (sc >= 1) score += 5; if (sc >= 5) score += 5; if (sc >= 10) score += 5; if (sc >= 15) score += 5;
  if (resume.projects?.length > 0) { score += 5; if (resume.projects.some(p => p.description && p.technologies?.length > 0)) score += 5; }
  if (resume.certifications?.length > 0) score += 5;
  const req = ['personalInfo', 'experience', 'education', 'skills'];
  if (req.filter(s => s === 'personalInfo' ? resume.personalInfo?.name : resume[s]?.length > 0).length === req.length) score += 5;
  return Math.min(score, 100);
}

export function suggestImprovements(text) {
  const improvements = [];
  if (text.length < 30) improvements.push('Add more detail to strengthen this point');
  WEAK_PHRASES.forEach(({ weak, suggestion }) => { if (text.toLowerCase().includes(weak)) improvements.push(`Replace "${weak}" with "${suggestion}"`); });
  if (!/\d/.test(text)) improvements.push('Add numbers or percentages to quantify impact');
  return improvements;
}
