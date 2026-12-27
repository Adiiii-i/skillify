"""
Curated sample resumes and matching job descriptions for instant studio evaluation.
Generates clean, single-column ATS-compliant PDFs under backend/app/data/samples/.
"""

import os
import json
from typing import Dict, List, Optional
from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas


SAMPLES_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "samples")
ROLE_PROFILES_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "role_profiles.json")


SAMPLE_PROFILES: List[Dict] = [
    {
        "id": "backend",
        "title": "Senior Backend Engineer",
        "candidate": "Elena Vance",
        "experience_label": "5+ Years · Python / FastAPI",
        "filename": "elena_vance_backend_engineer.pdf",
        "summary": "Distributed systems engineer with Python, FastAPI, PostgreSQL, Redis, Docker, and AWS experience; targeting a cloud-native infrastructure role.",
        "job_description": (
            "We are hiring a Senior Backend Engineer to architect high-throughput APIs and event pipelines.\n"
            "Must-have: Python, FastAPI, PostgreSQL, Docker, AWS, Kubernetes, System Design (4+ years experience).\n"
            "Nice-to-have: Kafka, Terraform, gRPC, observability tooling."
        ),
        "sections": {
            "name": "ELENA VANCE",
            "contact": "elena.vance@example.com | (415) 555-0192 | San Francisco, CA | github.com/elenavance",
            "summary": [
                "Senior Backend Engineer with 5+ years designing resilient APIs, distributed task queues,",
                "and multi-tenant PostgreSQL schemas handling 45M+ monthly requests at 99.98% uptime."
            ],
            "experience": [
                {
                    "header": "Senior Backend Engineer — FinLedger Systems (Mar 2022 - Present)",
                    "bullets": [
                        "- Architected FastAPI microservices in Python serving 1,800 RPS with p99 latency under 42ms.",
                        "- Tuned PostgreSQL partitioning and read replicas, cutting batch settlement time by 62%.",
                        "- Containerized 14 core services with Docker and automated AWS ECS zero-downtime rollouts.",
                        "- Designed idempotent webhook ingestion pipelines backed by Redis Streams and dead-letter queues."
                    ],
                },
                {
                    "header": "Software Engineer — CloudScale Labs (Jun 2020 - Feb 2022)",
                    "bullets": [
                        "- Built REST APIs and async background workers in Python with strict Pydantic contracts.",
                        "- Implemented CI/CD pipelines in GitHub Actions with automated integration test suites.",
                        "- Reduced AWS RDS compute spend by 28% through query indexing and connection pooling."
                    ],
                },
            ],
            "projects": [
                "Distributed Rate Limiter: Open-source sliding-window rate limiter in Python and Redis (900+ GitHub stars)."
            ],
            "education": [
                "B.S. in Computer Science — University of California, Davis (2016 - 2020)"
            ],
            "skills": [
                "Languages & Frameworks: Python, FastAPI, SQL, Pydantic, AsyncIO",
                "Infrastructure & Data: PostgreSQL, Redis, Docker, AWS (ECS, RDS, S3), GitHub Actions, Git"
            ],
        },
    },
    {
        "id": "frontend",
        "title": "Frontend Product Engineer",
        "candidate": "Marcus Chen",
        "experience_label": "4 Years · React / TypeScript",
        "filename": "marcus_chen_frontend_engineer.pdf",
        "summary": "Product-focused frontend engineer specializing in React, TypeScript, design systems, and web performance optimization.",
        "job_description": (
            "Seeking a Mid-to-Senior Frontend Engineer to lead our interactive workspace and design system.\n"
            "Must-have: JavaScript, React, TypeScript, Next.js, CSS, Git (3+ years experience).\n"
            "Nice-to-have: Jest, CI/CD, accessibility (WCAG), WebGL or data visualization."
        ),
        "sections": {
            "name": "MARCUS CHEN",
            "contact": "marcus.chen@example.com | (212) 555-0148 | New York, NY | marcuschen.dev",
            "summary": [
                "Frontend Engineer with 4 years crafting low-latency editorial interfaces, component libraries,",
                "and accessible React/TypeScript applications across fintech and SaaS products."
            ],
            "experience": [
                {
                    "header": "Frontend Engineer — Atelier Commerce (May 2022 - Present)",
                    "bullets": [
                        "- Built a 45-component React and TypeScript design system adopted across 4 product squads.",
                        "- Reduced Largest Contentful Paint from 3.1s to 1.2s via code splitting and asset preloading.",
                        "- Implemented keyboard-first command palettes and WCAG AA focus traps across core workflows.",
                        "- Authored comprehensive unit and integration coverage using Jest and React Testing Library."
                    ],
                },
                {
                    "header": "Junior Frontend Developer — Northstar Studio (Jul 2020 - Apr 2022)",
                    "bullets": [
                        "- Developed responsive marketing and dashboard interfaces with React, Tailwind CSS, and REST APIs.",
                        "- Collaborated with product designers to standardize spacing, typography, and motion tokens."
                    ],
                },
            ],
            "projects": [
                "Editorial Grid Kit: Accessible React layout primitives and typography scale built with TypeScript."
            ],
            "education": [
                "B.S. in Information Science — Cornell University (2016 - 2020)"
            ],
            "skills": [
                "Core Stack: TypeScript, JavaScript (ES2023), React, HTML5, CSS3, Tailwind CSS",
                "Tooling: Git, GitHub Actions, Jest, Vite, Figma"
            ],
        },
    },
    {
        "id": "fullstack",
        "title": "Full-Stack Engineer",
        "candidate": "Priya Nair",
        "experience_label": "3.5 Years · React / Node.js",
        "filename": "priya_nair_fullstack_engineer.pdf",
        "summary": "Full-stack engineer bridging React/TypeScript frontends with Node.js and PostgreSQL backends; minor gaps in Kubernetes and Terraform.",
        "job_description": (
            "Hiring a Full Stack Engineer to own end-to-end product delivery from Postgres schema to React UI.\n"
            "Must-have: JavaScript, TypeScript, React, Node.js, PostgreSQL, Docker, Git (3+ years experience).\n"
            "Nice-to-have: AWS, CI/CD, Kubernetes, Redis."
        ),
        "sections": {
            "name": "PRIYA NAIR",
            "contact": "priya.nair@example.com | (512) 555-0176 | Austin, TX | linkedin.com/in/priyanair",
            "summary": [
                "Full-Stack Software Engineer with 3.5 years building customer-facing SaaS products in",
                "TypeScript, React, Node.js, and PostgreSQL from initial architecture through production monitoring."
            ],
            "experience": [
                {
                    "header": "Full-Stack Software Engineer — PulseMetric (Aug 2022 - Present)",
                    "bullets": [
                        "- Shipped real-time billing and analytics dashboards in React, TypeScript, and Node.js.",
                        "- Designed PostgreSQL migrations and query optimizations cutting report generation latency by 48%.",
                        "- Containerized local dev and staging environments using Docker Compose and GitHub Actions CI/CD."
                    ],
                },
                {
                    "header": "Software Engineer — ClearPath Tech (Jun 2021 - Jul 2022)",
                    "bullets": [
                        "- Maintained Node.js REST endpoints and React admin workflows serving 25,000 monthly active users.",
                        "- Integrated OAuth2 authentication and automated end-to-end smoke checks in Git."
                    ],
                },
            ],
            "projects": [
                "InvoiceFlow: Multi-currency invoicing SaaS built with React, Node.js, PostgreSQL, and Stripe webhooks."
            ],
            "education": [
                "B.S. in Computer Engineering — University of Texas at Austin (2017 - 2021)"
            ],
            "skills": [
                "Frontend: JavaScript, TypeScript, React, HTML, CSS",
                "Backend & Data: Node.js, Express, PostgreSQL, SQL, Docker, Git, GitHub Actions"
            ],
        },
    },
]


