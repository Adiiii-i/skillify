from app.storage.cache import AnalysisCache


def test_db_cache_history_and_delete(tmp_path):
    db_file = tmp_path / "test_skillify.db"
    cache = AnalysisCache(db_path=str(db_file))

    sample_payload = {
        "analysis_id": "",
        "engine_version": "v2.0.0",
        "parse_quality": "good",
        "confidence": "high",
        "score": 84,
        "score_before_caps": 84,
        "band": "Excellent",
        "level_fit": {"value": "match", "text": "Good fit"},
        "potential_score": 90,
        "quick_wins": [],
        "breakdown": [],
        "caps_applied": [],
        "format_checks": [],
        "skills": {"must": [], "nice": []},
        "gaps": [],
        "summary": "Strong backend fit.",
        "strengths": [],
        "weaknesses": [],
        "red_flags": [],
        "gap_plans": [],
        "tailored_resume": "Resume",
        "cover_letter": "Cover letter",
        "outreach_professional": "Pro",
        "outreach_creative": "Creative",
    }

    analysis_id = cache.set(
        "Python FastAPI developer",
        "Looking for Python FastAPI",
        "v2.0.0",
        sample_payload,
        resume_filename="john_doe.pdf",
    )

    loaded = cache.get("Python FastAPI developer", "Looking for Python FastAPI", "v2.0.0")
    assert loaded is not None
    assert loaded["analysis_id"] == analysis_id
    assert loaded["score"] == 84

    history = cache.db.list_history(limit=10)
    assert len(history) == 1
    assert history[0]["resume_filename"] == "john_doe.pdf"
    assert history[0]["score"] == 84

    assert cache.db.delete_analysis(analysis_id) is True
    assert cache.get_by_id(analysis_id) is None
    assert cache.db.list_history(limit=10) == []
