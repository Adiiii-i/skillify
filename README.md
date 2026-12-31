# Skillify

Resume-to-JD scorer and PDF layout inspector built with FastAPI (`backend/`) and React (`frontend/`).

The v2 pipeline (`POST /api/analyze`) separates deterministic scoring from LLM text extraction:
- `backend/app/engine/pdf_inspect.py` checks extractable text, page count vs. experience, multi-column coordinates, tables, and hidden/white text via `pdfplumber`.
- `backend/app/engine/scoring.py`, `skills.py`, and `parsing.py` merge overlapping date intervals, normalize skills against `skill_taxonomy.json` (including `C++`, `C#`, `.NET`, `Go`, `R`, `C`), and compute a 100-point score with experience caps.
- `backend/app/storage/` caches results by SHA-256 of `(engine_version, resume_text, jd_text)` in SQLite.

Legacy v1 endpoints (`/api/premium`, `/api/tailor`, `/api/cover-letter`) remain in `backend/main.py`; the React frontend uses `/api/analyze`, `/api/history`, `/api/samples`, and `/api/role-profiles`. Live `/api/analyze` requests require `GROQ_API_KEY`; deterministic scoring, PDF inspection, caching, and sample routes run offline.

### Running & Testing

```bash
# Backend
cd backend
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # add GROQ_API_KEY for live extraction
uvicorn main:app --reload --port 8000

# Offline tests & sample evaluation
pytest -v
python eval_samples.py

# Frontend
cd ../frontend && npm install && npm run dev
```
