import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, Printer, FileText, ArrowUpRight, Loader2, Layers } from 'lucide-react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import ResumePreview from '../components/ResumePreview';
import CoverLetterPreview from '../components/CoverLetterPreview';
import { exportToPDF, exportViaPrint, exportToDocx } from '../utils/pdfExport';
import { getRoleProfiles } from '../services/api';
import { useAnalysis } from '../context/AnalysisContext';
import Tilt3DCard from '../components/motion/Tilt3DCard';
import {
  RevealBlock,
  StaggerGrid,
  StaggerItem,
} from '../components/motion/MotionPrimitives';
import { EDITORIAL_EASE } from '../components/motion/motionConfig';

const SPECIMEN_RESUME = `# ELENA VANCE
San Francisco, CA | (415) 555-0192 | elena.vance@example.com

## PROFESSIONAL SUMMARY
Senior Backend Engineer with 5+ years architecting distributed Python/FastAPI APIs, multi-tenant PostgreSQL schemas, and containerized cloud services handling 45M+ monthly requests.

## PROFESSIONAL EXPERIENCE
### Senior Backend Engineer
**FinLedger Systems** | Mar 2022 — Present
- Architected FastAPI microservices in Python serving 1,800 RPS with p99 latency under 42ms.
- Tuned PostgreSQL partitioning and read replicas, reducing batch settlement time by 62%.
- Containerized 14 core services with Docker and automated AWS ECS zero-downtime rollouts.

### Software Engineer
**CloudScale Labs** | Jun 2020 — Feb 2022
- Built REST APIs and async background workers in Python with strict Pydantic contracts.
- Implemented CI/CD pipelines in GitHub Actions with automated integration test suites.

## EDUCATION
### B.S. in Computer Science
**University of California, Davis** | 2016 — 2020

## SKILLS
**Languages & Frameworks:** Python, FastAPI, SQL, Pydantic, AsyncIO
**Infrastructure & Data:** PostgreSQL, Redis, Docker, AWS (ECS, RDS, S3), GitHub Actions, Git`;

const SPECIMEN_LETTER = {
  senderName: 'Elena Vance',
  senderEmail: 'elena.vance@example.com',
  senderPhone: '(415) 555-0192',
  senderAddress: 'San Francisco, CA',
  date: 'December 2026',
  recipientName: 'Engineering Hiring Committee',
  recipientTitle: 'Platform Infrastructure Team',
  company: 'Target Organization',
  companyAddress: 'San Francisco, CA',
  body: `I am writing to express my interest in the Senior Backend Engineer position. Over the past five years designing distributed backend systems, I have focused on high-throughput Python services, PostgreSQL reliability, and deterministic observability.

Most recently at FinLedger Systems, I architected asynchronous FastAPI microservices handling 1,800 RPS at sub-42ms p99 latency and refactored database partitioning to cut batch settlement duration by 62%. Beyond core API delivery, I automated container rollouts across 14 production services and maintain an open-source Redis rate-limiting library.

I welcome the opportunity to discuss how my background in resilient data pipelines and API contracts can support your engineering roadmap.`,
  closing: 'Sincerely,',
};

