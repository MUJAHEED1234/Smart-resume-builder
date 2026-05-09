/**
 * Database Seed Script
 * Run: node seed/sampleData.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Resume = require('../models/Resume');

const sampleResume = {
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
    { institution: 'Stanford University', degree: 'Bachelor of Science', field: 'Computer Science', startDate: '2015-09', endDate: '2019-06', gpa: '3.8', description: 'Honors graduate with focus on distributed systems' }
  ],
  experience: [
    { company: 'Google', position: 'Senior Software Engineer', startDate: '2022-01', endDate: '', current: true, description: 'Core search team', bullets: ['Architected microservices handling 10M+ daily requests with 99.9% uptime', 'Led team of 5 engineers in redesigning the recommendation engine, improving CTR by 23%', 'Implemented CI/CD pipelines reducing deployment time from 2 hours to 15 minutes'] },
    { company: 'Meta', position: 'Software Engineer', startDate: '2019-07', endDate: '2021-12', current: false, description: 'News Feed team', bullets: ['Developed React components used by 2B+ users globally', 'Optimized database queries reducing page load time by 40%', 'Mentored 3 junior developers through onboarding process'] }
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

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/smart-resume-builder');
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Resume.deleteMany({});

    // Create sample user
    const user = await User.create({ name: 'Alex Johnson', email: 'alex@example.com', password: 'password123' });
    console.log('Created sample user: alex@example.com / password123');

    // Create sample resume
    await Resume.create({ ...sampleResume, userId: user._id, atsScore: 85 });
    console.log('Created sample resume');

    console.log('\n✅ Seed complete! Login with: alex@example.com / password123');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
}

seed();
