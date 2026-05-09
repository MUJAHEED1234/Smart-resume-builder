/** Sample resume data for testing */
export const SAMPLE_RESUME = {
  title: 'Software Engineer Resume',
  template: 'modern',
  personalInfo: {
    name: 'Alex Johnson',
    email: 'alex.johnson@email.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/alexjohnson',
    github: 'github.com/alexjohnson',
    website: 'alexjohnson.dev',
    summary: 'Full-stack software engineer with 5+ years of experience building scalable web applications. Proficient in React, Node.js, and cloud technologies. Passionate about clean code and user-centric design.'
  },
  education: [
    { institution: 'Stanford University', degree: 'Bachelor of Science', field: 'Computer Science', startDate: '2015-09', endDate: '2019-06', gpa: '3.8', description: '' }
  ],
  experience: [
    { company: 'Google', position: 'Senior Software Engineer', startDate: '2022-01', endDate: '', current: true, description: '', bullets: ['Architected microservices handling 10M+ daily requests with 99.9% uptime', 'Led team of 5 engineers in redesigning the recommendation engine, improving CTR by 23%', 'Implemented CI/CD pipelines reducing deployment time from 2 hours to 15 minutes'] },
    { company: 'Meta', position: 'Software Engineer', startDate: '2019-07', endDate: '2021-12', current: false, description: '', bullets: ['Developed React components used by 2B+ users globally', 'Optimized database queries reducing page load time by 40%', 'Mentored 3 junior developers through onboarding process'] }
  ],
  skills: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'SQL', 'MongoDB', 'Docker', 'Kubernetes', 'AWS', 'Git', 'GraphQL', 'REST API', 'Agile', 'CI/CD'],
  projects: [
    { name: 'TaskFlow', description: 'Real-time project management app with drag-and-drop kanban boards', technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB'], link: 'github.com/alexjohnson/taskflow' },
    { name: 'DataViz Pro', description: 'Interactive data visualization dashboard for business analytics', technologies: ['D3.js', 'Python', 'Flask', 'PostgreSQL'], link: 'github.com/alexjohnson/dataviz' }
  ],
  certifications: [
    { name: 'AWS Solutions Architect', issuer: 'Amazon Web Services', date: '2023-03', link: '' },
    { name: 'Google Cloud Professional', issuer: 'Google', date: '2022-08', link: '' }
  ],
  sectionOrder: ['personalInfo', 'summary', 'experience', 'education', 'skills', 'projects', 'certifications']
};

export const SAMPLE_JOB_DESCRIPTION = `We are looking for a Senior Software Engineer to join our team. 

Requirements:
- 5+ years of experience in software development
- Strong proficiency in JavaScript, TypeScript, and React
- Experience with Node.js and backend development
- Knowledge of SQL and NoSQL databases (PostgreSQL, MongoDB)
- Experience with cloud services (AWS, GCP, or Azure)
- Familiarity with Docker and Kubernetes
- Experience with CI/CD pipelines
- Strong problem-solving and communication skills
- Experience with Agile/Scrum methodologies
- Knowledge of REST APIs and GraphQL

Nice to have:
- Experience with microservices architecture
- Knowledge of machine learning concepts
- Open source contributions`;