export default function TemplatesPage() {
  const [activeDoc, setActiveDoc] = useState('resume');
  const [downloading, setDownloading] = useState(false);
  const [roleProfiles, setRoleProfiles] = useState({});
  const [selectedRole, setSelectedRole] = useState('');
  const [loadingSampleId, setLoadingSampleId] = useState(null);

  const { samples, loadSample } = useAnalysis();
  const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;
    getRoleProfiles()
      .then((res) => {
        if (!mounted) return;
        const profiles = res.profiles || {};
        setRoleProfiles(profiles);
        const firstKey = Object.keys(profiles)[0] || '';
        setSelectedRole(firstKey);
      })
      .catch((err) => console.warn('Failed to load role profiles:', err));
    return () => {
      mounted = false;
    };
  }, []);

  const handleExport = async (method) => {
    setDownloading(true);
    const isResume = activeDoc === 'resume';
    const elementId = isResume ? 'resume-content' : 'cover-letter-content';
    const baseName = isResume ? 'Skillify_HBS_Specimen_Resume' : 'Skillify_Specimen_Cover_Letter';
    try {
      if (method === 'pdf') {
        await exportToPDF({ filename: `${baseName}.pdf`, elementId });
      } else if (method === 'print') {
        exportViaPrint(elementId, `${baseName}.pdf`);
      } else if (method === 'docx' && isResume) {
        await exportToDocx(SPECIMEN_RESUME, `${baseName}.docx`);
      }
    } catch (err) {
      console.error('Specimen export failed:', err);
    } finally {
      setTimeout(() => setDownloading(false), 600);
    }
  };

  const handleRunSample = async (sampleId) => {
    setLoadingSampleId(sampleId);
    await loadSample(sampleId, { autoAnalyze: true });
    setLoadingSampleId(null);
    navigate('/workspace/scoring');
  };

  const roleKeys = Object.keys(roleProfiles);
  const activeRoleLevels = selectedRole ? roleProfiles[selectedRole] || {} : {};

  return (
    <div className="bg-canvas min-h-screen py-14 md:py-20">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-20">
        {/* Header */}
        <RevealBlock className="max-w-3xl space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#7F6D54]">
            Templates &amp; Benchmarks
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-medium tracking-[-0.035em] text-[#151514] leading-[1.06]">
            Archival Document Standards &amp;{' '}
            <em className="font-serif italic font-normal tracking-[-0.02em]">
              Role Benchmarks
            </em>
          </h1>
          <p className="text-base text-ink-secondary leading-relaxed">
            Inspect the single-column document formats Skillify exports, explore canonical skill
            expectations across seniority levels, or launch a curated sample audit directly in the
            Studio.
          </p>
        </RevealBlock>

        {/* Section 1: Document Specimen Gallery */}
        <section className="space-y-6">
          <div className="bg-surface border border-border rounded-xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-sheet">
            <div className="inline-flex rounded-md border border-border bg-canvas p-1 self-start">
              {[
                { id: 'resume', label: 'Harvard Business School Resume' },
                { id: 'cover-letter', label: 'Executive Cover Letter' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveDoc(tab.id)}
                  className={`relative px-4 py-2 rounded text-xs font-medium transition-colors ${
                    activeDoc === tab.id
                      ? 'text-[#EBE9E5]'
                      : 'text-ink-secondary hover:text-[#151514]'
                  }`}
                >
                  {activeDoc === tab.id && (
                    <Motion.span
                      layoutId="templates-doc-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded bg-obsidian"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleExport('print')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-border bg-surface text-xs font-medium text-[#151514] hover:bg-subtle"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print (ATS Recommended)</span>
              </button>
              {activeDoc === 'resume' && (
                <button
                  type="button"
                  onClick={() => handleExport('docx')}
                  disabled={downloading}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-border bg-surface text-xs font-medium text-[#151514] hover:bg-subtle"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Export DOCX</span>
                </button>
              )}
              <Motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleExport('pdf')}
                disabled={downloading}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-obsidian text-[#EBE9E5] text-xs font-medium hover:bg-[#2A2927]"
              >
                {downloading ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Download className="w-3.5 h-3.5 text-[#C8B9A6]" />
                )}
                <span>Export PDF</span>
              </Motion.button>
            </div>
          </div>

          <div className="bg-subtle/60 border border-border rounded-xl p-4 sm:p-10 overflow-x-auto custom-scrollbar">
            <div className="min-w-[640px] flex justify-center">
              <AnimatePresence mode="wait">
                <Motion.div
                  key={activeDoc}
                  initial={{ opacity: 0, rotateY: -8, y: 12 }}
                  animate={{ opacity: 1, rotateY: 0, y: 0 }}
                  exit={{ opacity: 0, rotateY: 8, y: -12 }}
                  transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                >
                  <Tilt3DCard maxTilt={3.5} scaleOnHover={1.008} glareOpacity={0.14}>
                    {activeDoc === 'resume' ? (
                      <ResumePreview data={SPECIMEN_RESUME} className="shadow-sheet-lg" />
                    ) : (
                      <CoverLetterPreview data={SPECIMEN_LETTER} className="shadow-sheet-lg" />
                    )}
                  </Tilt3DCard>
                </Motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Section 2: Curated Sample Audits */}
        {samples.length > 0 && (
          <section className="space-y-6 pt-6 border-t border-border">
            <RevealBlock className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#7F6D54]">
                Instant Evaluation
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#151514]">
                Curated Sample Resumes
              </h2>
              <p className="text-sm text-ink-secondary">
                Launch any clean single-column sample PDF directly into the Studio with its paired
                job description.
              </p>
            </RevealBlock>

            <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {samples.map((s) => (
                <StaggerItem key={s.id}>
                  <Tilt3DCard maxTilt={5} glareOpacity={0.14} className="h-full">
                    <div className="bg-surface border border-border rounded-xl p-6 shadow-sheet flex flex-col justify-between gap-5 h-full">
                      <div className="space-y-2.5">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#7F6D54]">
                          {s.experience_label}
                        </span>
                        <h3 className="text-lg font-semibold text-[#151514]">{s.title}</h3>
                        <p className="text-xs text-ink-muted font-mono">
                          {s.candidate} · {s.filename}
                        </p>
                        <p className="text-xs text-ink-secondary leading-relaxed">{s.summary}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRunSample(s.id)}
                        disabled={loadingSampleId === s.id}
                        className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-md bg-obsidian text-[#EBE9E5] text-xs font-medium hover:bg-[#2A2927] disabled:opacity-60 transition-colors"
                      >
                        <span>
                          {loadingSampleId === s.id ? 'Running Audit...' : 'Audit Sample in Studio'}
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-[#C8B9A6]" />
                      </button>
                    </div>
                  </Tilt3DCard>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </section>
        )}

        {/* Section 3: Canonical Role Benchmarks from Backend */}
        {roleKeys.length > 0 && (
          <section className="space-y-6 pt-6 border-t border-border">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#7F6D54]">
                  Taxonomy Reference
                </p>
                <h2 className="font-display text-3xl font-semibold text-[#151514]">
                  Role Benchmark Profiles
                </h2>
                <p className="text-sm text-ink-secondary">
                  Canonical must-have and nice-to-have skills expected across engineering tiers.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {roleKeys.map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setSelectedRole(role)}
                    className={`px-3.5 py-2 rounded-md border text-xs font-medium transition-colors ${
                      selectedRole === role
                        ? 'bg-obsidian text-[#EBE9E5] border-obsidian'
                        : 'bg-surface text-[#151514] border-border hover:border-[#7F6D54]'
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <Motion.div
                key={selectedRole}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                {Object.entries(activeRoleLevels).map(([level, spec]) => (
                  <Tilt3DCard key={level} maxTilt={4.5} glareOpacity={0.12}>
                    <div className="bg-surface border border-border rounded-xl p-6 shadow-sheet space-y-5 h-full">
                      <div className="flex items-center justify-between border-b border-border pb-3">
                        <span className="font-display text-xl font-semibold capitalize text-[#151514]">
                          {level} Level
                        </span>
                        <Layers className="w-4 h-4 text-[#7F6D54]" />
                      </div>

                      <div className="space-y-2">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                          Must-Have Stack
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {(spec.must || []).map((skill) => (
                            <span
                              key={skill}
                              className="px-2.5 py-1 rounded bg-obsidian text-[#EBE9E5] font-mono text-[11px]"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                          Nice-to-Have Stack
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {(spec.nice || []).map((skill) => (
                            <span
                              key={skill}
                              className="px-2.5 py-1 rounded border border-border bg-canvas font-mono text-[11px] text-ink-secondary"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Tilt3DCard>
                ))}
              </Motion.div>
            </AnimatePresence>
          </section>
        )}
      </div>
    </div>
  );
}
