import React, { useState } from 'react';
import { Check, AlertTriangle } from 'lucide-react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import Tilt3DCard from '../motion/Tilt3DCard';
import { RevealBlock } from '../motion/MotionPrimitives';
import { EDITORIAL_EASE } from '../motion/motionConfig';

const STAGES = [
  {
    step: '01',
    title: 'PDF Structural Inspection',
    subtitle: 'Coordinate-level parsing via pdfplumber',
    description:
      'Before scoring a single keyword, Skillify inspects word coordinates, bounding boxes, font sizes, and color channels to catch layout patterns that break enterprise ATS parsers.',
    previewTitle: 'inspect_pdf() Telemetry',
    checks: [
      { label: 'Extractable Text Layer', status: 'pass', note: '2,840 chars extracted cleanly' },
      { label: 'Single-Column Reading Order', status: 'pass', note: 'No staggered x0 column buckets' },
      { label: 'Tables & Embedded Images', status: 'pass', note: '0 tables · 0 text-blocking graphics' },
      { label: 'Hidden / Tiny Keyword Text', status: 'pass', note: 'No <4pt or white-channel runs' },
    ],
  },
  {
    step: '02',
    title: 'Canonical Skill Taxonomy',
    subtitle: 'Aliases normalized · Context verified',
    description:
      'Our taxonomy maps synonyms (e.g., Postgres → PostgreSQL, K8s → Kubernetes) and checks whether each requirement appears inside actual experience or project bullets rather than a bare skills header.',
    previewTitle: 'SkillTaxonomy.check_evidence()',
    checks: [
      { label: 'Python & FastAPI', status: 'pass', note: 'PROVEN in 2 experience entries' },
      { label: 'PostgreSQL', status: 'pass', note: 'PROVEN in FinLedger Systems role' },
      { label: 'Docker', status: 'pass', note: 'PROVEN in ECS deployment bullets' },
      { label: 'Kubernetes', status: 'warn', note: 'MISSING from resume & skills section' },
    ],
  },
  {
    step: '03',
    title: 'Deterministic Rubric & Score Caps',
    subtitle: 'Transparent math · Zero black-box variance',
    description:
      'Points are summed across four fixed components and gated by integrity caps—such as scanned PDFs or missing core credentials—so your score is reproducible and paired with clear quick wins.',
    previewTitle: 'calculate_score() Breakdown',
    checks: [
      { label: 'Must-Have Skills (35 max)', status: 'pass', note: '30.0 pts — 6 of 7 proven' },
      { label: 'Experience Tenure (30 max)', status: 'pass', note: '30.0 pts — 54 vs 48 req mos' },
      { label: 'Format & Hygiene (20 max)', status: 'pass', note: '20.0 pts — Email & phone present' },
      { label: 'Level Fit Assessment', status: 'pass', note: 'MATCH — Tenure aligns with role' },
    ],
  },
  {
    step: '04',
    title: 'Evidence-Guarded Synthesis',
    subtitle: 'Tailored HBS Resume, Cover Letter & Outreach',
    description:
      'Every strength and weakness must quote real text from your resume. From that verified foundation, Skillify generates an ATS-clean Harvard resume, cover letter, gap roadmap, and outreach scripts.',
    previewTitle: 'Generated Studio Artifacts',
    checks: [
      { label: 'Tailored HBS Resume', status: 'pass', note: 'Editable Markdown + PDF / DOCX' },
      { label: 'Personalized Gap Plan', status: 'pass', note: '2-week Kubernetes lab + proof guide' },
      { label: 'Executive Cover Letter', status: 'pass', note: 'Business letter typography' },
      { label: 'Outreach Variants', status: 'pass', note: 'Executive email + concise LinkedIn DM' },
    ],
  },
];

