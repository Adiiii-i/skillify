import json
from app.engine.scoring import calculate_score, determine_level_fit
from app.engine.schemas import ParsedResume, ParsedJD, ParsedExperience, ParsedProject
from app.engine.skills import SkillTaxonomy

def evaluate_samples():
    tax = SkillTaxonomy()
    jd = ParsedJD(
        raw_text="Looking for Backend Engineer.",
        must_have=["python", "fastapi", "docker", "sql", "git"],
        nice_to_have=["kubernetes", "aws", "ci/cd"],
        required_months=24
    )

    samples = [
        {
            "name": "Sample 1: Perfect Match",
            "resume": ParsedResume(
                raw_text="Backend Engineer",
                experience=[ParsedExperience(company="A", title="BE", months=24, description="Used Python, FastAPI, Docker, SQL, Git, Kubernetes, AWS, CI/CD.")],
                projects=[],
                skills_section=["Python", "FastAPI", "Docker", "SQL", "Git", "Kubernetes", "AWS", "CI/CD"],
                total_months_experience=24,
                email="a@a.com", phone="123"
            )
        },
        {
            "name": "Sample 2: Fresher with Projects",
            "resume": ParsedResume(
                raw_text="Recent Grad",
                experience=[],
                projects=[ParsedProject(title="API", description="Python and FastAPI API.")],
                skills_section=["Python", "FastAPI", "Docker", "Git"],
                total_months_experience=0,
                email="a@a.com", phone="123"
            )
        },
        {
            "name": "Sample 3: Mid-level lacking specific skills",
            "resume": ParsedResume(
                raw_text="NodeJS Developer",
                experience=[ParsedExperience(company="B", title="Dev", months=36, description="Built apps with Node.js and MongoDB.")],
                projects=[],
                skills_section=["Javascript", "Node.js", "MongoDB"],
                total_months_experience=36,
                email="a@a.com", phone="123"
            )
        },
        {
            "name": "Sample 4: Good match, poor format (no contact)",
            "resume": ParsedResume(
                raw_text="Backend Engineer",
                experience=[ParsedExperience(company="A", title="BE", months=24, description="Used Python, FastAPI, Docker, SQL, Git.")],
                projects=[],
                skills_section=["Python", "FastAPI", "Docker", "SQL", "Git"],
                total_months_experience=24,
                email=None, phone=None
            )
        },
        {
            "name": "Sample 5: Under-experienced (Cap triggered)",
            "resume": ParsedResume(
                raw_text="Junior Engineer",
                experience=[ParsedExperience(company="A", title="BE", months=3, description="Used Python, FastAPI, Docker, SQL, Git.")],
                projects=[],
                skills_section=["Python", "FastAPI", "Docker", "SQL", "Git"],
                total_months_experience=3,
                email="a@a.com", phone="123"
            )
        }
    ]

    for i, s in enumerate(samples):
        res = s["resume"]
        score, components, caps, potential_score, quick_wins = calculate_score(res, jd, tax)
        level_fit = determine_level_fit(res.total_months_experience, jd.required_months)
        print(f"\n--- {s['name']} ---")
        print(f"Level Fit: {level_fit.value} ({level_fit.text})")
        print(f"Score: {score} (Potential: {potential_score})")
        print("Breakdown:")
        for c in components:
            print(f"  - {c.label}: {c.points}/{c.max} ({c.why})")
        if caps:
            print(f"Caps Applied:")
            for cap in caps:
                print(f"  - {cap.reason} (Cap: {cap.cap})")

if __name__ == "__main__":
    evaluate_samples()
