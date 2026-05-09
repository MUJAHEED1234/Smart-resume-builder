import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useResume } from '../context/ResumeContext';
import { useAutoSave } from '../hooks/useAutoSave';
import ResumeForm from '../components/resume/ResumeForm';
import LivePreview from '../components/resume/LivePreview';
import TemplateSelector from '../components/resume/TemplateSelector';
import ATSScoreIndicator from '../components/ai/ATSScoreIndicator';
import AISuggestions from '../components/ai/AISuggestions';
import { exportToPdf } from '../utils/exportPdf';
import { exportToDocx } from '../utils/exportDocx';
import { SAMPLE_RESUME } from '../utils/sampleData';
import api from '../services/api';

export default function ResumeBuilder() {
  const [searchParams] = useSearchParams();
  const resumeId = searchParams.get('id');
  const { resume, loadResume, resetResume, setResumeId, isDirty, setIsDirty } = useResume();
  const [loading, setLoading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  useAutoSave(resume, resumeId, isDirty, setIsDirty);

  useEffect(() => {
    if (resumeId) {
      setLoading(true);
      api.get(`/resumes/${resumeId}`)
        .then(res => loadResume(res.data))
        .catch(err => console.error('Failed to load resume:', err))
        .finally(() => setLoading(false));
    } else {
      resetResume();
    }
  }, [resumeId]);

  const loadSample = () => { loadResume(SAMPLE_RESUME); if (resumeId) { setResumeId(resumeId); setIsDirty(true); } };

  if (loading) return <div className="flex items-center justify-center py-20"><div className="animate-pulse-soft text-surface-400">Loading resume...</div></div>;

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="glass-card p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-bold text-surface-800 dark:text-surface-200">📝 Resume Builder</h2>
          {isDirty && <span className="badge-warning text-xs">Unsaved changes</span>}
          {!isDirty && resumeId && <span className="badge-success text-xs">Saved</span>}
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={loadSample} className="btn-ghost text-xs">Load Sample</button>
          <button onClick={() => setShowPreview(!showPreview)} className="btn-secondary text-xs lg:hidden">{showPreview ? 'Edit' : 'Preview'}</button>
          <button onClick={() => exportToPdf('resume-preview', `${resume.title || 'resume'}.pdf`)} className="btn-secondary text-xs">📥 PDF</button>
          <button onClick={() => exportToDocx(resume, `${resume.title || 'resume'}.docx`)} className="btn-secondary text-xs">📄 DOCX</button>
        </div>
      </div>

      {/* Template selector */}
      <div className="glass-card p-4">
        <h3 className="section-title mb-3"><span>🎨</span>Choose Template</h3>
        <TemplateSelector />
      </div>

      {/* Main content: form + preview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className={`${showPreview ? 'hidden lg:block' : ''}`}>
          <ResumeForm />
        </div>
        <div className={`space-y-4 ${!showPreview ? 'hidden lg:block' : ''}`}>
          <LivePreview />
          <ATSScoreIndicator resume={resume} />
          <AISuggestions />
        </div>
      </div>
    </div>
  );
}
