import { useState } from 'react';
import { useResume } from '../../context/ResumeContext';
import { SKILL_CATEGORIES, ALL_SKILLS } from '../../utils/skillDatabase';

const Section = ({ id, title, icon, children, count, isOpen, onToggle }) => (
  <div className="glass-card overflow-hidden mb-4 animate-fade-in">
    <button onClick={() => onToggle(id)} className="w-full flex items-center justify-between p-4 hover:bg-surface-50 dark:hover:bg-surface-800/50 transition-colors">
      <span className="section-title"><span>{icon}</span>{title}{count > 0 && <span className="badge-primary ml-2">{count}</span>}</span>
      <svg className={`w-5 h-5 text-surface-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
    </button>
    {isOpen && <div className="p-4 pt-0 border-t border-surface-100 dark:border-surface-700/50">{children}</div>}
  </div>
);

/**
 * ResumeForm - Dynamic form with add/remove sections
 * Handles all resume data input with live sync to preview
 */
export default function ResumeForm() {
  const { resume, updatePersonalInfo, updateField, addItem, removeItem, updateItem } = useResume();
  const [skillInput, setSkillInput] = useState('');
  const [techInput, setTechInput] = useState({});
  const [openSections, setOpenSections] = useState({ personal: true, experience: true, education: true, skills: true, projects: false, certifications: false });

  const toggle = (s) => setOpenSections(prev => ({ ...prev, [s]: !prev[s] }));

  const addSkill = () => {
    if (skillInput.trim() && !resume.skills.includes(skillInput.trim())) {
      updateField('skills', [...resume.skills, skillInput.trim()]);
      setSkillInput('');
    }
  };

  const removeSkill = (idx) => updateField('skills', resume.skills.filter((_, i) => i !== idx));

  const addBullet = (expIdx) => {
    const exp = resume.experience[expIdx];
    updateItem('experience', expIdx, 'bullets', [...(exp.bullets || []), '']);
  };

  const removeBullet = (expIdx, bulletIdx) => {
    const exp = resume.experience[expIdx];
    updateItem('experience', expIdx, 'bullets', exp.bullets.filter((_, i) => i !== bulletIdx));
  };

  const updateBullet = (expIdx, bulletIdx, value) => {
    const exp = resume.experience[expIdx];
    const bullets = [...exp.bullets];
    bullets[bulletIdx] = value;
    updateItem('experience', expIdx, 'bullets', bullets);
  };

  const addTech = (projIdx) => {
    const key = `proj-${projIdx}`;
    const val = techInput[key]?.trim();
    if (val && !resume.projects[projIdx].technologies.includes(val)) {
      updateItem('projects', projIdx, 'technologies', [...resume.projects[projIdx].technologies, val]);
      setTechInput(prev => ({ ...prev, [key]: '' }));
    }
  };

  const removeTech = (projIdx, techIdx) => {
    updateItem('projects', projIdx, 'technologies', resume.projects[projIdx].technologies.filter((_, i) => i !== techIdx));
  };

  return (
    <div className="space-y-0">
      {/* Resume Title */}
      <div className="mb-4">
        <input type="text" value={resume.title} onChange={e => updateField('title', e.target.value)} className="text-xl font-bold bg-transparent border-none outline-none text-surface-800 dark:text-surface-200 w-full" placeholder="Resume Title" />
      </div>

      {/* Personal Information */}
      <Section id="personal" title="Personal Information" icon="👤" isOpen={openSections.personal} onToggle={toggle}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
          {[
            { key: 'name', label: 'Full Name', placeholder: 'John Doe' },
            { key: 'email', label: 'Email', placeholder: 'john@example.com' },
            { key: 'phone', label: 'Phone', placeholder: '+1 (555) 123-4567' },
            { key: 'location', label: 'Location', placeholder: 'San Francisco, CA' },
            { key: 'linkedin', label: 'LinkedIn', placeholder: 'linkedin.com/in/johndoe' },
            { key: 'github', label: 'GitHub', placeholder: 'github.com/johndoe' },
            { key: 'website', label: 'Website', placeholder: 'johndoe.dev' }
          ].map(f => (
            <div key={f.key}>
              <label className="label">{f.label}</label>
              <input type="text" value={resume.personalInfo[f.key]} onChange={e => updatePersonalInfo(f.key, e.target.value)} className="input-field" placeholder={f.placeholder} />
            </div>
          ))}
        </div>
        <div className="mt-3">
          <label className="label">Professional Summary</label>
          <textarea value={resume.personalInfo.summary} onChange={e => updatePersonalInfo('summary', e.target.value)} className="input-field h-24 resize-none" placeholder="Brief professional summary highlighting your key strengths..." />
        </div>
      </Section>

      {/* Experience */}
      <Section id="experience" title="Work Experience" icon="💼" count={resume.experience.length} isOpen={openSections.experience} onToggle={toggle}>
        <div className="space-y-4 mt-3">
          {resume.experience.map((exp, i) => (
            <div key={i} className="p-4 bg-surface-50 dark:bg-surface-800/30 rounded-xl border border-surface-200/50 dark:border-surface-700/50">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-medium text-surface-600 dark:text-surface-400">Experience #{i + 1}</span>
                <button onClick={() => removeItem('experience', i)} className="btn-danger text-xs">Remove</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div><label className="label">Company</label><input type="text" value={exp.company} onChange={e => updateItem('experience', i, 'company', e.target.value)} className="input-field" placeholder="Google" /></div>
                <div><label className="label">Position</label><input type="text" value={exp.position} onChange={e => updateItem('experience', i, 'position', e.target.value)} className="input-field" placeholder="Senior Software Engineer" /></div>
                <div><label className="label">Start Date</label><input type="month" value={exp.startDate} onChange={e => updateItem('experience', i, 'startDate', e.target.value)} className="input-field" /></div>
                <div>
                  <label className="label">End Date</label>
                  <input type="month" value={exp.endDate} onChange={e => updateItem('experience', i, 'endDate', e.target.value)} className="input-field" disabled={exp.current} />
                  <label className="flex items-center gap-2 mt-1.5 text-xs text-surface-500 cursor-pointer">
                    <input type="checkbox" checked={exp.current} onChange={e => updateItem('experience', i, 'current', e.target.checked)} className="rounded" /> Currently working here
                  </label>
                </div>
              </div>
              {/* Bullet points */}
              <div className="mt-3">
                <label className="label">Key Achievements</label>
                {exp.bullets?.map((bullet, j) => (
                  <div key={j} className="flex gap-2 mb-2">
                    <span className="text-surface-400 mt-3 text-sm">•</span>
                    <input type="text" value={bullet} onChange={e => updateBullet(i, j, e.target.value)} className="input-field flex-1" placeholder="Describe an achievement with measurable impact..." />
                    <button onClick={() => removeBullet(i, j)} className="text-red-400 hover:text-red-600 text-sm mt-2">✕</button>
                  </div>
                ))}
                <button onClick={() => addBullet(i)} className="text-primary-500 hover:text-primary-600 text-sm font-medium mt-1">+ Add Bullet Point</button>
              </div>
            </div>
          ))}
          <button onClick={() => addItem('experience')} className="btn-secondary w-full">+ Add Experience</button>
        </div>
      </Section>

      {/* Education */}
      <Section id="education" title="Education" icon="🎓" count={resume.education.length} isOpen={openSections.education} onToggle={toggle}>
        <div className="space-y-4 mt-3">
          {resume.education.map((edu, i) => (
            <div key={i} className="p-4 bg-surface-50 dark:bg-surface-800/30 rounded-xl border border-surface-200/50 dark:border-surface-700/50">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-medium text-surface-600 dark:text-surface-400">Education #{i + 1}</span>
                <button onClick={() => removeItem('education', i)} className="btn-danger text-xs">Remove</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div><label className="label">Institution</label><input type="text" value={edu.institution} onChange={e => updateItem('education', i, 'institution', e.target.value)} className="input-field" placeholder="Stanford University" /></div>
                <div><label className="label">Degree</label><input type="text" value={edu.degree} onChange={e => updateItem('education', i, 'degree', e.target.value)} className="input-field" placeholder="Bachelor of Science" /></div>
                <div><label className="label">Field of Study</label><input type="text" value={edu.field} onChange={e => updateItem('education', i, 'field', e.target.value)} className="input-field" placeholder="Computer Science" /></div>
                <div><label className="label">GPA</label><input type="text" value={edu.gpa} onChange={e => updateItem('education', i, 'gpa', e.target.value)} className="input-field" placeholder="3.8" /></div>
                <div><label className="label">Start Date</label><input type="month" value={edu.startDate} onChange={e => updateItem('education', i, 'startDate', e.target.value)} className="input-field" /></div>
                <div><label className="label">End Date</label><input type="month" value={edu.endDate} onChange={e => updateItem('education', i, 'endDate', e.target.value)} className="input-field" /></div>
              </div>
            </div>
          ))}
          <button onClick={() => addItem('education')} className="btn-secondary w-full">+ Add Education</button>
        </div>
      </Section>

      {/* Skills */}
      <Section id="skills" title="Skills" icon="🛠️" count={resume.skills.length} isOpen={openSections.skills} onToggle={toggle}>
        <div className="mt-3">
          <div className="flex gap-2 mb-3">
            <input type="text" value={skillInput} onChange={e => setSkillInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addSkill())} className="input-field flex-1" placeholder="Type a skill and press Enter..." list="skill-suggestions" />
            <button onClick={addSkill} className="btn-primary">Add</button>
            <datalist id="skill-suggestions">{ALL_SKILLS.filter(s => !resume.skills.includes(s)).slice(0, 10).map(s => <option key={s} value={s} />)}</datalist>
          </div>
          <div className="flex flex-wrap gap-2">
            {resume.skills.map((skill, i) => (
              <span key={i} className="inline-flex items-center gap-1 px-3 py-1.5 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 rounded-lg text-sm font-medium">
                {skill}
                <button onClick={() => removeSkill(i)} className="text-primary-400 hover:text-red-500 ml-0.5">✕</button>
              </span>
            ))}
          </div>
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects" title="Projects" icon="🚀" count={resume.projects.length} isOpen={openSections.projects} onToggle={toggle}>
        <div className="space-y-4 mt-3">
          {resume.projects.map((proj, i) => (
            <div key={i} className="p-4 bg-surface-50 dark:bg-surface-800/30 rounded-xl border border-surface-200/50 dark:border-surface-700/50">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-medium text-surface-600 dark:text-surface-400">Project #{i + 1}</span>
                <button onClick={() => removeItem('projects', i)} className="btn-danger text-xs">Remove</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div><label className="label">Project Name</label><input type="text" value={proj.name} onChange={e => updateItem('projects', i, 'name', e.target.value)} className="input-field" placeholder="TaskFlow" /></div>
                <div><label className="label">Link</label><input type="text" value={proj.link} onChange={e => updateItem('projects', i, 'link', e.target.value)} className="input-field" placeholder="github.com/..." /></div>
              </div>
              <div className="mt-3"><label className="label">Description</label><textarea value={proj.description} onChange={e => updateItem('projects', i, 'description', e.target.value)} className="input-field h-16 resize-none" placeholder="Describe the project..." /></div>
              <div className="mt-3">
                <label className="label">Technologies</label>
                <div className="flex gap-2 mb-2">
                  <input type="text" value={techInput[`proj-${i}`] || ''} onChange={e => setTechInput(prev => ({ ...prev, [`proj-${i}`]: e.target.value }))} onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addTech(i))} className="input-field flex-1" placeholder="React, Node.js..." />
                  <button onClick={() => addTech(i)} className="btn-secondary text-sm">Add</button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {proj.technologies?.map((t, j) => (
                    <span key={j} className="inline-flex items-center gap-1 px-2 py-1 bg-accent-50 dark:bg-accent-900/20 text-accent-700 dark:text-accent-300 rounded text-xs font-medium">
                      {t}<button onClick={() => removeTech(i, j)} className="text-accent-400 hover:text-red-500">✕</button>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
          <button onClick={() => addItem('projects')} className="btn-secondary w-full">+ Add Project</button>
        </div>
      </Section>

      {/* Certifications */}
      <Section id="certifications" title="Certifications" icon="🏆" count={resume.certifications.length} isOpen={openSections.certifications} onToggle={toggle}>
        <div className="space-y-4 mt-3">
          {resume.certifications.map((cert, i) => (
            <div key={i} className="p-4 bg-surface-50 dark:bg-surface-800/30 rounded-xl border border-surface-200/50 dark:border-surface-700/50">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-medium text-surface-600 dark:text-surface-400">Certification #{i + 1}</span>
                <button onClick={() => removeItem('certifications', i)} className="btn-danger text-xs">Remove</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div><label className="label">Name</label><input type="text" value={cert.name} onChange={e => updateItem('certifications', i, 'name', e.target.value)} className="input-field" placeholder="AWS Solutions Architect" /></div>
                <div><label className="label">Issuer</label><input type="text" value={cert.issuer} onChange={e => updateItem('certifications', i, 'issuer', e.target.value)} className="input-field" placeholder="Amazon Web Services" /></div>
                <div><label className="label">Date</label><input type="month" value={cert.date} onChange={e => updateItem('certifications', i, 'date', e.target.value)} className="input-field" /></div>
              </div>
            </div>
          ))}
          <button onClick={() => addItem('certifications')} className="btn-secondary w-full">+ Add Certification</button>
        </div>
      </Section>
    </div>
  );
}
