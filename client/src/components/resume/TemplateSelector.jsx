import { useResume } from '../../context/ResumeContext';

const templates = [
  { id: 'minimal', name: 'Minimal', desc: 'Clean & elegant', icon: '📄' },
  { id: 'modern', name: 'Modern', desc: 'Two-column with sidebar', icon: '🎨' },
  { id: 'corporate', name: 'Corporate', desc: 'Traditional & formal', icon: '🏢' }
];

export default function TemplateSelector() {
  const { resume, updateField } = useResume();

  return (
    <div className="grid grid-cols-3 gap-3">
      {templates.map(t => (
        <button key={t.id} onClick={() => updateField('template', t.id)}
          className={`p-3 rounded-xl border-2 transition-all duration-200 text-left ${resume.template === t.id
            ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 shadow-glow'
            : 'border-surface-200 dark:border-surface-700 hover:border-primary-300 dark:hover:border-primary-700'}`}>
          <span className="text-xl">{t.icon}</span>
          <p className="font-semibold text-sm text-surface-800 dark:text-surface-200 mt-1">{t.name}</p>
          <p className="text-xs text-surface-500 dark:text-surface-400">{t.desc}</p>
        </button>
      ))}
    </div>
  );
}
