import { useMemo } from 'react';
import { useResume } from '../../context/ResumeContext';
import { analyzeBulletPoints, ACTION_VERBS, WEAK_PHRASES } from '../../utils/nlpEngine';

/** AI-powered resume suggestions panel */
export default function AISuggestions() {
  const { resume } = useResume();

  const allBullets = useMemo(() => {
    return resume.experience?.flatMap(exp => exp.bullets || []).filter(b => b.trim()) || [];
  }, [resume.experience]);

  const analysis = useMemo(() => analyzeBulletPoints(allBullets), [allBullets]);
  const issues = analysis.filter(a => a.suggestions.length > 0);
  const allVerbs = Object.entries(ACTION_VERBS);

  return (
    <div className="glass-card p-5">
      <h3 className="section-title mb-4"><span>✨</span>AI Suggestions</h3>

      {allBullets.length === 0 ? (
        <div className="text-center py-6 text-surface-400">
          <p className="text-3xl mb-2">📝</p>
          <p className="text-sm">Add experience bullet points to get AI suggestions</p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Score summary */}
          <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-50 dark:bg-surface-800/50">
            <div className={`text-2xl ${issues.length === 0 ? '' : ''}`}>{issues.length === 0 ? '🎉' : '💡'}</div>
            <div>
              <p className="font-semibold text-sm text-surface-800 dark:text-surface-200">
                {issues.length === 0 ? 'Looking great!' : `${issues.length} bullet point${issues.length > 1 ? 's' : ''} can be improved`}
              </p>
              <p className="text-xs text-surface-500">{allBullets.length} bullet points analyzed</p>
            </div>
          </div>

          {/* Issues */}
          {issues.slice(0, 5).map((item, i) => (
            <div key={i} className="p-3 rounded-xl border border-amber-200 dark:border-amber-800/50 bg-amber-50/50 dark:bg-amber-900/10">
              <p className="text-sm text-surface-700 dark:text-surface-300 mb-2 font-medium">"{item.text.substring(0, 80)}{item.text.length > 80 ? '...' : ''}"</p>
              {item.suggestions.map((s, j) => (
                <div key={j} className="flex items-start gap-2 text-xs mb-1">
                  <span className="text-amber-500 mt-0.5">⚡</span>
                  <span className="text-surface-600 dark:text-surface-400">
                    {s.type === 'weak_phrase' && <>Replace <strong>"{s.original}"</strong> with <strong>{s.suggestion}</strong></>}
                    {s.type === 'missing_action_verb' && <>Start with a strong action verb: {s.examples}</>}
                    {s.type === 'no_metrics' && <>{s.suggestion}</>}
                    {s.type === 'too_long' && <>{s.suggestion}</>}
                  </span>
                </div>
              ))}
            </div>
          ))}

          {/* Action verbs reference */}
          <div className="pt-2 border-t border-surface-200/60 dark:border-surface-700/60">
            <p className="text-xs font-semibold text-surface-600 dark:text-surface-400 mb-2">💪 Strong Action Verbs</p>
            <div className="space-y-1.5">
              {allVerbs.slice(0, 4).map(([category, verbs]) => (
                <div key={category}>
                  <span className="text-xs font-medium text-primary-600 dark:text-primary-400 capitalize">{category}: </span>
                  <span className="text-xs text-surface-500">{verbs.slice(0, 4).join(', ')}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
