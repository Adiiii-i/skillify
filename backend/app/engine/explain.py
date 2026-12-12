import json
import logging
from typing import List, Dict, Any
from app.engine.schemas import ParsedResume, ParsedJD, Strength, Weakness, GapPlan

logger = logging.getLogger(__name__)

def quote_guard(quote: str, resume_text: str) -> bool:
    """
    Ensures that the quote provided actually exists in the resume verbatim 
    (ignoring case and extra whitespace).
    """
    if not quote:
        return False
        
    normalized_quote = " ".join(quote.lower().split())
    normalized_resume = " ".join(resume_text.lower().split())
    
    return normalized_quote in normalized_resume

def filter_strengths(strengths: List[dict], resume_text: str) -> List[Strength]:
    valid_strengths = []
    for s in strengths:
        if quote_guard(s.get("evidence_quote", ""), resume_text):
            valid_strengths.append(Strength(**s))
        else:
            logger.warning(f"Dropped fabricated strength quote: {s.get('evidence_quote')}")
    return valid_strengths

MISSING_EVIDENCE_MARKERS = (
    "not mentioned",
    "not found",
    "not listed",
    "no mention",
    "not present",
    "missing",
    "absent",
    "lacks",
    "omitted",
)

def filter_weaknesses(weaknesses: List[dict], resume_text: str) -> List[Weakness]:
    valid_weaknesses = []
    for w in weaknesses:
        quote = w.get("evidence_quote", "")
        lower_quote = quote.lower()
        is_missing_note = bool(quote) and any(marker in lower_quote for marker in MISSING_EVIDENCE_MARKERS)
        if quote_guard(quote, resume_text) or is_missing_note:
            valid_weaknesses.append(Weakness(**w))
        else:
            logger.warning(f"Dropped fabricated weakness quote: {quote}")
    return valid_weaknesses

def validate_gap_plans(plans: List[dict], actual_gaps: List[str]) -> List[GapPlan]:
    """
    Returns all gap plans returned by LLM, avoiding strict string matching drops.
    """
    valid_plans = []
    
    for plan in plans:
        try:
            valid_plans.append(GapPlan(**plan))
        except Exception as e:
            logger.warning(f"Dropped malformed gap plan: {e}")
            
    return valid_plans
