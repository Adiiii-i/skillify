from fastapi import APIRouter, File, UploadFile, Form, HTTPException
from fastapi.responses import FileResponse
from typing import Dict, Any
import asyncio
import time

from app.engine.pdf_inspect import inspect_pdf
from app.engine.extraction import extract_resume_data, generate_prose
from app.engine.schemas import ParsedResume, ParsedJD, ParsedExperience, ParsedProject, AnalysisResponse, Skill
from app.engine.parsing import get_total_experience_months, calculate_months
from app.engine.scoring import calculate_score, determine_level_fit
from app.engine.skills import SkillTaxonomy
from app.engine.explain import filter_strengths, filter_weaknesses, validate_gap_plans
from app.storage.cache import AnalysisCache
from app.data.samples_catalog import list_samples, get_sample_pdf_path, load_role_profiles

router = APIRouter()
taxonomy = SkillTaxonomy()
cache = AnalysisCache()
ENGINE_VERSION = "v2.0.0"

MAX_PDF_BYTES = 10 * 1024 * 1024  # 10 MB

@router.post("/analyze", response_model=AnalysisResponse)
async def analyze_endpoint(
    resume: UploadFile = File(...),
    job_description: str = Form(...)
):
    filename = (resume.filename or "").strip()
    if not filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are accepted.")
    if not job_description.strip():
        raise HTTPException(status_code=400, detail="Job description cannot be empty.")

    pdf_bytes = await resume.read()
    if not pdf_bytes:
        raise HTTPException(status_code=400, detail="Uploaded PDF file is empty.")
    if len(pdf_bytes) > MAX_PDF_BYTES:
        raise HTTPException(status_code=413, detail="PDF file exceeds 10 MB limit.")
    
    # 1. Parse and format check (PDF Inspection)
    # Start with a guess for experience to run checks, then re-run if needed,
    # or just use a default like 24 months for the initial check.
    raw_text, format_checks = inspect_pdf(pdf_bytes, experience_months=24) 
    
    # Check cache
    cached = cache.get(raw_text, job_description, ENGINE_VERSION)
    if cached:
        return AnalysisResponse(**cached)
        
    # 2. Extract structured data AND generate prose concurrently
    data, prose_data = await asyncio.gather(
        extract_resume_data(raw_text, job_description),
        generate_prose(raw_text, job_description)
    )
    
    # 3. Assemble Models
    # Transform raw experience dicts from LLM into ParsedExperience objects
    raw_experiences = data.get("resume_experience", [])
    resume_months = get_total_experience_months(raw_experiences)
    
    parsed_experiences = []
    for exp in raw_experiences:
        months = calculate_months(exp.get("start", ""), exp.get("end", ""))
        parsed_experiences.append(ParsedExperience(
            company=exp.get("company", "Unknown"),
            title=exp.get("title", "Unknown"),
            months=months,
            description=exp.get("description", "")
        ))
    
    raw_projects = data.get("resume_projects", [])
    parsed_projects = []
    for proj in raw_projects:
        parsed_projects.append(ParsedProject(
            title=proj.get("title", "Untitled"),
            description=proj.get("description", "")
        ))
    
    parsed_res = ParsedResume(
        raw_text=raw_text,
        experience=parsed_experiences,
        projects=parsed_projects,
        skills_section=data.get("resume_skills_section", []),
        total_months_experience=resume_months,
        email=data.get("resume_email"),
        phone=data.get("resume_phone")
    )
    
    parsed_jd = ParsedJD(
        raw_text=job_description,
        must_have=data.get("jd_must_have", []),
        nice_to_have=data.get("jd_nice_to_have", []),
        required_months=data.get("jd_required_months", 0)
    )
    
    # Re-run format check with correct months
    _, format_checks = inspect_pdf(pdf_bytes, experience_months=resume_months)
    
    # 4. Scoring (Deterministic)
    score, breakdown, caps, potential_score, quick_wins = calculate_score(parsed_res, parsed_jd, taxonomy)
    level_fit = determine_level_fit(resume_months, parsed_jd.required_months)
    
    # Check confidence
    parse_quality = "good" if len(raw_text.strip()) > 200 else "poor"
    confidence = "high" if parse_quality == "good" and len(parsed_res.experience) > 0 else "low"
    
    # 5. Taxonomy mapping and Gaps
    evidence_text = " ".join([e.get("description", "") for e in data.get("resume_experience", [])]) + " " + " ".join([p.get("description", "") for p in data.get("resume_projects", [])])
    skills_text = " ".join(parsed_res.skills_section)
    
    skills_map = {"must": [], "nice": []}
    gaps_list = []
    
    for skill in parsed_jd.must_have:
        canonical = taxonomy.get_canonical(skill)
        status = taxonomy.check_evidence(canonical, raw_text, evidence_text, skills_text)
        s_obj = Skill(skill=skill, status=status, priority="must")
        skills_map["must"].append(s_obj)
        if status == "missing":
            gaps_list.append(s_obj)
            
    for skill in parsed_jd.nice_to_have:
        canonical = taxonomy.get_canonical(skill)
        status = taxonomy.check_evidence(canonical, raw_text, evidence_text, skills_text)
        s_obj = Skill(skill=skill, status=status, priority="nice")
        skills_map["nice"].append(s_obj)
        if status == "missing":
            gaps_list.append(s_obj)
            
    # 6. Guards on LLM prose
    valid_strengths = filter_strengths(data.get("strengths", []), raw_text)
    valid_weaknesses = filter_weaknesses(data.get("weaknesses", []), raw_text)
    gap_skill_names = [g.skill for g in gaps_list]
    valid_gap_plans = validate_gap_plans(data.get("gap_plans", []), gap_skill_names)
    
    # Programmatically ensure every actual gap has a detailed action plan
    existing_plan_skills = {p.skill.lower() for p in valid_gap_plans}
    from app.engine.schemas import GapPlan
    for gap in gaps_list:
        if gap.skill.lower() not in existing_plan_skills:
            valid_gap_plans.append(GapPlan(
                skill=gap.skill,
                why_this_jd_needs_it=f"This role specifically requires {gap.skill} as a core competency based on the JD.",
                action=f"Complete a targeted course or read the official documentation for {gap.skill}.",
                project_idea=f"Build and deploy a small project utilizing {gap.skill} to demonstrate practical understanding.",
                time_estimate_weeks=2,
                proof_to_show_recruiters=f"Commit the project to GitHub, mention it in your resume experience, and add '{gap.skill}' to your Skills section."
            ))
    
    # 7. Assemble final response
    response_dict = {
        "analysis_id": "", # Set by cache
        "engine_version": ENGINE_VERSION,
        "parse_quality": parse_quality,
        "confidence": confidence,
        "score": score,
        "score_before_caps": score if not caps else max([score] + [c.cap for c in caps]) + 10, # rough estimation
        "band": "Excellent" if score >= 80 else "Good" if score >= 60 else "Needs Work",
        "level_fit": level_fit.model_dump(),
        "potential_score": potential_score,
        "quick_wins": quick_wins,
        "breakdown": [b.model_dump() for b in breakdown],
        "caps_applied": [c.model_dump() for c in caps],
        "format_checks": [f.model_dump() for f in format_checks],
        "skills": {
            "must": [s.model_dump() for s in skills_map["must"]],
            "nice": [s.model_dump() for s in skills_map["nice"]]
        },
        "gaps": [g.model_dump() for g in gaps_list],
        "summary": data.get("summary", "Resume evaluated deterministically."),
        "strengths": [s.model_dump() for s in valid_strengths],
        "weaknesses": [w.model_dump() for w in valid_weaknesses],
        "red_flags": data.get("red_flags", []),
        "gap_plans": [p.model_dump() for p in valid_gap_plans],
        "tailored_resume": prose_data.get("tailored_resume", "Could not generate tailored resume."),
        "cover_letter": prose_data.get("cover_letter", "Could not generate cover letter."),
        "outreach_professional": prose_data.get("outreach_professional", "Could not generate professional message."),
        "outreach_creative": prose_data.get("outreach_creative", "Could not generate creative message.")
    }
    
    # Cache and set ID in database
    analysis_id = cache.set(
        raw_text,
        job_description,
        ENGINE_VERSION,
        response_dict,
        resume_filename=resume.filename or "resume.pdf",
    )
    response_dict["analysis_id"] = analysis_id

    return AnalysisResponse(**response_dict)


