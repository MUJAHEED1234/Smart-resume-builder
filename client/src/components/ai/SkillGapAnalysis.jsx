import { useState, useMemo } from 'react';
import { useResume } from '../../context/ResumeContext';
import { JOB_ROLES } from '../../utils/skillDatabase';

/** Skill Gap Analysis with radar-style visualization and learning roadmap */
export default function SkillGapAnalysis() {
  const { resume } = useResume();
  const [targetRole, setTargetRole] = useState('');

  const analysis = useMemo(() => {
    if (!targetRole || !JOB_ROLES[targetRole]) return null;
    const required = JOB_ROLES[targetRole].skills;
    const userSkills = resume.skills.map(s => s.toLowerCase());
    const matched = required.filter(s => userSkills.some(us => us.toLowerCase() === s.toLowerCase() || us.toLowerCase().includes(s.toLowerCase())));
    const missing = required.filter(s => !matched.map(m => m.toLowerCase()).includes(s.toLowerCase()));
    const proficiency = Math.round((matched.length / required.length) * 100);
    return { matched, missing, proficiency, total: required.length };
  }, [targetRole, resume.skills]);

  return (
    <div className="glass-card p-5">
      <h3 className="section-title mb-4"><span>🔍</span>Skill Gap Analysis</h3>

      <div className="mb-4">
        <label className="label">Select Target Role</label>
        <select value={targetRole} onChange={e => setTargetRole(e.target.value)} className="input-field">
          <option value="">Choose a job role...</option>
          {Object.keys(JOB_ROLES).map(role => <option key={role} value={role}>{role}</option>)}
        </select>
      </div>

      {analysis && (
        <div className="space-y-4 animate-fade-in">
          {/* Proficiency gauge */}
          <div className="p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-semibold text-surface-700 dark:text-surface-300">Role Match</span>
              <span className={`text-lg font-bold ${analysis.proficiency >= 70 ? 'text-emerald-500' : analysis.proficiency >= 40 ? 'text-amber-500' : 'text-red-500'}`}>
                {analysis.proficiency}%
              </span>
            </div>
            <div className="w-full bg-surface-200 dark:bg-surface-700 rounded-full h-3">
              <div className={`h-3 rounded-full transition-all duration-700 ${analysis.proficiency >= 70 ? 'bg-gradient-to-r from-emerald-400 to-emerald-500' : analysis.proficiency >= 40 ? 'bg-gradient-to-r from-amber-400 to-amber-500' : 'bg-gradient-to-r from-red-400 to-red-500'}`}
                style={{ width: `${analysis.proficiency}%` }} />
            </div>
            <p className="text-xs text-surface-500 mt-1">{analysis.matched.length} of {analysis.total} required skills</p>
          </div>

          {/* Matched skills */}
          {analysis.matched.length > 0 && (
            <div>
              <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 mb-2">✅ Skills You Have ({analysis.matched.length})</p>
              <div className="flex flex-wrap gap-1.5">
                {analysis.matched.map((s, i) => <span key={i} className="badge-success">{s}</span>)}
              </div>
            </div>
          )}

          {/* Missing skills */}
          {analysis.missing.length > 0 && (
            <div>
              <p className="text-sm font-semibold text-red-600 dark:text-red-400 mb-2">❌ Skills to Learn ({analysis.missing.length})</p>
              <div className="flex flex-wrap gap-1.5">
                {analysis.missing.map((s, i) => <span key={i} className="badge-danger">{s}</span>)}
              </div>
            </div>
          )}

          {/* Learning roadmap */}
          {analysis.missing.length > 0 && (
            <div className="pt-3 border-t border-surface-200/60 dark:border-surface-700/60">
              <p className="text-sm font-semibold text-surface-700 dark:text-surface-300 mb-3">📚 Learning Roadmap</p>
              <div className="space-y-2">
                {analysis.missing.map((skill, i) => (
                  <div key={i} className="flex items-center gap-3 p-2 rounded-lg bg-surface-50 dark:bg-surface-800/30">
                    <span className={`badge text-xs ${i < 2 ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300' : i < 4 ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300' : 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'}`}>
                      {i < 2 ? 'High' : i < 4 ? 'Medium' : 'Low'}
                    </span>
                    <span className="text-sm text-surface-700 dark:text-surface-300 flex-1">{skill}</span>
                    <span className="text-xs text-surface-400">{i < 2 ? '~4 weeks' : i < 4 ? '~6 weeks' : '~8 weeks'}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {!analysis && resume.skills.length === 0 && (
        <div className="text-center py-6 text-surface-400">
          <p className="text-3xl mb-2">🎯</p>
          <p className="text-sm">Add skills to your resume to see gap analysis</p>
        </div>
      )}
    </div>
  );
}
