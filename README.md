# Skillify

Deterministic resume-to-JD scoring, PDF ATS layout inspection, and LLM-assisted gap analysis built with FastAPI and React.

## Architecture

Skillify separates deterministic evaluation from LLM text generation:

1. **PDF Format Inspection (`backend/app/engine/pdf_inspect.py`)**: Uses `pdfplumber` to check text extractability, page count vs. experience level, multi-column layouts, tables, images, and hidden/white text.
2. **Structured Extraction (`backend/app/engine/extraction.py`)**: Calls Groq / OpenAI-compatible models to extract normalized experience intervals, project bullets, and required JD skills.
3. **Deterministic Scoring (`backend/app/engine/scoring.py`, `skills.py`, `parsing.py`)**:
   - **Must-have skills (35 pts)** & **Nice-to-have skills (15 pts)**: Evaluates `proven` (found in experience/projects) vs. `listed` (skills section only) vs. `missing` using `skill_taxonomy.json` aliases and symbol-safe boundary matching (`C++`, `C#`, `Go`, `R`, `C`).
   - **Experience match (30 pts)**: Merges overlapping date intervals before comparing against JD months.
   - **Format & contact hygiene (20 pts)** + experience-level score caps (`cap=60` when experience is under half the requirement).
4. **Prose & Guardrails (`backend/app/engine/explain.py`)**: Filters LLM-generated strengths/weaknesses against extracted resume text and generates concrete action plans for missing skills.
5. **Persistence (`backend/app/storage/`)**: SHA-256 content-addressed SQLite cache and history store (`skillify.db`).

## Project Layout

```text
skillify/
├── backend/
│   ├── app/
│   │   ├── api/analyze.py       # /api/analyze, /api/history, /api/samples, /api/role-profiles
│   │   ├── data/                # skill_taxonomy.json, role_profiles.json, sample PDFs
│   │   ├── engine/              # pdf_inspect, parsing, skills, scoring, extraction, explain
│   │   └── storage/             # SQLite cache and history database
│   ├── tests/                   # pytest unit & API tests
│   ├── eval_samples.py          # deterministic scoring evaluation runner
│   ├── main.py                  # FastAPI entrypoint
│   └── requirements.txt
└── frontend/                    # React + Vite + Tailwind UI
```

## Local Setup

### Backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # add GROQ_API_KEY
uvicorn main:app --reload --port 8000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Running Tests & Evaluation

```bash
cd backend
pytest -v
python eval_samples.py
```

## Limitations

- LLM extraction quality still affects downstream structured parsing when resumes use non-standard layouts.
- `/api/analyze` requires a configured `GROQ_API_KEY` for live extraction and prose generation; deterministic scoring, PDF inspection, caching, and sample endpoints work offline.
- Legacy v1 endpoints (`/api/premium`, `/api/tailor`, `/api/cover-letter`) remain in `main.py` alongside the v2 `/api/analyze` pipeline.

## License

MIT License — see [LICENSE](LICENSE).
