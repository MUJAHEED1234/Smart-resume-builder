import { useMemo } from 'react';
import { calculateATSScore } from '../../utils/nlpEngine';

/** Animated circular ATS score gauge */
export default function ATSScoreIndicator({ resume }) {
  const score = useMemo(() => calculateATSScore(resume), [resume]);
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 80 ? '#10b981' : score >= 60 ? '#f59e0b' : score >= 40 ? '#f97316' : '#ef4444';
  const label = score >= 80 ? 'Excellent' : score >= 60 ? 'Good' : score >= 40 ? 'Fair' : 'Needs Work';

  return (
    <div className="glass-card p-5">
      <h3 className="section-title mb-4"><span>📈</span>ATS Score</h3>
      <div className="flex items-center gap-6">
        <div className="relative w-28 h-28 flex-shrink-0">
          <svg className="circular-progress w-full h-full" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" className="text-surface-200 dark:text-surface-700" strokeWidth="8" />
            <circle cx="60" cy="60" r="54" fill="none" stroke={color} strokeWidth="8" strokeLinecap="round"
              strokeDasharray={circumference} strokeDashoffset={offset} />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold" style={{ color }}>{score}</span>
            <span className="text-xs text-surface-500">/100</span>
          </div>
        </div>
        <div className="space-y-2 flex-1">
          <p className="font-semibold text-surface-800 dark:text-surface-200">{label}</p>
          <div className="space-y-1.5 text-xs">
            <ScoreRow label="Contact Info" filled={resume.personalInfo?.name && resume.personalInfo?.email} />
            <ScoreRow label="Summary" filled={(resume.personalInfo?.summary || '').length >= 50} />
            <ScoreRow label="Experience" filled={resume.experience?.length > 0} />
            <ScoreRow label="Education" filled={resume.education?.length > 0} />
            <ScoreRow label="Skills (5+)" filled={(resume.skills?.length || 0) >= 5} />
            <ScoreRow label="Projects" filled={resume.projects?.length > 0} />
          </div>
        </div>
      </div>
    </div>
  );
}

function ScoreRow({ label, filled }) {
  return (
    <div className="flex items-center gap-2">
      <span className={filled ? 'text-emerald-500' : 'text-surface-300 dark:text-surface-600'}>{filled ? '✓' : '○'}</span>
      <span className={`${filled ? 'text-surface-700 dark:text-surface-300' : 'text-surface-400 dark:text-surface-500'}`}>{label}</span>
    </div>
  );
}
