/** Minimal Template - Clean, single-column, lots of whitespace */
export default function MinimalTemplate({ resume }) {
  const { personalInfo, education, experience, skills, projects, certifications } = resume;
  return (
    <div className="bg-white text-gray-900 p-8 md:p-10 font-sans text-sm leading-relaxed" style={{ fontFamily: 'Georgia, serif' }}>
      {/* Header */}
      <div className="text-center mb-6 pb-4 border-b border-gray-300">
        <h1 className="text-2xl font-bold tracking-wide uppercase text-gray-900 mb-1">{personalInfo.name || 'Your Name'}</h1>
        <p className="text-gray-600 text-xs tracking-wider">
          {[personalInfo.email, personalInfo.phone, personalInfo.location].filter(Boolean).join(' • ')}
        </p>
        {(personalInfo.linkedin || personalInfo.github || personalInfo.website) && (
          <p className="text-gray-500 text-xs mt-1">
            {[personalInfo.linkedin, personalInfo.github, personalInfo.website].filter(Boolean).join(' • ')}
          </p>
        )}
      </div>

      {/* Summary */}
      {personalInfo.summary && (
        <div className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-700 mb-2 border-b border-gray-200 pb-1">Summary</h2>
          <p className="text-gray-700 text-sm leading-relaxed">{personalInfo.summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience?.length > 0 && (
        <div className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-700 mb-3 border-b border-gray-200 pb-1">Experience</h2>
          {experience.map((exp, i) => (
            <div key={i} className="mb-4">
              <div className="flex justify-between items-baseline">
                <h3 className="font-bold text-gray-900">{exp.position}</h3>
                <span className="text-xs text-gray-500 italic">{exp.startDate} — {exp.current ? 'Present' : exp.endDate}</span>
              </div>
              <p className="text-gray-600 text-xs mb-1.5">{exp.company}</p>
              {exp.bullets?.length > 0 && (
                <ul className="list-disc list-outside ml-4 space-y-0.5">
                  {exp.bullets.filter(b => b.trim()).map((b, j) => <li key={j} className="text-gray-700 text-sm">{b}</li>)}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {education?.length > 0 && (
        <div className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-700 mb-3 border-b border-gray-200 pb-1">Education</h2>
          {education.map((edu, i) => (
            <div key={i} className="mb-2">
              <div className="flex justify-between items-baseline">
                <h3 className="font-bold text-gray-900">{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</h3>
                <span className="text-xs text-gray-500">{edu.startDate} — {edu.endDate}</span>
              </div>
              <p className="text-gray-600 text-xs">{edu.institution}{edu.gpa ? ` | GPA: ${edu.gpa}` : ''}</p>
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {skills?.length > 0 && (
        <div className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-700 mb-2 border-b border-gray-200 pb-1">Skills</h2>
          <p className="text-gray-700 text-sm">{skills.join(' • ')}</p>
        </div>
      )}

      {/* Projects */}
      {projects?.length > 0 && (
        <div className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-700 mb-3 border-b border-gray-200 pb-1">Projects</h2>
          {projects.map((p, i) => (
            <div key={i} className="mb-2">
              <h3 className="font-bold text-gray-900">{p.name}</h3>
              {p.description && <p className="text-gray-700 text-sm">{p.description}</p>}
              {p.technologies?.length > 0 && <p className="text-xs text-gray-500 italic">Built with: {p.technologies.join(', ')}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Certifications */}
      {certifications?.length > 0 && (
        <div className="mb-2">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-700 mb-2 border-b border-gray-200 pb-1">Certifications</h2>
          {certifications.map((c, i) => (
            <p key={i} className="text-sm text-gray-700">{c.name} — <span className="text-gray-500">{c.issuer} ({c.date})</span></p>
          ))}
        </div>
      )}
    </div>
  );
}
