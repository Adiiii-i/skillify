import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  analyzeResume,
  getSamples,
  fetchSamplePdfFile,
  getHistoryItem,
} from '../services/api';

const AnalysisContext = createContext(null);

export function AnalysisProvider({ children }) {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [samples, setSamples] = useState([]);
  const [samplesLoading, setSamplesLoading] = useState(true);
  const [activeSampleId, setActiveSampleId] = useState(null);

  // Editable studio drafts synchronized to active result
  const [resumeDraft, setResumeDraft] = useState('');
  const [coverLetterDraft, setCoverLetterDraft] = useState('');
  const [outreachProDraft, setOutreachProDraft] = useState('');
  const [outreachCreativeDraft, setOutreachCreativeDraft] = useState('');

  const syncDraftsFromResult = useCallback((data) => {
    if (!data) return;
    setResumeDraft(data.tailored_resume || '');
    setCoverLetterDraft(data.cover_letter || '');
    setOutreachProDraft(data.outreach_professional || '');
    setOutreachCreativeDraft(data.outreach_creative || '');
  }, []);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const res = await getSamples();
        if (mounted) {
          setSamples(res.samples || []);
        }
      } catch (err) {
        console.warn('Could not load sample profiles:', err);
      } finally {
        if (mounted) {
          setSamplesLoading(false);
        }
      }
    };
    load();
    return () => {
      mounted = false;
    };
  }, []);

  const selectFile = useCallback((selectedFile) => {
    if (!selectedFile) return;
    if (!selectedFile.name.toLowerCase().endsWith('.pdf')) {
      setError('Only PDF files are supported so our layout inspector can audit columns, margins, and extractability.');
      return;
    }
    if (selectedFile.size > 5 * 1024 * 1024) {
      setError('Resume PDF must be under 5 MB.');
      return;
    }
    setFile(selectedFile);
    setActiveSampleId(null);
    setError('');
  }, []);

  const runAnalysis = useCallback(
    async (overrideFile = null, overrideJd = null) => {
      const targetFile = overrideFile || file;
      const targetJd = overrideJd !== null ? overrideJd : jobDescription;

      if (!targetFile) {
        setError('Upload a PDF resume or load one of the curated sample profiles first.');
        return null;
      }

      setLoading(true);
      setError('');

      try {
        const data = await analyzeResume(targetFile, targetJd);
        setResult(data);
        syncDraftsFromResult(data);
        return data;
      } catch (err) {
        setError(err.message || 'Analysis failed. Please verify the backend service is running.');
        return null;
      } finally {
        setLoading(false);
      }
    },
    [file, jobDescription, syncDraftsFromResult]
  );

  const loadSample = useCallback(
    async (sampleId, { autoAnalyze = false } = {}) => {
      const meta = samples.find((s) => s.id === sampleId);
      setError('');
      try {
        const filename = meta?.filename || `${sampleId}_resume.pdf`;
        const sampleFile = await fetchSamplePdfFile(sampleId, filename);
        const sampleJd = meta?.job_description || '';
        setFile(sampleFile);
        setJobDescription(sampleJd);
        setActiveSampleId(sampleId);

        if (autoAnalyze) {
          return await runAnalysis(sampleFile, sampleJd);
        }
        return { file: sampleFile, jobDescription: sampleJd };
      } catch (err) {
        setError(`Could not load sample resume: ${err.message}`);
        return null;
      }
    },
    [samples, runAnalysis]
  );

  const loadFromHistory = useCallback(
    async (analysisId) => {
      setLoading(true);
      setError('');
      try {
        const data = await getHistoryItem(analysisId);
        setResult(data);
        syncDraftsFromResult(data);
        setActiveSampleId(null);
        return data;
      } catch (err) {
        setError(`Could not restore saved analysis: ${err.message}`);
        return null;
      } finally {
        setLoading(false);
      }
    },
    [syncDraftsFromResult]
  );

  const resetResumeDraft = useCallback(() => {
    setResumeDraft(result?.tailored_resume || '');
  }, [result]);

  const resetCoverLetterDraft = useCallback(() => {
    setCoverLetterDraft(result?.cover_letter || '');
  }, [result]);

  const resetOutreachDrafts = useCallback(() => {
    setOutreachProDraft(result?.outreach_professional || '');
    setOutreachCreativeDraft(result?.outreach_creative || '');
  }, [result]);

  const value = {
    file,
    setFile: selectFile,
    jobDescription,
    setJobDescription,
    result,
    setResult,
    loading,
    error,
    setError,
    samples,
    samplesLoading,
    activeSampleId,
    runAnalysis,
    loadSample,
    loadFromHistory,
    resumeDraft,
    setResumeDraft,
    resetResumeDraft,
    coverLetterDraft,
    setCoverLetterDraft,
    resetCoverLetterDraft,
    outreachProDraft,
    setOutreachProDraft,
    outreachCreativeDraft,
    setOutreachCreativeDraft,
    resetOutreachDrafts,
  };

  return <AnalysisContext.Provider value={value}>{children}</AnalysisContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAnalysis() {
  const ctx = useContext(AnalysisContext);
  if (!ctx) {
    throw new Error('useAnalysis must be used within an AnalysisProvider');
  }
  return ctx;
}
