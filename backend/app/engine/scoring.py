from typing import List, Dict, Any, Tuple
from app.engine.schemas import ParsedResume, ParsedJD, ScoreComponent, CapApplied, LevelFit
from app.engine.skills import SkillTaxonomy

def determine_level_fit(resume_months: int, jd_months: int) -> LevelFit:
    if jd_months == 0:
        return LevelFit(value="match", text="No explicit experience requirement found in JD.")
        
    if resume_months < jd_months * 0.75:
        return LevelFit(value="under", text=f"Role expects ~{jd_months} months relevant experience; you show ~{resume_months}.")
    elif resume_months > jd_months * 1.5:
        return LevelFit(value="over", text=f"Role expects ~{jd_months} months relevant experience; you show ~{resume_months}. You may be overqualified.")
    else:
        return LevelFit(value="match", text=f"Your ~{resume_months} months of experience aligns well with the expected ~{jd_months} months.")

def calculate_score(parsed_resume: ParsedResume, parsed_jd: ParsedJD, taxonomy: SkillTaxonomy) -> Tuple[int, List[ScoreComponent], List[CapApplied], int, List[str]]:
    """
    Computes deterministic score based on skills, experience, and format.
    Returns: (score, breakdown, caps_applied, potential_score, quick_wins)
    """
    resume_text = parsed_resume.raw_text
    projects_text = " ".join([p.description for p in parsed_resume.projects])
    exp_text = " ".join([e.description for e in parsed_resume.experience])
    skills_text = " ".join(parsed_resume.skills_section)
    evidence_text = projects_text + " " + exp_text
    
    components = []
    total_score = 0.0
    
    # 1. Must-have skills (35 points)
    must_have = parsed_jd.must_have
    must_score = 0.0
    if must_have:
        points_per_skill = 35.0 / len(must_have)
        evidenced = 0
        listed = 0
        for skill in must_have:
            canonical = taxonomy.get_canonical(skill)
            status = taxonomy.check_evidence(canonical, resume_text, evidence_text, skills_text)
            if status == "proven":
                must_score += points_per_skill
                evidenced += 1
            elif status == "listed":
                must_score += points_per_skill * 0.5
                listed += 1
        
        components.append(ScoreComponent(
            id="must_have_skills",
            label="Must-have skills",
            points=round(must_score, 1),
            max=35.0,
            why=f"{evidenced} proven, {listed} listed out of {len(must_have)} must-have skills."
        ))
    else:
        must_score = 35.0
        components.append(ScoreComponent(
            id="must_have_skills",
            label="Must-have skills",
            points=35.0,
            max=35.0,
            why="No must-have skills explicitly required."
        ))
        
    total_score += must_score
    
    # 2. Nice-to-have skills (15 points)
    nice_have = parsed_jd.nice_to_have
    nice_score = 0.0
    if nice_have:
        points_per_skill = 15.0 / len(nice_have)
        evidenced = 0
        for skill in nice_have:
            canonical = taxonomy.get_canonical(skill)
            status = taxonomy.check_evidence(canonical, resume_text, evidence_text, skills_text)
            if status == "proven":
                nice_score += points_per_skill
                evidenced += 1
            elif status == "listed":
                nice_score += points_per_skill * 0.5
                
        components.append(ScoreComponent(
            id="nice_have_skills",
            label="Nice-to-have skills",
            points=round(nice_score, 1),
            max=15.0,
            why=f"{evidenced} proven out of {len(nice_have)} nice-to-have skills."
        ))
    else:
        nice_score = 15.0
        components.append(ScoreComponent(
            id="nice_have_skills",
            label="Nice-to-have skills",
            points=15.0,
            max=15.0,
            why="No nice-to-have skills explicitly required."
        ))
        
    total_score += nice_score
    
    # 3. Experience Match (30 points)
    exp_score = 0.0
    resume_months = parsed_resume.total_months_experience
    jd_months = parsed_jd.required_months
    
    if jd_months == 0:
        exp_score = 30.0
        why_exp = "No explicit experience requirement."
    else:
        ratio = resume_months / jd_months
        if ratio >= 1.0:
            exp_score = 30.0
            why_exp = f"Experience meets or exceeds the requested {jd_months} months."
        elif ratio >= 0.5:
            exp_score = 30.0 * ratio
            why_exp = f"Experience is partially met ({resume_months} of {jd_months} months)."
        else:
            exp_score = 10.0 # Base points for having some
            why_exp = f"Experience is significantly below requirement ({resume_months} of {jd_months} months)."
            
    components.append(ScoreComponent(
        id="experience",
        label="Experience",
        points=round(exp_score, 1),
        max=30.0,
        why=why_exp
    ))
    total_score += exp_score
    
    # 4. Format & Hygiene (20 points)
    format_score = 20.0
    hygiene_issues = []
    if not parsed_resume.email:
        format_score -= 5.0
        hygiene_issues.append("Missing email")
    if not parsed_resume.phone:
        format_score -= 5.0
        hygiene_issues.append("Missing phone")
        
    components.append(ScoreComponent(
        id="format_hygiene",
        label="Format & Hygiene",
        points=max(0.0, round(format_score, 1)),
        max=20.0,
        why=f"Issues found: {', '.join(hygiene_issues)}" if hygiene_issues else "All format and contact checks passed."
    ))
    total_score += max(0.0, format_score)
    
    # Caps applied
    caps = []
    final_score = int(round(total_score))
    
    if jd_months > 0 and resume_months < (jd_months * 0.5):
        caps.append(CapApplied(reason="Relevant experience far below role level", cap=60))
        
    score_before_caps = final_score
    for cap in caps:
        if final_score > cap.cap:
            final_score = cap.cap
            
    # Quick wins & Potential Score
    potential_score = score_before_caps
    quick_wins = []
    
    if must_score < 35.0:
        win_points = 35.0 - must_score
        potential_score += win_points
        quick_wins.append("Add missing must-have skills to your projects to prove them.")
        
    if not parsed_resume.phone:
        potential_score += 5.0
        quick_wins.append("Add a phone number to your contact details.")
        
    potential_score = min(100, int(round(potential_score)))
    
    return final_score, components, caps, potential_score, quick_wins
