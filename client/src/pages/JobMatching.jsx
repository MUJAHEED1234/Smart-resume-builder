import { useState, useEffect } from 'react';
import { useResume } from '../context/ResumeContext';
import SkillGapAnalysis from '../components/ai/SkillGapAnalysis';
import { SAMPLE_JOB_DESCRIPTION } from '../utils/sampleData';
import api from '../services/api';

export default function JobMatching() {
  const { resume } = useResume();
  const [jobDesc, setJobDesc] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [result, setResult] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [resumes, setResumes] = useState([]);
  const [selectedResumeId, setSelectedResumeId] = useState('');

  useEffect(() => {
    api.get('/resumes').then(res => {
      setResumes(res.data);
      if (res.data.length > 0) setSelectedResumeId(res.data[0]._id);
    }).catch(() => {});
  }, []);

  // Suggest job roles from skills
  useEffect(() => {
    if (resume.skills?.length > 0) {
      api.post('/jobs/suggest', { skills: resume.skills })
        .then(res => setSuggestions(res.data))
        .catch(() => {});
    }
  }, [resume.skills]);

  const analyzeMatch = async () => {
    if (!jobDesc.trim() || !selectedResumeId) return;
    setLoading(true);
    try {
      const res = await api.post('/jobs/match', { resumeId: selectedResumeId, jobDescription: jobDesc, jobTitle });
      setResult(res.data);
    } catch (err) {
      console.error('Match failed:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadSampleJob = () => { setJobDesc(SAMPLE_JOB_DESCRIPTION); setJobTitle('Senior Software Engineer'); };
  const scoreColor = (s) => s >= 70 ? 'text-emerald-500' : s >= 40 ? 'text-amber-500' : 'text-red-500';
  const scoreBg = (s) => s >= 70 ? 'from-emerald-400 to-emerald-500' : s >= 40 ? 'from-amber-400 to-amber-500' : 'from-red-400 to-red-500';

  return (
    <div className="space-y-6">
      <div className="glass-card p-6 bg-gradient-to-r from-primary-500/5 to-accent-500/5">
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white">🎯 Job Matching</h1>
        <p className="text-surface-500 dark:text-surface-400 mt-1">Analyze how well your resume matches a job description</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input panel */}
        <div className="lg:col-span-2 space-y-4">
          <div className="glass-card p-5">
            <div className="flex justify-between items-center mb-4">
              <h3 className="section-title"><span>📋</span>Job Description</h3>
              <button onClick={loadSampleJob} className="btn-ghost text-xs">Load Sample</button>
            </div>
            <div className="mb-3">
              <label className="label">Select Resume</label>
              <select value={selectedResumeId} onChange={e => setSelectedResumeId(e.target.value)} className="input-field">
                {resumes.map(r => <option key={r._id} value={r._id}>{r.title}</option>)}
              </select>
            </div>
            <div className="mb-3">
              <label className="label">Job Title (optional)</label>
              <input type="text" value={jobTitle} onChange={e => setJobTitle(e.target.value)} className="input-field" placeholder="Senior Software Engineer" />
            </div>
            <div className="mb-4">
              <label className="label">Paste Job Description</label>
              <textarea value={jobDesc} onChange={e => setJobDesc(e.target.value)} className="input-field h-48 resize-none" placeholder="Paste the full job description here..." />
            </div>
            <button onClick={analyzeMatch} disabled={loading || !jobDesc.trim()} className="btn-primary w-full disabled:opacity-50">{loading ? 'Analyzing...' : '🔍 Analyze Match'}</button>
          </div>

          {/* Results */}
          {result && (
            <div className="glass-card p-5 animate-slide-up">
              <h3 className="section-title mb-4"><span>📊</span>Match Results</h3>
              {/* Score */}
              <div className="flex items-center gap-6 mb-6 p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50">
                <div className="text-center">
                  <p className={`text-4xl font-bold ${scoreColor(result.matchScore)}`}>{result.matchScore}%</p>
                  <p className="text-xs text-surface-500 mt-1">Match Score</p>
                </div>
                <div className="flex-1">
                  <div className="w-full bg-surface-200 dark:bg-surface-700 rounded-full h-4">
                    <div className={`h-4 rounded-full bg-gradient-to-r ${scoreBg(result.matchScore)} transition-all duration-700`} style={{ width: `${result.matchScore}%` }} />
                  </div>
                </div>
              </div>
              {/* Matched skills */}
              {result.matchedSkills?.length > 0 && (
                <div className="mb-4">
                  <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 mb-2">✅ Matched Skills ({result.matchedSkills.length})</p>
                  <div className="flex flex-wrap gap-1.5">{result.matchedSkills.map((s, i) => <span key={i} className="badge-success">{s}</span>)}</div>
                </div>
              )}
              {/* Missing skills */}
              {result.missingSkills?.length > 0 && (
                <div className="mb-4">
                  <p className="text-sm font-semibold text-red-600 dark:text-red-400 mb-2">❌ Missing Keywords ({result.missingSkills.length})</p>
                  <div className="flex flex-wrap gap-1.5">{result.missingSkills.map((s, i) => <span key={i} className="badge-danger">{s}</span>)}</div>
                </div>
              )}
              {/* Suggestions */}
              {result.suggestions?.length > 0 && (
                <div>
                  <p className="text-sm font-semibold text-surface-700 dark:text-surface-300 mb-2">💡 Suggestions</p>
                  <ul className="space-y-1.5">{result.suggestions.map((s, i) => <li key={i} className="flex items-start gap-2 text-sm text-surface-600 dark:text-surface-400"><span className="text-amber-500">⚡</span>{s}</li>)}</ul>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Side panel */}
        <div className="space-y-4">
          {/* Suggested roles */}
          {suggestions.length > 0 && (
            <div className="glass-card p-5">
              <h3 className="section-title mb-3"><span>💼</span>Suggested Roles</h3>
              <div className="space-y-2">
                {suggestions.map((s, i) => (
                  <div key={i} className="p-3 rounded-xl bg-surface-50 dark:bg-surface-800/30 border border-surface-200/50 dark:border-surface-700/50">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-sm text-surface-700 dark:text-surface-300">{s.role}</span>
                      <span className={`text-sm font-bold ${scoreColor(s.matchScore)}`}>{s.matchScore}%</span>
                    </div>
                    <div className="w-full bg-surface-200 dark:bg-surface-700 rounded-full h-1.5 mt-1.5">
                      <div className={`h-1.5 rounded-full bg-gradient-to-r ${scoreBg(s.matchScore)}`} style={{ width: `${s.matchScore}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          <SkillGapAnalysis />
        </div>
      </div>
    </div>
  );
}
