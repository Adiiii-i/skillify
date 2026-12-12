# Current Architecture Map

## Overview
Skillify currently uses a FastAPI backend and a React/Vite frontend. It uses PyPDF2 for parsing, Groq for LLM calls, and stores prompts as hardcoded strings in both the frontend (`api.js`) and backend (`ai_helper.py`).

## Features & Endpoints

| Feature Tab | Frontend Function | Backend Endpoint | Prompt Location | State Flow |
|-------------|-------------------|------------------|-----------------|------------|
| **ATS Scoring** | `analyzeAtsScore` | `POST /api/analyze` | Frontend `systemPrompt` + Backend `ai_helper.py` | State stored in React component. |
| **Resume Builder** | `buildTailoredResume` | `POST /api/tailor` | Frontend `systemPrompt` + Backend `ai_helper.py` | State stored in React component. HTML to PDF via `html2pdf.js`. |
| **Skill Gap** | `generateSkillGap` | `POST /api/analyze` | Frontend `systemPrompt` + Backend `ai_helper.py` | Same endpoint as ATS, but with appended prompt string. |
| **Cover Letter** | `generateCoverLetter` | `POST /api/cover-letter` | Frontend `systemPrompt` + Backend `ai_helper.py` | Independent API call for cover letter generation. |
| **Outreach** | `generateOutreach` | `POST /api/analyze` | Frontend `systemPrompt` + Backend `ai_helper.py` | Reuses `/api/analyze` but with a different prepended string. |

## PDF Processing
- Currently handled in `backend/utils/parser.py` using `PyPDF2`.
- Text is extracted page-by-page and joined.
- Fails with 400 if no text is found, but lacks true ATS format inspection (e.g. columns, hidden text, fonts, tables).

## Identified Conflicts with the Target Engine
1. **Multiple API Calls vs. One Analysis**: The frontend makes separate API calls to `/api/analyze`, `/api/tailor`, and `/api/cover-letter` for each tab, violating the "One analysis, many views" principle.
2. **Prompts Mixed in Code**: Prompts are passed from the frontend to the backend and concatenated in `ai_helper.py`. We need to move these entirely to `backend/app/engine/prompts/` and decouple them from the UI.
3. **No Code-Based Computation**: The LLM computes the ATS score and gaps. The new engine requires these to be calculated in code using a defined taxonomy and weighting system.
4. **No Resume Validation Guard**: The frontend blindly accepts whatever the LLM generates for the resume/cover letter without verifying against ungrounded numbers or fabricated facts.
5. **No Database/Cache**: Results are not cached by `analysis_id`, and there is no storage layer.

## Files to Touch
- **Frontend**: `src/services/api.js`, `src/App.jsx` (to implement caching by analysis ID and remove duplicate calls), and tab components.
- **Backend**: Entirely restructure into `backend/app/api`, `backend/app/engine`, `backend/app/render`, etc., effectively replacing `main.py`, `analyzer.py`, `ai_helper.py`, and `parser.py`.
