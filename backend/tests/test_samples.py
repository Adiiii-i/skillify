from app.data.samples_catalog import list_samples, get_sample_pdf_path, load_role_profiles
from app.engine.pdf_inspect import inspect_pdf


def test_sample_pdfs_are_clean_and_extractable():
    samples = list_samples()
    assert len(samples) >= 3

    for sample in samples:
        info = get_sample_pdf_path(sample["id"])
        assert info is not None
        with open(info["path"], "rb") as f:
            pdf_bytes = f.read()

        raw_text, checks = inspect_pdf(pdf_bytes, experience_months=48)
        assert len(raw_text.strip()) > 300
        check_map = {c.id: c for c in checks}
        assert check_map["extractable_text"].passed is True
        assert check_map["single_column"].passed is True
        assert check_map["hidden_text"].passed is True
        assert check_map["standard_headings"].passed is True


def test_role_profiles_loaded():
    profiles = load_role_profiles()
    assert "Backend Engineer" in profiles
    assert "Frontend Engineer" in profiles
