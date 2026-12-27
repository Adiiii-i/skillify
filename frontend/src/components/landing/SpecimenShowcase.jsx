import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import Tilt3DCard from '../motion/Tilt3DCard';
import { AnimatedNumber, RevealBlock } from '../motion/MotionPrimitives';
import { EDITORIAL_EASE } from '../motion/motionConfig';

const DOSSIER_BREAKDOWN = [
  { label: 'Must-Have Skills', score: 31.5, max: 35, pct: 90, note: '9 proven · 1 listed' },
  { label: 'Nice-to-Have Skills', score: 11.5, max: 15, pct: 77, note: '3 proven · 1 listed' },
  { label: 'Experience Alignment', score: 26.0, max: 30, pct: 87, note: '52 of 48 mos matched' },
  { label: 'Format & Hygiene', score: 20.0, max: 20, pct: 100, note: 'Single column · extractable' },
];

export default function SpecimenShowcase() {
  const [previewTab, setPreviewTab] = useState('scorecard');

  return (
    <section className="py-20 md:py-28 border-b border-border bg-canvas">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <RevealBlock className="lg:col-span-5 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass">
              Live Audit Anatomy
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-[-0.035em] text-[#151514] leading-[1.05]">
              Every score is itemized and backed by{' '}
              <em className="font-serif italic font-normal tracking-[-0.02em]">
                verbatim quotes.
              </em>
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              Toggle between the deterministic scorecard breakdown and an evidence-grounded bullet
              rewrite to see how Skillify turns raw PDF extraction into concrete, actionable edits.
            </p>
            <div className="pt-2">
              <Link
                to="/workspace/scoring"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#151514] text-[#EBE9E5] text-sm font-medium hover:opacity-90 transition-opacity"
              >
                <span>Inspect Your Own Resume</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </RevealBlock>

          <div className="lg:col-span-7">
            <Tilt3DCard maxTilt={4.5} scaleOnHover={1.012} glareOpacity={0.16}>
              <div className="bg-surface border border-border rounded-xl shadow-sheet-lg overflow-hidden">
                <div className="px-6 py-4 bg-subtle/75 border-b border-border flex items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                      Specimen Dossier · Engine v2.0
                    </p>
                    <p className="text-sm font-semibold text-[#151514] mt-0.5">
                      Senior Backend Engineer
                    </p>
                  </div>
                  <div className="inline-flex rounded-full border border-border bg-surface p-0.5 text-[11px] font-medium shrink-0">
                    <button
                      type="button"
                      onClick={() => setPreviewTab('scorecard')}
                      className={`relative px-3.5 py-1.5 rounded-full transition-colors ${
                        previewTab === 'scorecard'
                          ? 'text-[#EBE9E5]'
                          : 'text-ink-secondary hover:text-[#151514]'
                      }`}
                    >
                      {previewTab === 'scorecard' && (
                        <Motion.span
                          layoutId="specimen-dossier-pill"
                          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                          className="absolute inset-0 rounded-full bg-[#151514]"
                        />
                      )}
                      <span className="relative z-10">Scorecard</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewTab('rewrite')}
                      className={`relative px-3.5 py-1.5 rounded-full transition-colors ${
                        previewTab === 'rewrite'
                          ? 'text-[#EBE9E5]'
                          : 'text-ink-secondary hover:text-[#151514]'
                      }`}
                    >
                      {previewTab === 'rewrite' && (
                        <Motion.span
                          layoutId="specimen-dossier-pill"
                          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                          className="absolute inset-0 rounded-full bg-[#151514]"
                        />
                      )}
                      <span className="relative z-10">Rewrite Diff</span>
                    </button>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {previewTab === 'scorecard' ? (
                    <Motion.div
                      key="scorecard"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                      className="p-6 space-y-6"
                    >
                      <div className="flex items-center justify-between pb-5 border-b border-border">
                        <div>
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#1C5D49]/10 text-status-pass font-mono text-[11px] font-medium">
                            <CheckCircle2 className="w-3 h-3" />
                            Excellent Match
                          </span>
                          <p className="font-mono text-4xl font-semibold text-[#151514] tabular-nums mt-2">
                            <AnimatedNumber value={89} duration={1.0} />
                            <span className="text-lg text-ink-muted font-normal"> / 100</span>
                          </p>
                          <p className="text-xs text-ink-muted mt-1">
                            Potential score <span className="font-mono text-[#151514]">95</span> with
                            2 quick wins
                          </p>
                        </div>
                        <div className="text-right space-y-1.5">
                          <span className="block font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                            Confidence
                          </span>
                          <span className="inline-block px-2.5 py-1 rounded-md border border-border bg-canvas font-mono text-xs text-[#151514]">
                            HIGH · PDF GOOD
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {DOSSIER_BREAKDOWN.map((row, idx) => (
                          <div
                            key={row.label}
                            className="space-y-1.5 p-3.5 rounded-lg bg-canvas/70 border border-border"
                          >
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-medium text-[#151514]">{row.label}</span>
                              <span className="font-mono tabular-nums text-ink-secondary">
                                {row.score.toFixed(1)} / {row.max}
                              </span>
                            </div>
                            <div className="h-1.5 rounded-full bg-subtle overflow-hidden">
                              <Motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${row.pct}%` }}
                                transition={{
                                  duration: 0.85,
                                  delay: 0.15 + idx * 0.08,
                                  ease: EDITORIAL_EASE,
                                }}
                                className="h-full bg-[#151514] rounded-full"
                              />
                            </div>
                            <p className="text-[11px] text-ink-muted">{row.note}</p>
                          </div>
                        ))}
                      </div>
                    </Motion.div>
                  ) : (
                    <Motion.div
                      key="rewrite"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                      className="p-6 space-y-5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-brass font-medium flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5" />
                          Evidence-Grounded Critique
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#8F5B1B]/10 text-status-warn font-mono text-[10px] uppercase">
                          Major Impact
                        </span>
                      </div>

                      <div className="p-4 rounded-lg bg-[#932F2F]/5 border border-[#932F2F]/15 space-y-1.5">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-status-fail">
                          Original Bullet (Vague Scope)
                        </p>
                        <p className="text-xs text-[#151514] leading-relaxed">
                          &ldquo;Built REST APIs and background workers for backend services.&rdquo;
                        </p>
                      </div>

                      <div className="p-4 rounded-lg bg-[#1C5D49]/5 border border-[#1C5D49]/20 space-y-1.5">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-status-pass">
                          Recommended Rewrite
                        </p>
                        <p className="text-xs text-[#151514] leading-relaxed">
                          &ldquo;Architected idempotent FastAPI services and Redis worker queues
                          handling 1,800 RPS at p99 &lt; 42ms across 14 containerized
                          microservices.&rdquo;
                        </p>
                      </div>

                      <p className="text-xs text-ink-secondary leading-relaxed pt-1">
                        Every critique cites verbatim evidence from your extracted resume text—never
                        invented skills or generic filler.
                      </p>
                    </Motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </div>
    </section>
  );
}
