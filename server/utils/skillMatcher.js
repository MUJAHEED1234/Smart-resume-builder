/**
 * Skill Matcher - Job matching and skill gap analysis engine
 */
const { extractKeywords } = require('./nlpEngine');

// Job roles with required skills
const JOB_ROLES = {
  'Software Developer': {
    skills: ['javascript', 'python', 'java', 'react', 'node.js', 'sql', 'git', 'html', 'css', 'typescript', 'rest api', 'agile', 'docker'],
    resources: { 'javascript': 'https://javascript.info', 'react': 'https://react.dev', 'python': 'https://python.org' }
  },
  'Frontend Developer': {
    skills: ['html', 'css', 'javascript', 'react', 'typescript', 'tailwind', 'next.js', 'vue', 'responsive design', 'git', 'figma', 'webpack'],
    resources: { 'react': 'https://react.dev', 'typescript': 'https://typescriptlang.org', 'next.js': 'https://nextjs.org' }
  },
  'Backend Developer': {
    skills: ['node.js', 'python', 'java', 'sql', 'mongodb', 'rest api', 'docker', 'aws', 'redis', 'microservices', 'git', 'linux'],
    resources: { 'node.js': 'https://nodejs.org', 'docker': 'https://docker.com', 'aws': 'https://aws.amazon.com/training' }
  },
  'Data Analyst': {
    skills: ['python', 'sql', 'excel', 'tableau', 'power bi', 'statistics', 'r', 'pandas', 'data visualization', 'machine learning'],
    resources: { 'python': 'https://python.org', 'tableau': 'https://tableau.com', 'sql': 'https://sqlzoo.net' }
  },
  'Data Scientist': {
    skills: ['python', 'machine learning', 'deep learning', 'tensorflow', 'pytorch', 'sql', 'statistics', 'pandas', 'numpy', 'scikit-learn', 'nlp', 'r'],
    resources: { 'tensorflow': 'https://tensorflow.org', 'pytorch': 'https://pytorch.org' }
  },
  'DevOps Engineer': {
    skills: ['docker', 'kubernetes', 'aws', 'ci/cd', 'jenkins', 'terraform', 'linux', 'python', 'bash', 'monitoring', 'git', 'ansible'],
    resources: { 'kubernetes': 'https://kubernetes.io', 'terraform': 'https://terraform.io' }
  },
  'Cybersecurity Analyst': {
    skills: ['network security', 'penetration testing', 'siem', 'firewalls', 'python', 'linux', 'encryption', 'incident response', 'compliance', 'vulnerability assessment'],
    resources: { 'cybersecurity': 'https://cybrary.it', 'linux': 'https://linux.org' }
  },
  'UI/UX Designer': {
    skills: ['figma', 'sketch', 'adobe xd', 'user research', 'wireframing', 'prototyping', 'html', 'css', 'design thinking', 'usability testing'],
    resources: { 'figma': 'https://figma.com', 'design thinking': 'https://interaction-design.org' }
  },
  'Project Manager': {
    skills: ['agile', 'scrum', 'jira', 'risk management', 'budgeting', 'stakeholder management', 'communication', 'leadership', 'ms project', 'planning'],
    resources: { 'scrum': 'https://scrum.org', 'agile': 'https://agilealliance.org' }
  },
  'Mobile Developer': {
    skills: ['react native', 'flutter', 'swift', 'kotlin', 'java', 'javascript', 'firebase', 'rest api', 'git', 'ui design', 'app store deployment'],
    resources: { 'react native': 'https://reactnative.dev', 'flutter': 'https://flutter.dev' }
  }
};

function matchResumeToJob(resume, jobDescription) {
  const resumeSkills = (resume.skills || []).map(s => s.toLowerCase());
  const resumeText = [
    resume.personalInfo?.summary || '',
    ...(resume.experience || []).flatMap(e => [e.description || '', ...(e.bullets || [])]),
    ...(resume.projects || []).map(p => p.description || '')
  ].join(' ').toLowerCase();

  const jobKeywords = extractKeywords(jobDescription);
  const jobLower = jobDescription.toLowerCase();

  const matchedSkills = resumeSkills.filter(s => jobLower.includes(s) || jobKeywords.includes(s));
  const allJobSkills = jobKeywords.filter(k => !['experience', 'years', 'required', 'preferred', 'ability', 'team', 'work', 'knowledge', 'strong', 'excellent'].includes(k));
  const missingSkills = allJobSkills.filter(k => !resumeSkills.includes(k) && !resumeText.includes(k)).slice(0, 10);

  const totalRelevant = Math.max(allJobSkills.length, 1);
  const matchScore = Math.min(Math.round((matchedSkills.length / totalRelevant) * 100), 100);

  const suggestions = [];
  if (matchedSkills.length < 3) suggestions.push('Add more relevant skills to your resume');
  if (!resume.personalInfo?.summary) suggestions.push('Add a professional summary targeting this role');
  if (missingSkills.length > 5) suggestions.push('Consider gaining experience in: ' + missingSkills.slice(0, 3).join(', '));
  if ((resume.experience || []).length === 0) suggestions.push('Add work experience relevant to this position');

  return { matchScore, matchedSkills, missingSkills, suggestions, keywordAnalysis: { found: matchedSkills, missing: missingSkills, density: matchScore } };
}

function suggestJobRoles(skills, experience) {
  const userSkills = skills.map(s => s.toLowerCase());
  const results = [];

  for (const [role, data] of Object.entries(JOB_ROLES)) {
    const matched = data.skills.filter(s => userSkills.some(us => us.includes(s) || s.includes(us)));
    const score = Math.round((matched.length / data.skills.length) * 100);
    if (score > 15) {
      results.push({ role, matchScore: score, matchedSkills: matched, totalRequired: data.skills.length, missingSkills: data.skills.filter(s => !matched.includes(s)) });
    }
  }

  return results.sort((a, b) => b.matchScore - a.matchScore).slice(0, 5);
}

function analyzeSkillGap(skills, targetRole) {
  const roleData = JOB_ROLES[targetRole];
  if (!roleData) return { error: 'Role not found', availableRoles: Object.keys(JOB_ROLES) };

  const userSkills = skills.map(s => s.toLowerCase());
  const matched = roleData.skills.filter(s => userSkills.some(us => us.includes(s) || s.includes(us)));
  const missing = roleData.skills.filter(s => !matched.includes(s));
  const proficiency = Math.round((matched.length / roleData.skills.length) * 100);

  const roadmap = missing.map((skill, i) => ({
    skill,
    priority: i < 3 ? 'High' : i < 6 ? 'Medium' : 'Low',
    estimatedWeeks: i < 3 ? 4 : i < 6 ? 6 : 8,
    resource: roleData.resources?.[skill] || 'https://www.udemy.com/topic/' + skill.replace(/\s/g, '-')
  }));

  return { targetRole, proficiency, matchedSkills: matched, missingSkills: missing, totalRequired: roleData.skills.length, roadmap, availableRoles: Object.keys(JOB_ROLES) };
}

module.exports = { matchResumeToJob, suggestJobRoles, analyzeSkillGap, JOB_ROLES };
