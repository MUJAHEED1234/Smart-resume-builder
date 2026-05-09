import { useResume } from '../context/ResumeContext';
import { useNavigate } from 'react-router-dom';
import MinimalTemplate from '../components/resume/templates/MinimalTemplate';
import ModernTemplate from '../components/resume/templates/ModernTemplate';
import CorporateTemplate from '../components/resume/templates/CorporateTemplate';
import { SAMPLE_RESUME } from '../utils/sampleData';

const templates = [
  { id: 'minimal', name: 'Minimal', desc: 'Clean, elegant, single-column layout with serif typography. Perfect for academic and traditional industries.', icon: '📄', Component: MinimalTemplate },
  { id: 'modern', name: 'Modern', desc: 'Two-column design with a colored sidebar, skill bars, and icons. Great for tech and creative roles.', icon: '🎨', Component: ModernTemplate },
  { id: 'corporate', name: 'Corporate', desc: 'Traditional formal layout with serif fonts. Ideal for finance, law, and corporate positions.', icon: '🏢', Component: CorporateTemplate }
];

export default function Templates() {
  const { updateField } = useResume();
  const navigate = useNavigate();

  const handleUseTemplate = (id) => {
    updateField('template', id);
    navigate('/builder');
  };

  return (
    <div className="space-y-6">
      <div className="glass-card p-6 bg-gradient-to-r from-primary-500/5 to-accent-500/5">
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white">🎨 Resume Templates</h1>
        <p className="text-surface-500 dark:text-surface-400 mt-1">Choose a professional template for your resume</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {templates.map(t => (
          <div key={t.id} className="glass-card overflow-hidden group hover:shadow-card-hover transition-all">
            <div className="bg-white border-b border-surface-200 overflow-hidden h-[400px]" style={{ transform: 'scale(0.7)', transformOrigin: 'top left', width: '142.85%', height: '571px' }}>
              <t.Component resume={SAMPLE_RESUME} />
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">{t.icon}</span>
                <h3 className="font-bold text-surface-800 dark:text-surface-200">{t.name}</h3>
              </div>
              <p className="text-sm text-surface-500 dark:text-surface-400 mb-4">{t.desc}</p>
              <button onClick={() => handleUseTemplate(t.id)} className="btn-primary w-full text-sm">Use This Template</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
