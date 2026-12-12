import pytest
from app.engine.scoring import calculate_score, determine_level_fit
from app.engine.schemas import ParsedResume, ParsedJD, ParsedExperience
from app.engine.skills import SkillTaxonomy

def test_determine_level_fit():
    # 2 months internship vs 24 months expected -> under
    fit = determine_level_fit(2, 24)
    assert fit.value == "under"
    
    # 30 months vs 24 months expected -> match
    fit = determine_level_fit(30, 24)
    assert fit.value == "match"
    
    # 60 months vs 24 months expected -> over
    fit = determine_level_fit(60, 24)
    assert fit.value == "over"
    
def test_calculate_score():
    tax = SkillTaxonomy()
    
    resume = ParsedResume(
        raw_text="Experienced in Python and Docker.",
        projects=[],
        experience=[
            ParsedExperience(company="Acme", title="Backend Engineer", months=12, description="Built APIs in Python and FastAPI. Used Docker for containerization.")
        ],
        skills_section=["Python", "FastAPI", "Docker", "SQL"],
        total_months_experience=12,
        email="test@test.com",
        phone="1234567890"
    )
    
    jd = ParsedJD(
        raw_text="Looking for Backend Engineer.",
        must_have=["python", "fastapi", "docker", "sql"],
        nice_to_have=["kubernetes"],
        required_months=12
    )
    
    score, breakdown, caps, potential_score, quick_wins = calculate_score(resume, jd, tax)
    
    # 4 must_have (python, fastapi, docker, sql). All proven except SQL (listed).
    # python: proven (in exp)
    # fastapi: proven (in exp)
    # docker: proven (in exp)
    # sql: listed (in skills)
    
    # nice_have (kubernetes): missing
    
    # must score: 3 * (35/4) + 1 * (35/4)*0.5 = 26.25 + 4.375 = 30.6
    # nice score: 0
    # experience: 12/12 -> 30.0
    # format: 20.0
    # total expected approx: 30.6 + 0 + 30 + 20 = 80.6 ~ 81
    
    assert score > 75
    assert len(caps) == 0
