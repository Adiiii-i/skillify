import React from 'react';
import { Link } from 'react-router-dom';
import { RevealBlock } from '../components/motion/MotionPrimitives';

const CONTENT = {
  privacy: {
    eyebrow: 'Privacy Disclosure',
    title: 'Privacy Policy',
    updated: 'December 2026',
    sections: [
      {
        heading: '1. Document Processing',
        body: 'Uploaded PDF resumes are parsed in memory by the FastAPI backend using pdfplumber to extract text and coordinate-level layout telemetry. Raw uploaded PDF binary files are not permanently archived on disk after extraction.',
      },
      {
        heading: '2. AI Extraction & Synthesis',
        body: 'Extracted resume text and your pasted job description are transmitted to configured LLM inference providers to extract structured entities (experience timelines, skills, projects) and generate tailored resumes, cover letters, gap plans, and outreach drafts.',
      },
      {
        heading: '3. Local Analysis Archive (SQLite)',
        body: 'Completed AnalysisResponse payloads—including filename, job description preview, score, and generated outputs—are stored in a local SQLite database so you can reload past audits via the History archive. You may permanently delete any saved record at any time from the History page.',
      },
    ],
  },
  terms: {
    eyebrow: 'Usage Guidelines',
    title: 'Terms of Service',
    updated: 'December 2026',
    sections: [
      {
        heading: '1. Advisory Nature of Scores',
        body: 'Skillify provides deterministic rubric scoring and structural ATS layout audits to assist candidates in refining resumes. Individual employer Applicant Tracking Systems use varied proprietary rules, so Skillify scores represent structured guidance rather than guaranteed hiring outcomes.',
      },
      {
        heading: '2. Candidate Responsibility',
        body: 'Users are responsible for reviewing all tailored resumes, cover letters, and outreach drafts before submitting applications to ensure factual accuracy regarding dates, metrics, and technical ownership.',
      },
      {
        heading: '3. Acceptable Inputs',
        body: 'Only upload PDF resumes you are authorized to evaluate (up to 5 MB). Exported documents (PDF, Print, DOCX) are provided for your personal job-search workflows.',
      },
    ],
  },
};

export default function LegalPage({ type = 'privacy' }) {
  const doc = CONTENT[type] || CONTENT.privacy;

  return (
    <div className="bg-canvas min-h-screen py-14 md:py-20">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-10">
        <RevealBlock className="space-y-3 border-b border-border pb-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#7F6D54]">
            {doc.eyebrow}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-medium tracking-[-0.035em] text-[#151514]">
            {doc.title}
          </h1>
          <p className="font-mono text-xs text-ink-muted">Last updated: {doc.updated}</p>
        </RevealBlock>

        <div className="space-y-8">
          {doc.sections.map((sec, idx) => (
            <RevealBlock key={sec.heading} delay={idx * 0.06} className="space-y-2">
              <h2 className="text-lg font-semibold text-[#151514]">{sec.heading}</h2>
              <p className="text-sm text-ink-secondary leading-relaxed">{sec.body}</p>
            </RevealBlock>
          ))}
        </div>

        <div className="pt-8 border-t border-border flex items-center justify-between text-xs text-ink-secondary">
          <Link to="/" className="hover:text-[#151514] underline">
            ← Back to Overview
          </Link>
          <Link to="/workspace/scoring" className="text-[#7F6D54] hover:text-[#151514] font-medium">
            Open Analysis Studio →
          </Link>
        </div>
      </div>
    </div>
  );
}
