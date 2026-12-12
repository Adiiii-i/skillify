import json
import os
import hashlib
from typing import Optional

class AnalysisCache:
    def __init__(self, cache_dir: str = None):
        if cache_dir is None:
            # Resolve relative to this file: backend/app/storage/cache.py -> backend/app/data/cache
            base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
            self.cache_dir = os.path.join(base_dir, "data", "cache")
        else:
            self.cache_dir = cache_dir
        os.makedirs(self.cache_dir, exist_ok=True)
        
    def _get_hash(self, resume_text: str, jd_text: str, engine_version: str) -> str:
        combined = f"{engine_version}|{resume_text}|{jd_text}".encode('utf-8')
        return hashlib.sha256(combined).hexdigest()
        
    def get(self, resume_text: str, jd_text: str, engine_version: str) -> Optional[dict]:
        cache_key = self._get_hash(resume_text, jd_text, engine_version)
        filepath = os.path.join(self.cache_dir, f"{cache_key}.json")
        if os.path.exists(filepath):
            with open(filepath, "r") as f:
                return json.load(f)
        return None
        
    def set(self, resume_text: str, jd_text: str, engine_version: str, data: dict) -> str:
        cache_key = self._get_hash(resume_text, jd_text, engine_version)
        filepath = os.path.join(self.cache_dir, f"{cache_key}.json")
        data["analysis_id"] = cache_key
        with open(filepath, "w") as f:
            json.dump(data, f)
        return cache_key
        
    def get_by_id(self, analysis_id: str) -> Optional[dict]:
        filepath = os.path.join(self.cache_dir, f"{analysis_id}.json")
        if os.path.exists(filepath):
            with open(filepath, "r") as f:
                return json.load(f)
        return None
