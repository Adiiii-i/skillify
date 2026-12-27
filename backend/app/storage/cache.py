import hashlib
from typing import Optional
from app.storage.db import AnalysisDatabase


class AnalysisCache:
    """Database-backed cache and persistent storage for resume analyses."""

    def __init__(self, db_path: Optional[str] = None):
        self.db = AnalysisDatabase(db_path=db_path)

    def _get_hash(self, resume_text: str, jd_text: str, engine_version: str) -> str:
        combined = f"{engine_version}|{resume_text}|{jd_text}".encode("utf-8")
        return hashlib.sha256(combined).hexdigest()

    def get(self, resume_text: str, jd_text: str, engine_version: str) -> Optional[dict]:
        cache_key = self._get_hash(resume_text, jd_text, engine_version)
        return self.db.get_analysis(cache_key)

    def set(
        self,
        resume_text: str,
        jd_text: str,
        engine_version: str,
        data: dict,
        resume_filename: str = "resume.pdf",
    ) -> str:
        cache_key = self._get_hash(resume_text, jd_text, engine_version)
        return self.db.save_analysis(
            analysis_id=cache_key,
            engine_version=engine_version,
            resume_filename=resume_filename,
            job_description=jd_text,
            data=data,
        )

    def get_by_id(self, analysis_id: str) -> Optional[dict]:
        return self.db.get_analysis(analysis_id)