@router.get("/history")
async def get_history(limit: int = 20):
    """Return recent saved analyses from the database."""
    safe_limit = max(1, min(limit, 100))
    return {"items": cache.db.list_history(limit=safe_limit)}


@router.get("/history/{analysis_id}", response_model=AnalysisResponse)
async def get_history_item(analysis_id: str):
    """Fetch a single saved analysis by ID."""
    record = cache.get_by_id(analysis_id)
    if not record:
        raise HTTPException(status_code=404, detail="Analysis not found.")
    return AnalysisResponse(**record)


@router.delete("/history/{analysis_id}")
async def delete_history_item(analysis_id: str):
    """Delete a saved analysis by ID."""
    deleted = cache.db.delete_analysis(analysis_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Analysis not found.")
    return {"deleted": True, "analysis_id": analysis_id}


@router.get("/samples")
async def get_samples():
    """List curated sample resumes and matching job descriptions."""
    return {"samples": list_samples()}


@router.get("/samples/{sample_id}/pdf")
async def download_sample_pdf(sample_id: str):
    """Serve a curated sample resume PDF for one-click studio evaluation."""
    sample = get_sample_pdf_path(sample_id)
    if not sample:
        raise HTTPException(status_code=404, detail="Sample resume not found.")
    return FileResponse(
        sample["path"],
        media_type="application/pdf",
        filename=sample["filename"],
    )


@router.get("/role-profiles")
async def get_role_profiles():
    """Return canonical role skill expectations used by the scoring engine."""
    return {"profiles": load_role_profiles()}
