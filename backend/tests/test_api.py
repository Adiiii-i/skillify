from fastapi.testclient import TestClient
from main import app


client = TestClient(app)


def test_health_check():
    res = client.get("/")
    assert res.status_code == 200
    data = res.json()
    assert data["status"] == "ok"


def test_samples_and_role_profiles():
    samples_res = client.get("/api/samples")
    assert samples_res.status_code == 200
    samples = samples_res.json().get("samples", [])
    assert len(samples) >= 1

    profiles_res = client.get("/api/role-profiles")
    assert profiles_res.status_code == 200
    assert "profiles" in profiles_res.json()


def test_analyze_rejects_non_pdf_and_empty_inputs():
    res = client.post(
        "/api/analyze",
        files={"resume": ("resume.txt", b"hello world", "text/plain")},
        data={"job_description": "Looking for a backend engineer."},
    )
    assert res.status_code == 400

    res_empty_jd = client.post(
        "/api/analyze",
        files={"resume": ("resume.pdf", b"%PDF-1.4", "application/pdf")},
        data={"job_description": "   "},
    )
    assert res_empty_jd.status_code == 400

    res_empty_file = client.post(
        "/api/analyze",
        files={"resume": ("resume.pdf", b"", "application/pdf")},
        data={"job_description": "Python FastAPI developer"},
    )
    assert res_empty_file.status_code == 400
