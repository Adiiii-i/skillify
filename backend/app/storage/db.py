"""
db.py — SQLite persistence layer for Skillify analyses and history.
"""

import json
import os
import sqlite3
from contextlib import contextmanager
from datetime import datetime, timezone
from typing import List, Optional


def _default_db_path() -> str:
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    data_dir = os.path.join(base_dir, "data")
    os.makedirs(data_dir, exist_ok=True)
    return os.path.join(data_dir, "skillify.db")


class AnalysisDatabase:
    def __init__(self, db_path: Optional[str] = None):
        self.db_path = db_path or os.getenv("DATABASE_PATH") or _default_db_path()
        parent = os.path.dirname(self.db_path)
        if parent:
            os.makedirs(parent, exist_ok=True)
        self.init_db()

    @contextmanager
    def _connect(self):
        conn = sqlite3.connect(self.db_path)
        conn.row_factory = sqlite3.Row
        try:
            yield conn
            conn.commit()
        finally:
            conn.close()

    def init_db(self) -> None:
        with self._connect() as conn:
            conn.execute(
                """
                CREATE TABLE IF NOT EXISTS analyses (
                    analysis_id TEXT PRIMARY KEY,
                    engine_version TEXT NOT NULL,
                    resume_filename TEXT NOT NULL,
                    job_description TEXT NOT NULL,
                    score INTEGER NOT NULL,
                    band TEXT NOT NULL,
                    confidence TEXT NOT NULL,
                    result_json TEXT NOT NULL,
                    created_at TEXT NOT NULL
                )
                """
            )
            conn.execute(
                "CREATE INDEX IF NOT EXISTS idx_analyses_created_at ON analyses (created_at DESC)"
            )

    def get_analysis(self, analysis_id: str) -> Optional[dict]:
        with self._connect() as conn:
            row = conn.execute(
                "SELECT result_json FROM analyses WHERE analysis_id = ?",
                (analysis_id,),
            ).fetchone()
            if row is None:
                return None
            return json.loads(row["result_json"])

    def save_analysis(
        self,
        analysis_id: str,
        engine_version: str,
        resume_filename: str,
        job_description: str,
        data: dict,
    ) -> str:
        payload = dict(data)
        payload["analysis_id"] = analysis_id
        now_iso = datetime.now(timezone.utc).isoformat()

        with self._connect() as conn:
            conn.execute(
                """
                INSERT INTO analyses (
                    analysis_id, engine_version, resume_filename,
                    job_description, score, band, confidence,
                    result_json, created_at
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                ON CONFLICT(analysis_id) DO UPDATE SET
                    engine_version = excluded.engine_version,
                    resume_filename = excluded.resume_filename,
                    job_description = excluded.job_description,
                    score = excluded.score,
                    band = excluded.band,
                    confidence = excluded.confidence,
                    result_json = excluded.result_json,
                    created_at = excluded.created_at
                """,
                (
                    analysis_id,
                    engine_version,
                    resume_filename or "resume.pdf",
                    job_description,
                    int(payload.get("score", 0)),
                    str(payload.get("band", "Needs Work")),
                    str(payload.get("confidence", "low")),
                    json.dumps(payload),
                    now_iso,
                ),
            )
        return analysis_id

    def list_history(self, limit: int = 20) -> List[dict]:
        with self._connect() as conn:
            rows = conn.execute(
                """
                SELECT analysis_id, resume_filename, job_description,
                       score, band, confidence, created_at
                FROM analyses
                ORDER BY created_at DESC
                LIMIT ?
                """,
                (limit,),
            ).fetchall()

        items = []
        for row in rows:
            jd_text = (row["job_description"] or "").strip()
            jd_preview = (jd_text[:100] + "...") if len(jd_text) > 100 else jd_text
            items.append(
                {
                    "analysis_id": row["analysis_id"],
                    "resume_filename": row["resume_filename"],
                    "jd_preview": jd_preview,
                    "score": row["score"],
                    "band": row["band"],
                    "confidence": row["confidence"],
                    "created_at": row["created_at"],
                }
            )
        return items

    def delete_analysis(self, analysis_id: str) -> bool:
        with self._connect() as conn:
            cursor = conn.execute(
                "DELETE FROM analyses WHERE analysis_id = ?",
                (analysis_id,),
            )
            return cursor.rowcount > 0