def _draw_wrapped_line(c: canvas.Canvas, text: str, x: int, y: int, max_chars: int = 88, leading: int = 14) -> int:
    words = text.split()
    line = ""
    for word in words:
        candidate = f"{line} {word}".strip()
        if len(candidate) <= max_chars:
            line = candidate
        else:
            c.drawString(x, y, line)
            y -= leading
            line = word
    if line:
        c.drawString(x, y, line)
        y -= leading
    return y


def _render_sample_pdf(profile: Dict, output_path: str) -> None:
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    sec = profile["sections"]
    c = canvas.Canvas(output_path, pagesize=letter)
    y = 752

    # Header
    c.setFont("Helvetica-Bold", 15)
    c.drawString(52, y, sec["name"])
    y -= 16
    c.setFont("Helvetica", 9.5)
    c.drawString(52, y, sec["contact"])
    y -= 24

    # Summary
    c.setFont("Helvetica-Bold", 11)
    c.drawString(52, y, "SUMMARY")
    y -= 14
    c.setFont("Helvetica", 10)
    for line in sec["summary"]:
        y = _draw_wrapped_line(c, line, 52, y, max_chars=92, leading=13)
    y -= 10

    # Experience
    c.setFont("Helvetica-Bold", 11)
    c.drawString(52, y, "EXPERIENCE")
    y -= 15
    for exp in sec["experience"]:
        c.setFont("Helvetica-Bold", 10)
        c.drawString(52, y, exp["header"])
        y -= 14
        c.setFont("Helvetica", 9.5)
        for bullet in exp["bullets"]:
            y = _draw_wrapped_line(c, bullet, 62, y, max_chars=86, leading=13)
        y -= 6

    # Projects
    c.setFont("Helvetica-Bold", 11)
    c.drawString(52, y, "PROJECTS")
    y -= 14
    c.setFont("Helvetica", 9.5)
    for proj in sec["projects"]:
        y = _draw_wrapped_line(c, f"- {proj}", 62, y, max_chars=86, leading=13)
    y -= 10

    # Education
    c.setFont("Helvetica-Bold", 11)
    c.drawString(52, y, "EDUCATION")
    y -= 14
    c.setFont("Helvetica", 9.5)
    for edu in sec["education"]:
        y = _draw_wrapped_line(c, edu, 52, y, max_chars=90, leading=13)
    y -= 10

    # Skills
    c.setFont("Helvetica-Bold", 11)
    c.drawString(52, y, "SKILLS")
    y -= 14
    c.setFont("Helvetica", 9.5)
    for skill_line in sec["skills"]:
        y = _draw_wrapped_line(c, skill_line, 52, y, max_chars=90, leading=13)

    c.save()


def ensure_sample_pdfs() -> None:
    """Create any missing sample resume PDFs cleanly on disk."""
    os.makedirs(SAMPLES_DIR, exist_ok=True)
    for profile in SAMPLE_PROFILES:
        path = os.path.join(SAMPLES_DIR, profile["filename"])
        if not os.path.exists(path):
            _render_sample_pdf(profile, path)


def list_samples() -> List[Dict]:
    ensure_sample_pdfs()
    return [
        {
            "id": p["id"],
            "title": p["title"],
            "candidate": p["candidate"],
            "experience_label": p["experience_label"],
            "filename": p["filename"],
            "summary": p["summary"],
            "job_description": p["job_description"],
        }
        for p in SAMPLE_PROFILES
    ]


def get_sample_pdf_path(sample_id: str) -> Optional[Dict]:
    ensure_sample_pdfs()
    for p in SAMPLE_PROFILES:
        if p["id"] == sample_id:
            return {
                "filename": p["filename"],
                "path": os.path.join(SAMPLES_DIR, p["filename"]),
            }
    return None


def load_role_profiles() -> Dict:
    with open(ROLE_PROFILES_PATH, "r", encoding="utf-8") as f:
        return json.load(f)
