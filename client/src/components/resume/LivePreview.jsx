import { useResume } from '../../context/ResumeContext';
import MinimalTemplate from './templates/MinimalTemplate';
import ModernTemplate from './templates/ModernTemplate';
import CorporateTemplate from './templates/CorporateTemplate';

const TEMPLATES = {
  minimal: MinimalTemplate,
  modern: ModernTemplate,
  corporate: CorporateTemplate
};

export default function LivePreview() {
  const { resume } = useResume();
  const Template = TEMPLATES[resume.template] || ModernTemplate;

  return (
    <div className="glass-card overflow-hidden">
      <div className="px-4 py-3 border-b border-surface-200/60 dark:border-surface-700/60 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-surface-700 dark:text-surface-300">📄 Live Preview</h3>
        <span className="badge-primary text-xs">{resume.template}</span>
      </div>
      <div id="resume-preview" className="bg-white overflow-auto max-h-[800px] scrollbar-thin" style={{ aspectRatio: '8.5/11' }}>
        <Template resume={resume} />
      </div>
    </div>
  );
}
