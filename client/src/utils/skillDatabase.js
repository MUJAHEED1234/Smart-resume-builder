/**
 * Curated skill database with job role mappings
 */
export const SKILL_CATEGORIES = {
  'Programming Languages': ['JavaScript', 'Python', 'Java', 'C++', 'C#', 'TypeScript', 'Go', 'Rust', 'Ruby', 'PHP', 'Swift', 'Kotlin', 'R', 'Scala', 'Dart'],
  'Frontend': ['React', 'Vue.js', 'Angular', 'Next.js', 'HTML', 'CSS', 'Tailwind CSS', 'Bootstrap', 'SASS', 'jQuery', 'Redux', 'Svelte', 'Webpack', 'Vite'],
  'Backend': ['Node.js', 'Express', 'Django', 'Flask', 'Spring Boot', 'FastAPI', 'Ruby on Rails', 'ASP.NET', 'GraphQL', 'REST API', 'Microservices'],
  'Database': ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Firebase', 'Elasticsearch', 'DynamoDB', 'SQLite', 'Cassandra', 'Oracle'],
  'Cloud & DevOps': ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD', 'Jenkins', 'Terraform', 'Ansible', 'Linux', 'Nginx'],
  'Data Science': ['Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch', 'Pandas', 'NumPy', 'Scikit-learn', 'NLP', 'Computer Vision', 'Tableau', 'Power BI'],
  'Mobile': ['React Native', 'Flutter', 'SwiftUI', 'Android SDK', 'iOS Development', 'Xamarin', 'Ionic'],
  'Tools & Others': ['Git', 'GitHub', 'Jira', 'Figma', 'VS Code', 'Postman', 'Agile', 'Scrum', 'Testing', 'Security']
};

export const JOB_ROLES = {
  'Software Developer': { skills: ['JavaScript', 'Python', 'React', 'Node.js', 'SQL', 'Git', 'REST API', 'Docker', 'Agile', 'TypeScript', 'HTML', 'CSS'] },
  'Frontend Developer': { skills: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript', 'Tailwind CSS', 'Next.js', 'Git', 'Figma', 'Responsive Design', 'Redux'] },
  'Backend Developer': { skills: ['Node.js', 'Python', 'Java', 'SQL', 'MongoDB', 'REST API', 'Docker', 'AWS', 'Redis', 'Microservices', 'Git', 'Linux'] },
  'Full Stack Developer': { skills: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'SQL', 'HTML', 'CSS', 'Git', 'Docker', 'REST API', 'TypeScript', 'AWS'] },
  'Data Analyst': { skills: ['Python', 'SQL', 'Excel', 'Tableau', 'Power BI', 'Statistics', 'R', 'Pandas', 'Data Visualization'] },
  'Data Scientist': { skills: ['Python', 'Machine Learning', 'Deep Learning', 'TensorFlow', 'SQL', 'Statistics', 'Pandas', 'NumPy', 'Scikit-learn', 'NLP'] },
  'DevOps Engineer': { skills: ['Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Jenkins', 'Terraform', 'Linux', 'Python', 'Bash', 'Git', 'Ansible'] },
  'Cybersecurity Analyst': { skills: ['Network Security', 'Penetration Testing', 'SIEM', 'Python', 'Linux', 'Encryption', 'Incident Response', 'Compliance'] },
  'UI/UX Designer': { skills: ['Figma', 'Sketch', 'Adobe XD', 'User Research', 'Wireframing', 'Prototyping', 'HTML', 'CSS', 'Design Thinking'] },
  'Project Manager': { skills: ['Agile', 'Scrum', 'Jira', 'Risk Management', 'Budgeting', 'Communication', 'Leadership', 'MS Project'] },
  'Mobile Developer': { skills: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'JavaScript', 'Firebase', 'REST API', 'Git'] },
  'Cloud Architect': { skills: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Terraform', 'Microservices', 'Networking', 'Security', 'Linux'] }
};

export const ALL_SKILLS = [...new Set(Object.values(SKILL_CATEGORIES).flat())];

export function getSkillSuggestions(currentSkills, targetRole) {
  const roleData = JOB_ROLES[targetRole];
  if (!roleData) return [];
  return roleData.skills.filter(s => !currentSkills.some(cs => cs.toLowerCase() === s.toLowerCase()));
}
