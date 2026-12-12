from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Literal

class Skill(BaseModel):
    skill: str
    status: Literal["proven", "listed", "missing", "unrecognized"]
    priority: Literal["must", "nice"]
    where_found: List[str] = []

class FormatCheck(BaseModel):
    id: str
    label: str
    passed: bool
    detail: str
    severity: Literal["high", "medium", "low"]

class GapPlan(BaseModel):
    skill: str
    why_this_jd_needs_it: str
    action: str
    project_idea: str
    time_estimate_weeks: int
    proof_to_show_recruiters: str

class Weakness(BaseModel):
    title: str
    severity: Literal["critical", "major", "minor"]
    evidence_quote: str
    why_it_hurts: str
    fix: str
    rewrite_example: str

class Strength(BaseModel):
    title: str
    evidence_quote: str
    why_it_matters_for_this_jd: str

class LevelFit(BaseModel):
    value: Literal["under", "match", "over"]
    text: str

class ScoreComponent(BaseModel):
    id: str
    label: str
    points: float
    max: float
    why: str

class CapApplied(BaseModel):
    reason: str
    cap: int

class AnalysisResponse(BaseModel):
    analysis_id: str
    engine_version: str
    parse_quality: Literal["good", "poor"]
    confidence: Literal["high", "low"]
    jd_warning: Optional[str] = None
    score: int
    score_before_caps: int
    band: str
    level_fit: LevelFit
    potential_score: int
    quick_wins: List[str]
    breakdown: List[ScoreComponent]
    caps_applied: List[CapApplied]
    format_checks: List[FormatCheck]
    skills: Dict[str, List[Skill]] # {"must": [...], "nice": [...]}
    gaps: List[Skill] # Subset of skills where status is 'missing'
    summary: str
    strengths: List[Strength]
    weaknesses: List[Weakness]
    red_flags: List[str]
    gap_plans: List[GapPlan]
    tailored_resume: str
    cover_letter: str
    outreach_professional: str
    outreach_creative: str

class ParsedExperience(BaseModel):
    company: str
    title: str
    months: int
    description: str

class ParsedProject(BaseModel):
    title: str
    description: str

class ParsedResume(BaseModel):
    raw_text: str
    experience: List[ParsedExperience] = []
    projects: List[ParsedProject] = []
    skills_section: List[str] = []
    total_months_experience: int = 0
    email: Optional[str] = None
    phone: Optional[str] = None

class ParsedJD(BaseModel):
    raw_text: str
    must_have: List[str] = []
    nice_to_have: List[str] = []
    is_thin: bool = False
    required_months: int = 0
