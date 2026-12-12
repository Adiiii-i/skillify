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
            throw new Error(`Server responded with status: ${response.status}. Details: ${errBody}`);
        }

        return await response.json();
    } catch (error) {
        console.error(`[API ERROR] ${endpoint} failed:`, error);
        throw error;
    }
};

/**
 * Single canonical analysis call (Phase 4: One analysis, many views).
 * @param {File} resumeFile 
 * @param {string} jobDescriptionText 
 * @returns {Promise<Object>} AnalysisResponse schema from backend
 */
export const analyzeResume = async (resumeFile, jobDescriptionText) => {
    const formData = new FormData();
    formData.append('resume', resumeFile);
    formData.append('job_description', jobDescriptionText || "General professional profile analysis.");
    return fetchAPI('/api/analyze', formData);
};
