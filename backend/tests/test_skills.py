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


def test_taxonomy_resolves_regardless_of_cwd(monkeypatch, tmp_path):
    monkeypatch.chdir(tmp_path)
    tax = SkillTaxonomy()
    assert len(tax.skills) > 0
    assert tax.get_canonical("golang") == "go"
    assert tax.get_canonical("cpp") == "c++"


def test_symbol_skills_matching():
    tax = SkillTaxonomy()
    assert tax.check_evidence("c++", "", "Built inference kernels in C++ and CUDA.", "") == "proven"
    assert tax.check_evidence("c#", "", "Maintained .NET microservices in C#.", "") == "proven"
    assert tax.check_evidence("c", "", "Built inference kernels in C++.", "") == "missing"
