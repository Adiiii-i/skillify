import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, FileCheck2 } from 'lucide-react';
import { motion as Motion } from 'framer-motion';
import { useAnalysis } from '../../context/AnalysisContext';
import Tilt3DCard from '../motion/Tilt3DCard';
import { RevealBlock, StaggerGrid, StaggerItem } from '../motion/MotionPrimitives';

const BENCHMARK_ROLES = [
  {
    id: 'backend',
    role: 'Senior Backend Engineer',
    stack: 'Python · FastAPI · PostgreSQL · Docker · AWS',
    note: 'Tests distributed API scale & Kubernetes/Terraform gap detection.',
  },
  {
    id: 'frontend',
    role: 'Frontend Product Engineer',
    stack: 'React · TypeScript · CSS · Jest · Design Systems',
    note: 'Tests UI architecture impact & Next.js / accessibility coverage.',
  },
  {
    id: 'fullstack',
    role: 'Full-Stack Engineer',
    stack: 'TypeScript · React · Node.js · PostgreSQL · Docker',
    note: 'Tests end-to-end delivery & cloud deployment skill alignment.',
  },
];

export default function DocumentShowcase() {
  const { loadSample } = useAnalysis();
  const navigate = useNavigate();

  const handleTryBenchmark = async (sampleId) => {
    await loadSample(sampleId, { autoAnalyze: false });
    navigate('/workspace/scoring');
  };

  return (
    <section className="py-20 md:py-28 border-b border-border bg-canvas">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <RevealBlock className="lg:col-span-5 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass">
              Document Specimens
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-[-0.035em] text-[#151514] leading-[1.06]">
              Harvard typography built for parsers and{' '}
              <em className="font-serif italic font-normal tracking-[-0.02em]">
                hiring partners.
              </em>
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              Every tailored resume and cover letter renders inside an archival single-column sheet
              using standard serif hierarchy, clean margins, and real selectable text in Print,
              PDF, and DOCX exports.
            </p>
            <div className="pt-2">
              <Motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} className="inline-block">
                <Link
                  to="/templates"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#151514]/25 bg-surface text-sm font-medium text-[#151514] hover:border-[#151514] transition-colors shadow-sm"
                >
                  <span>Inspect Full Template Gallery</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Motion.div>
            </div>
          </RevealBlock>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Tilt3DCard maxTilt={8} scaleOnHover={1.025} glareOpacity={0.25}>
              <div className="bg-surface border border-border rounded-xl p-6 shadow-sheet-lg space-y-4">
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    Specimen A · HBS Resume
                  </span>
                  <span className="font-mono text-[10px] text-status-pass">ATS 100%</span>
                </div>
                <div
                  style={{ transform: 'translateZ(26px)' }}
                  className="bg-white border border-border/80 rounded p-5 font-serif text-[#151514] space-y-3 text-[11px] leading-snug shadow-md"
                >
                  <div className="text-center border-b border-[#151514] pb-2">
                    <p className="font-bold tracking-wider uppercase text-xs">Elena Vance</p>
                    <p className="text-[9px] text-ink-secondary mt-0.5">
                      San Francisco, CA · elena@example.com
                    </p>
                  </div>
                  <div>
                    <p className="font-bold uppercase text-[9px] tracking-wider border-b border-[#151514]/40 pb-0.5 mb-1">
                      Experience
                    </p>
                    <div className="flex justify-between font-semibold text-[10px]">
                      <span>Senior Backend Engineer</span>
                      <span>2022 – Present</span>
                    </div>
                    <p className="italic text-[9px] text-ink-secondary">FinLedger Systems</p>
                    <ul className="list-disc pl-3.5 mt-1 space-y-0.5 text-[9.5px] text-ink-secondary">
                      <li>Architected FastAPI services handling 1,800 RPS at p99 &lt; 42ms.</li>
                      <li>Cut PostgreSQL batch settlement latency by 62%.</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-bold uppercase text-[9px] tracking-wider border-b border-[#151514]/40 pb-0.5 mb-1">
                      Skills
                    </p>
                    <p className="text-[9.5px] text-ink-secondary">
                      Python, FastAPI, PostgreSQL, Redis, Docker, AWS
                    </p>
                  </div>
                </div>
              </div>
            </Tilt3DCard>

            <Tilt3DCard maxTilt={8} scaleOnHover={1.025} glareOpacity={0.25}>
              <div className="bg-surface border border-border rounded-xl p-6 shadow-sheet-lg space-y-4">
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    Specimen B · Business Letter
                  </span>
                  <span className="font-mono text-[10px] text-brass">1.0 in Margin</span>
                </div>
                <div
                  style={{ transform: 'translateZ(26px)' }}
                  className="bg-white border border-border/80 rounded p-5 font-serif text-[#151514] space-y-3 text-[10px] leading-relaxed shadow-md"
                >
                  <div className="text-[9px] text-ink-secondary">
                    <p className="font-bold text-[#151514]">Elena Vance</p>
                    <p>San Francisco, CA · (415) 555-0192</p>
                  </div>
                  <p className="text-[9px] text-ink-muted">December 2026</p>
                  <p className="font-medium">Dear Engineering Hiring Committee,</p>
                  <p className="text-ink-secondary text-[9.5px]">
                    At FinLedger Systems, I led the migration of core settlement workflows to
                    asynchronous FastAPI services and partitioned PostgreSQL tables, scaling
                    throughput to 45M+ monthly requests.
                  </p>
                  <p className="text-[9px] text-[#151514] pt-1">Sincerely, Elena Vance</p>
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </div>

        {/* Bottom: Curated Role Benchmarks */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-lg font-medium tracking-[-0.015em] text-[#151514]">
                Test the Studio Immediately with Curated Role Profiles
              </h3>
              <p className="text-xs text-ink-secondary mt-1">
                Pre-loads a clean single-column PDF resume paired with a realistic target job
                description.
              </p>
            </div>
            <Link
              to="/templates"
              className="text-xs font-mono uppercase tracking-wider text-[#151514] hover:opacity-70 transition-opacity"
            >
              Browse All Benchmarks →
            </Link>
          </div>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {BENCHMARK_ROLES.map((item) => (
              <StaggerItem key={item.id}>
                <Tilt3DCard maxTilt={5} glareOpacity={0.14} className="h-full">
                  <button
                    type="button"
                    onClick={() => handleTryBenchmark(item.id)}
                    className="w-full h-full text-left p-6 rounded-xl border border-border bg-surface hover:border-[#151514]/45 hover:shadow-sheet transition-all group flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <FileCheck2 className="w-4 h-4 text-brass" />
                        <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-[#151514] transition-colors" />
                      </div>
                      <h4 className="font-semibold text-base text-[#151514]">{item.role}</h4>
                      <p className="font-mono text-[11px] text-brass">{item.stack}</p>
                      <p className="text-xs text-ink-secondary leading-relaxed">{item.note}</p>
                    </div>
                    <span className="text-xs font-medium text-[#151514] group-hover:underline">
                      Load into Studio
                    </span>
                  </button>
                </Tilt3DCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
