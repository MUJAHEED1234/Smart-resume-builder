/** Corporate Template - Traditional formal layout with serif accents */
export default function CorporateTemplate({ resume }) {
  const { personalInfo, education, experience, skills, projects, certifications } = resume;
  return (
    <div className="bg-white text-gray-900 p-8 md:p-10 text-sm" style={{ fontFamily: "'Times New Roman', 'Georgia', serif" }}>
      {/* Header - centered formal style */}
      <div className="text-center mb-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-1">{personalInfo.name || 'Your Name'}</h1>
        <div className="h-0.5 w-24 bg-gray-800 mx-auto mb-2" />
        <p className="text-gray-600 text-sm">
          {[personalInfo.email, personalInfo.phone, personalInfo.location].filter(Boolean).join(' | ')}
        </p>
        {(personalInfo.linkedin || personalInfo.github) && (
          <p className="text-gray-500 text-xs mt-0.5">
            {[personalInfo.linkedin, personalInfo.github, personalInfo.website].filter(Boolean).join(' | ')}
          </p>
        )}
      </div>

      <div className="border-t-2 border-b border-gray-800 py-0.5 mb-4" />

      {/* Summary */}
      {personalInfo.summary && (
        <div className="mb-4">
          <h2 className="text-sm font-bold text-gray-900 uppercase border-b border-gray-400 pb-0.5 mb-2">Professional Summary</h2>
          <p className="text-gray-700 text-sm leading-relaxed italic">{personalInfo.summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience?.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold text-gray-900 uppercase border-b border-gray-400 pb-0.5 mb-2">Professional Experience</h2>
          {experience.map((exp, i) => (
            <div key={i} className="mb-3">
              <div className="flex justify-between">
                <div>
                  <span className="font-bold">{exp.position}</span>
                  <span className="text-gray-600">, {exp.company}</span>
                </div>
                <span className="text-gray-500 text-xs italic">{exp.startDate} — {exp.current ? 'Present' : exp.endDate}</span>
              </div>
              {exp.bullets?.length > 0 && (
                <ul className="list-disc list-outside ml-5 mt-1 space-y-0.5">
                  {exp.bullets.filter(b => b.trim()).map((b, j) => <li key={j} className="text-gray-700 text-sm">{b}</li>)}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {education?.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold text-gray-900 uppercase border-b border-gray-400 pb-0.5 mb-2">Education</h2>
          {education.map((edu, i) => (
            <div key={i} className="mb-2 flex justify-between">
              <div>
                <span className="font-bold">{edu.degree} in {edu.field}</span>
                <span className="text-gray-600">, {edu.institution}</span>
                {edu.gpa && <span className="text-gray-500 text-xs ml-2">GPA: {edu.gpa}</span>}
              </div>
              <span className="text-gray-500 text-xs italic">{edu.startDate} — {edu.endDate}</span>
            </div>
          ))}
        </div>
      )}

      {/* Two-column: Skills and Certifications */}
      <div className="grid grid-cols-2 gap-6">
        {skills?.length > 0 && (
          <div className="mb-4">
            <h2 className="text-sm font-bold text-gray-900 uppercase border-b border-gray-400 pb-0.5 mb-2">Technical Skills</h2>
            <div className="flex flex-wrap gap-x-1 gap-y-0.5">
              {skills.map((s, i) => <span key={i} className="text-sm text-gray-700">{s}{i < skills.length - 1 ? ',' : ''}</span>)}
            </div>
          </div>
        )}
        {certifications?.length > 0 && (
          <div className="mb-4">
            <h2 className="text-sm font-bold text-gray-900 uppercase border-b border-gray-400 pb-0.5 mb-2">Certifications</h2>
            {certifications.map((c, i) => (
              <p key={i} className="text-sm text-gray-700 mb-0.5"><span className="font-semibold">{c.name}</span> — {c.issuer}, {c.date}</p>
            ))}
          </div>
        )}
      </div>

      {/* Projects */}
      {projects?.length > 0 && (
        <div className="mb-2">
          <h2 className="text-sm font-bold text-gray-900 uppercase border-b border-gray-400 pb-0.5 mb-2">Key Projects</h2>
          {projects.map((p, i) => (
            <div key={i} className="mb-2">
              <span className="font-bold">{p.name}</span>
              {p.description && <span className="text-gray-600"> — {p.description}</span>}
              {p.technologies?.length > 0 && <p className="text-xs text-gray-500 italic">Technologies: {p.technologies.join(', ')}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