export default function PipelineShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = STAGES[activeIndex];

  return (
    <section className="py-20 md:py-28 border-b border-border bg-canvas overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <RevealBlock className="max-w-2xl mb-14 space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass">
            Architecture
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-medium tracking-[-0.035em] text-[#151514] leading-[1.06]">
            Four deterministic stages{' '}
            <em className="font-serif italic font-normal tracking-[-0.02em]">
              behind every audit.
            </em>
          </h2>
          <p className="text-base text-ink-secondary leading-relaxed">
            Most AI wrappers guess an arbitrary score. Skillify separates structural PDF
            verification and mathematical scoring from grounded prose generation.
          </p>
        </RevealBlock>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Clickable Stages */}
          <div className="lg:col-span-6 divide-y divide-border border-y border-border">
            {STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`relative w-full text-left py-6 px-4 sm:px-5 transition-colors flex items-start gap-5 ${
                    isActive ? 'bg-surface' : 'hover:bg-surface/60'
                  }`}
                >
                  {isActive && (
                    <Motion.span
                      layoutId="pipeline-active-bar"
                      transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                      className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#151514]"
                    />
                  )}
                  <span
                    className={`font-mono text-xs font-semibold pt-1 tabular-nums ${
                      isActive ? 'text-[#151514]' : 'text-ink-muted'
                    }`}
                  >
                    {stage.step}
                  </span>
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-base sm:text-lg font-semibold tracking-[-0.015em] text-[#151514]">
                        {stage.title}
                      </h3>
                      <span className="font-mono text-[11px] text-ink-muted hidden sm:inline">
                        {stage.subtitle}
                      </span>
                    </div>
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <Motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                          className="text-sm text-ink-secondary leading-relaxed pt-1 overflow-hidden"
                        >
                          {stage.description}
                        </Motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: 3D Tilt Inspection Card */}
          <div className="lg:col-span-6">
            <Tilt3DCard maxTilt={5.5} glareOpacity={0.18}>
              <div className="bg-surface border border-border rounded-xl shadow-sheet-lg overflow-hidden">
                <div className="px-6 py-4 bg-subtle/60 border-b border-border flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#151514]">
                    {current.previewTitle}
                  </span>
                  <span className="font-mono text-[11px] text-brass">
                    Stage {current.step} / 04
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <Motion.div
                    key={current.step}
                    initial={{ opacity: 0, y: 10, rotateX: -5 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    exit={{ opacity: 0, y: -10, rotateX: 5 }}
                    transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                    className="p-6 space-y-4"
                  >
                    <p className="text-sm text-ink-secondary leading-relaxed border-b border-border pb-4">
                      {current.description}
                    </p>
                    <div className="space-y-3">
                      {current.checks.map((chk, idx) => (
                        <Motion.div
                          key={chk.label}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.28,
                            delay: idx * 0.05,
                            ease: EDITORIAL_EASE,
                          }}
                          className="flex items-start justify-between gap-4 p-3.5 rounded-lg border border-border bg-canvas/70"
                        >
                          <div className="flex items-start gap-3">
                            <span
                              className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                                chk.status === 'pass'
                                  ? 'bg-[#1C5D49]/12 text-status-pass'
                                  : 'bg-[#8F5B1B]/12 text-status-warn'
                              }`}
                            >
                              {chk.status === 'pass' ? (
                                <Check className="w-3 h-3" />
                              ) : (
                                <AlertTriangle className="w-3 h-3" />
                              )}
                            </span>
                            <div>
                              <p className="text-sm font-medium text-[#151514]">{chk.label}</p>
                              <p className="font-mono text-[11px] text-ink-muted mt-0.5">
                                {chk.note}
                              </p>
                            </div>
                          </div>
                          <span
                            className={`font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                              chk.status === 'pass'
                                ? 'bg-[#1C5D49]/10 text-status-pass'
                                : 'bg-[#8F5B1B]/10 text-status-warn'
                            }`}
                          >
                            {chk.status === 'pass' ? 'Verified' : 'Gap'}
                          </span>
                        </Motion.div>
                      ))}
                    </div>
                  </Motion.div>
                </AnimatePresence>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </div>
    </section>
  );
}
