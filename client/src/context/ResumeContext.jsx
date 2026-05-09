import { createContext, useContext, useState, useCallback } from 'react';

const ResumeContext = createContext();

const DEFAULT_RESUME = {
  title: 'Untitled Resume',
  template: 'modern',
  personalInfo: { name: '', email: '', phone: '', location: '', linkedin: '', github: '', website: '', summary: '' },
  education: [],
  experience: [],
  skills: [],
  projects: [],
  certifications: [],
  sectionOrder: ['personalInfo', 'summary', 'experience', 'education', 'skills', 'projects', 'certifications'],
  atsScore: 0
};

export function ResumeProvider({ children }) {
  const [resume, setResume] = useState({ ...DEFAULT_RESUME });
  const [resumeId, setResumeId] = useState(null);
  const [isDirty, setIsDirty] = useState(false);

  const updateField = useCallback((section, value) => {
    setResume(prev => ({ ...prev, [section]: value }));
    setIsDirty(true);
  }, []);

  const updatePersonalInfo = useCallback((field, value) => {
    setResume(prev => ({ ...prev, personalInfo: { ...prev.personalInfo, [field]: value } }));
    setIsDirty(true);
  }, []);

  const addItem = useCallback((section) => {
    const templates = {
      education: { institution: '', degree: '', field: '', startDate: '', endDate: '', gpa: '', description: '' },
      experience: { company: '', position: '', startDate: '', endDate: '', current: false, description: '', bullets: [''] },
      projects: { name: '', description: '', technologies: [], link: '' },
      certifications: { name: '', issuer: '', date: '', link: '' }
    };
    setResume(prev => ({ ...prev, [section]: [...prev[section], { ...templates[section] }] }));
    setIsDirty(true);
  }, []);

  const removeItem = useCallback((section, index) => {
    setResume(prev => ({ ...prev, [section]: prev[section].filter((_, i) => i !== index) }));
    setIsDirty(true);
  }, []);

  const updateItem = useCallback((section, index, field, value) => {
    setResume(prev => {
      const items = [...prev[section]];
      items[index] = { ...items[index], [field]: value };
      return { ...prev, [section]: items };
    });
    setIsDirty(true);
  }, []);

  const loadResume = useCallback((data) => {
    setResume({ ...DEFAULT_RESUME, ...data });
    setResumeId(data._id || null);
    setIsDirty(false);
  }, []);

  const resetResume = useCallback(() => {
    setResume({ ...DEFAULT_RESUME });
    setResumeId(null);
    setIsDirty(false);
  }, []);

  return (
    <ResumeContext.Provider value={{
      resume, resumeId, isDirty, setIsDirty, setResumeId,
      updateField, updatePersonalInfo, addItem, removeItem, updateItem,
      loadResume, resetResume, DEFAULT_RESUME
    }}>
      {children}
    </ResumeContext.Provider>
  );
}

export const useResume = () => useContext(ResumeContext);
