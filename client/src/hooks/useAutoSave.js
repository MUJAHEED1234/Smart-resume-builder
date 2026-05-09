import { useEffect, useRef } from 'react';
import { useDebounce } from './useDebounce';
import api from '../services/api';

/**
 * Auto-saves resume data to the backend
 * Uses debouncing to prevent excessive API calls
 */
export function useAutoSave(resume, resumeId, isDirty, setIsDirty) {
  const debouncedResume = useDebounce(resume, 2000);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) { isFirstRender.current = false; return; }
    if (!isDirty || !resumeId) return;

    const save = async () => {
      try {
        await api.put(`/resumes/${resumeId}`, debouncedResume);
        setIsDirty(false);
        console.log('✅ Auto-saved');
      } catch (err) {
        console.error('Auto-save failed:', err);
      }
    };
    save();
  }, [debouncedResume]);
}
