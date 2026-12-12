import pytest
from app.engine.skills import SkillTaxonomy

def test_split_skills():
    tax = SkillTaxonomy()
    skills = tax.split_skills("Docker/Kubernetes, Python; CI/CD")
    assert skills == ["Docker", "Kubernetes", "Python", "CI/CD"]

def test_check_evidence():
    tax = SkillTaxonomy()
    
    # Listed in skills section
    assert tax.check_evidence("docker", "", "", "Docker") == "listed"
    
    # Proven in projects
    assert tax.check_evidence("python", "", "Built a backend using Python.", "") == "proven"
    
    # Missing
    assert tax.check_evidence("aws", "", "Used GCP", "GCP") == "missing"
    
    # Ambiguous skill Go
    assert tax.check_evidence("go", "", "I will go to the market.", "") == "missing"
    assert tax.check_evidence("go", "", "Built microservices in Go.", "") == "proven"
