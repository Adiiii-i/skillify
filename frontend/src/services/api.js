// Skillify - Backend Communication Service (Engine v2.0)

export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const fetchAPI = async (endpoint, formData) => {
  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const errBody = await response.text();
      throw new Error(`Server responded with status ${response.status}. ${errBody}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`[API ERROR] ${endpoint} failed:`, error);
    throw error;
  }
};

/**
 * Single canonical analysis call.
 * @param {File} resumeFile
 * @param {string} jobDescriptionText
 * @returns {Promise<Object>} AnalysisResponse schema from backend
 */
export const analyzeResume = async (resumeFile, jobDescriptionText) => {
  const formData = new FormData();
  formData.append('resume', resumeFile);
  formData.append('job_description', jobDescriptionText || 'General professional profile analysis.');
  return fetchAPI('/api/analyze', formData);
};

export const getHistory = async (limit = 20) => {
  const response = await fetch(`${API_URL}/api/history?limit=${limit}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch history (${response.status})`);
  }
  return response.json();
};

export const getHistoryItem = async (analysisId) => {
  const response = await fetch(`${API_URL}/api/history/${encodeURIComponent(analysisId)}`);
  if (!response.ok) {
    throw new Error(`Failed to load analysis (${response.status})`);
  }
  return response.json();
};

export const deleteHistoryItem = async (analysisId) => {
  const response = await fetch(`${API_URL}/api/history/${encodeURIComponent(analysisId)}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error(`Failed to delete analysis (${response.status})`);
  }
  return response.json();
};

export const getSamples = async () => {
  const response = await fetch(`${API_URL}/api/samples`);
  if (!response.ok) {
    throw new Error(`Failed to fetch sample resumes (${response.status})`);
  }
  return response.json();
};

export const fetchSamplePdfFile = async (sampleId, filename) => {
  const response = await fetch(`${API_URL}/api/samples/${encodeURIComponent(sampleId)}/pdf`);
  if (!response.ok) {
    throw new Error(`Failed to download sample PDF (${response.status})`);
  }
  const blob = await response.blob();
  return new File([blob], filename || `${sampleId}.pdf`, { type: 'application/pdf' });
};

export const getRoleProfiles = async () => {
  const response = await fetch(`${API_URL}/api/role-profiles`);
  if (!response.ok) {
    throw new Error(`Failed to load role benchmarks (${response.status})`);
  }
  return response.json();
};
