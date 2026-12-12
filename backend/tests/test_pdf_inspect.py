import os
from app.engine.pdf_inspect import inspect_pdf

def run_inspection(filename, exp_months=24):
    path = os.path.join(os.path.dirname(__file__), filename)
    with open(path, "rb") as f:
        pdf_bytes = f.read()
    text, checks = inspect_pdf(pdf_bytes, exp_months)
    
    print(f"\n=== Inspection for {filename} ===")
    for c in checks:
        status = "✅ PASS" if c.passed else "❌ FAIL"
        print(f"{status} | {c.label}: {c.detail} ({c.severity})")

if __name__ == "__main__":
    run_inspection("good_resume.pdf")
    run_inspection("twocol_resume.pdf")
    run_inspection("scanned_resume.pdf")
