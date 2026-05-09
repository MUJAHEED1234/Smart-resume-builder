/** Modern Template - Two-column with colored sidebar, icons, skill bars */
export default function ModernTemplate({ resume }) {
  const { personalInfo, education, experience, skills, projects, certifications } = resume;
  return (
    <div className="bg-white text-gray-800 flex min-h-full text-sm" style={{ fontFamily: "'Inter', 'Segoe UI', sans-serif" }}>
      {/* Sidebar */}
      <div className="w-[35%] bg-gradient-to-b from-indigo-700 to-indigo-900 text-white p-6">
        <div className="mb-6">
          <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-2xl font-bold mb-3 mx-auto">
            {personalInfo.name?.charAt(0)?.toUpperCase() || 'U'}
          </div>
          <h1 className="text-lg font-bold text-center">{personalInfo.name || 'Your Name'}</h1>
          {personalInfo.location && <p className="text-indigo-200 text-xs text-center mt-0.5">📍 {personalInfo.location}</p>}
        </div>

        {/* Contact */}
        <div className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-200 mb-2">Contact</h2>
          <div className="space-y-1.5 text-xs">
            {personalInfo.email && <p className="flex items-center gap-2"><span>✉️</span>{personalInfo.email}</p>}
            {personalInfo.phone && <p className="flex items-center gap-2"><span>📱</span>{personalInfo.phone}</p>}
            {personalInfo.linkedin && <p className="flex items-center gap-2"><span>🔗</span>{personalInfo.linkedin}</p>}
            {personalInfo.github && <p className="flex items-center gap-2"><span>💻</span>{personalInfo.github}</p>}
            {personalInfo.website && <p className="flex items-center gap-2"><span>🌐</span>{personalInfo.website}</p>}
          </div>
        </div>

        {/* Skills */}
        {skills?.length > 0 && (
          <div className="mb-5">
            <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-200 mb-2">Skills</h2>
            <div className="space-y-2">
              {skills.map((skill, i) => (
                <div key={i}>
                  <p className="text-xs mb-0.5">{skill}</p>
                  <div className="w-full bg-indigo-600/40 rounded-full h-1.5"><div className="bg-white/80 h-1.5 rounded-full" style={{ width: `${Math.max(50, 95 - i * 5)}%` }} /></div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education in sidebar */}
        {education?.length > 0 && (
          <div className="mb-5">
            <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-200 mb-2">Education</h2>
            {education.map((edu, i) => (
              <div key={i} className="mb-2">
                <p className="font-semibold text-xs">{edu.degree}</p>
                <p className="text-indigo-200 text-xs">{edu.field}</p>
                <p className="text-indigo-300 text-xs">{edu.institution}</p>
                <p className="text-indigo-300 text-xs">{edu.startDate} — {edu.endDate}</p>
                {edu.gpa && <p className="text-indigo-200 text-xs">GPA: {edu.gpa}</p>}
              </div>
            ))}
          </div>
        )}

        {/* Certifications in sidebar */}
        {certifications?.length > 0 && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-200 mb-2">Certifications</h2>
            {certifications.map((c, i) => (
              <div key={i} className="mb-1.5">
                <p className="text-xs font-semibold">{c.name}</p>
                <p className="text-indigo-300 text-xs">{c.issuer} • {c.date}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">
        {/* Summary */}
        {personalInfo.summary && (
          <div className="mb-5">
            <h2 className="text-sm font-bold text-indigo-700 uppercase tracking-wider mb-2 pb-1 border-b-2 border-indigo-100">Professional Summary</h2>
            <p className="text-gray-600 text-sm leading-relaxed">{personalInfo.summary}</p>
          </div>
        )}

        {/* Experience */}
        {experience?.length > 0 && (
          <div className="mb-5">
            <h2 className="text-sm font-bold text-indigo-700 uppercase tracking-wider mb-3 pb-1 border-b-2 border-indigo-100">Experience</h2>
            {experience.map((exp, i) => (
              <div key={i} className="mb-4 relative pl-4 border-l-2 border-indigo-100">
                <div className="absolute -left-[5px] top-0.5 w-2 h-2 rounded-full bg-indigo-500" />
                <div className="flex justify-between items-baseline">
                  <h3 className="font-bold text-gray-800 text-sm">{exp.position}</h3>
                  <span className="text-xs text-gray-400">{exp.startDate} — {exp.current ? 'Present' : exp.endDate}</span>
                </div>
                <p className="text-indigo-600 text-xs font-medium mb-1">{exp.company}</p>
                {exp.bullets?.length > 0 && (
                  <ul className="space-y-0.5">
                    {exp.bullets.filter(b => b.trim()).map((b, j) => (
                      <li key={j} className="text-gray-600 text-sm flex items-start gap-1.5">
                        <span className="text-indigo-400 mt-1.5 text-[6px]">●</span>{b}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Projects */}
        {projects?.length > 0 && (
          <div className="mb-5">
            <h2 className="text-sm font-bold text-indigo-700 uppercase tracking-wider mb-3 pb-1 border-b-2 border-indigo-100">Projects</h2>
            {projects.map((p, i) => (
              <div key={i} className="mb-3">
                <h3 className="font-bold text-gray-800 text-sm">{p.name}</h3>
                {p.description && <p className="text-gray-600 text-sm">{p.description}</p>}
                {p.technologies?.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-1">
                    {p.technologies.map((t, j) => (
                      <span key={j} className="px-1.5 py-0.5 bg-indigo-50 text-indigo-600 rounded text-xs">{t}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
