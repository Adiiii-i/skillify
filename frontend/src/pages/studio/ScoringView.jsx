import React from 'react';
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ShieldAlert,
  Target,
  TrendingUp,
  FileSearch,
  Sparkles,
} from 'lucide-react';
import { motion as Motion } from 'framer-motion';
import { useAnalysis } from '../../context/AnalysisContext';
import Tilt3DCard from '../../components/motion/Tilt3DCard';
import {
  AnimatedNumber,
  RevealBlock,
  StaggerGrid,
  StaggerItem,
} from '../../components/motion/MotionPrimitives';
import { EDITORIAL_EASE } from '../../components/motion/motionConfig';

function EmptyAuditState({ onLoadSample, samples }) {
  return (
    <Tilt3DCard maxTilt={3.5} glareOpacity={0.12}>
      <div className="bg-surface border border-border rounded-xl p-10 md:p-14 text-center space-y-5 shadow-sheet">
        <div className="w-12 h-12 rounded-xl bg-subtle mx-auto flex items-center justify-center text-[#151514]">
          <FileSearch className="w-5 h-5" />
        </div>
        <div className="max-w-lg mx-auto space-y-2">
          <h2 className="font-display text-2xl font-semibold text-[#151514]">
            No active audit in this session
          </h2>
          <p className="text-sm text-ink-secondary leading-relaxed">
            Upload your PDF resume above and click <strong>Analyze Resume</strong>, or load one of
            the curated role benchmarks to inspect a complete deterministic audit.
          </p>
        </div>
        {samples.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            {samples.map((s) => (
              <Motion.button
                key={s.id}
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onLoadSample(s.id, { autoAnalyze: true })}
                className="px-4 py-2 rounded-md border border-border bg-canvas text-xs font-medium text-[#151514] hover:border-[#7F6D54] transition-colors"
              >
                Run {s.title} Audit
              </Motion.button>
            ))}
          </div>
        )}
      </div>
    </Tilt3DCard>
  );
}

export default function ScoringView() {
  const { result, samples, loadSample } = useAnalysis();

  if (!result) {
    return <EmptyAuditState onLoadSample={loadSample} samples={samples} />;
  }

  const score = result.score ?? 0;
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - score / 100);

  const scoreColorClass =
    score >= 80 ? 'text-status-pass' : score >= 60 ? 'text-status-warn' : 'text-status-fail';

  const mustSkills = result.skills?.must || [];
  const niceSkills = result.skills?.nice || [];

  const renderSkillBadge = (status) => {
    if (status === 'proven') {
      return (
        <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#1C5D49]/12 text-status-pass font-medium">
          Proven
        </span>
      );
    }
    if (status === 'listed') {
      return (
        <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#8F5B1B]/12 text-status-warn font-medium">
          Listed Only
        </span>
      );
    }
    return (
      <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#932F2F]/12 text-status-fail font-medium">
        Missing
      </span>
    );
  };

  const severityBadge = (severity) => {
    if (severity === 'critical') {
      return 'bg-[#932F2F]/12 text-status-fail border-[#932F2F]/20';
    }
    if (severity === 'major') {
      return 'bg-[#8F5B1B]/12 text-status-warn border-[#8F5B1B]/20';
    }
    return 'bg-subtle text-ink-secondary border-border';
  };

  return (
    <div className="space-y-8">
      {/* Executive Score Header inside 3D Tilt Card */}
      <Tilt3DCard maxTilt={3} glareOpacity={0.12}>
        <div className="bg-surface border border-border rounded-xl p-6 sm:p-8 shadow-sheet-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Animated Score Arc */}
            <div className="lg:col-span-3 flex items-center gap-6 lg:justify-center lg:border-r lg:border-border lg:pr-6">
              <div className="relative w-32 h-32 shrink-0">
                <svg className="w-32 h-32 -rotate-90" viewBox="0 0 120 120">
                  <circle
                    cx="60"
                    cy="60"
                    r={radius}
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    className="text-subtle"
                  />
                  <Motion.circle
                    cx="60"
                    cy="60"
                    r={radius}
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset: offset }}
                    transition={{ duration: 1.0, ease: EDITORIAL_EASE }}
                    strokeLinecap="round"
                    className={scoreColorClass}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-mono text-3xl font-bold text-[#151514] tabular-nums">
                    <AnimatedNumber value={score} duration={0.9} />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    / 100
                  </span>
                </div>
              </div>

              <div className="lg:hidden space-y-1">
                <span className="font-mono text-xs uppercase tracking-wider text-[#7F6D54]">
                  {result.band}
                </span>
                <p className="text-sm font-semibold text-[#151514]">
                  Potential: {result.potential_score}/100
                </p>
              </div>
            </div>

            {/* Summary & Metadata */}
            <div className="lg:col-span-9 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-2.5 py-1 rounded bg-obsidian text-[#EBE9E5] font-mono text-[11px] uppercase tracking-wider">
                  Band: {result.band}
                </span>
                {result.level_fit && (
                  <span className="px-2.5 py-1 rounded border border-border bg-canvas font-mono text-[11px] text-[#151514]">
                    Level Fit: {result.level_fit.value?.toUpperCase()}
                  </span>
                )}
                <span className="px-2.5 py-1 rounded border border-border bg-canvas font-mono text-[11px] text-ink-secondary">
                  Parse: {result.parse_quality?.toUpperCase()} · Confidence:{' '}
                  {result.confidence?.toUpperCase()}
                </span>
                {result.score_before_caps > score && (
                  <span className="px-2.5 py-1 rounded bg-[#932F2F]/10 text-status-fail font-mono text-[11px]">
                    Pre-Cap Score: {result.score_before_caps}
                  </span>
                )}
              </div>

              <p className="text-base text-[#151514] leading-relaxed">{result.summary}</p>

              {result.level_fit?.text && (
                <p className="text-xs text-ink-secondary flex items-center gap-2">
                  <TrendingUp className="w-3.5 h-3.5 text-[#7F6D54] shrink-0" />
                  <span>{result.level_fit.text}</span>
                </p>
              )}

              {result.jd_warning && (
                <p className="text-xs text-status-warn bg-[#8F5B1B]/10 border border-[#8F5B1B]/20 px-3 py-2 rounded-md">
                  {result.jd_warning}
                </p>
              )}
            </div>
          </div>

          {/* 4-Component Deterministic Breakdown */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8 pt-6 border-t border-border">
            {(result.breakdown || []).map((item, idx) => {
              const pct =
                item.max > 0 ? Math.min(100, Math.round((item.points / item.max) * 100)) : 0;
              return (
                <div
                  key={item.id}
                  className="p-4 rounded-lg border border-border bg-canvas/60 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#151514]">{item.label}</span>
                    <span className="font-mono tabular-nums text-[#7F6D54] font-semibold">
                      {item.points}/{item.max}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-subtle overflow-hidden">
                    <Motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.85, delay: 0.1 + idx * 0.08, ease: EDITORIAL_EASE }}
                      className="h-full bg-obsidian rounded-full"
                    />
                  </div>
                  <p className="text-[11px] text-ink-secondary leading-snug">{item.why}</p>
                </div>
              );
            })}
          </div>
        </div>
      </Tilt3DCard>

      {/* Caps & Quick Wins */}
      {(result.caps_applied?.length > 0 || result.quick_wins?.length > 0) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {result.caps_applied?.length > 0 && (
            <RevealBlock>
              <div className="bg-surface border border-[#932F2F]/25 rounded-xl p-6 space-y-3 shadow-sheet">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-status-fail">
                  <ShieldAlert className="w-4 h-4" />
                  <span>Integrity Caps Applied</span>
                </h3>
                <ul className="space-y-2">
                  {result.caps_applied.map((cap, i) => (
                    <li
                      key={i}
                      className="text-xs text-[#151514] flex items-start justify-between gap-4 border-t border-border/60 pt-2 first:border-t-0 first:pt-0"
                    >
                      <span>{cap.reason}</span>
                      <span className="font-mono text-status-fail shrink-0">Max {cap.cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealBlock>
          )}

          {result.quick_wins?.length > 0 && (
            <RevealBlock delay={0.08}>
              <div className="bg-surface border border-[#7F6D54]/30 rounded-xl p-6 space-y-3 shadow-sheet">
                <div className="flex items-center justify-between">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-[#151514]">
                    <Target className="w-4 h-4 text-[#7F6D54]" />
                    <span>Highest-Leverage Quick Wins</span>
                  </h3>
                  <span className="font-mono text-xs text-status-pass tabular-nums">
                    Potential: {result.potential_score}/100
                  </span>
                </div>
                <ul className="space-y-2">
                  {result.quick_wins.map((win, i) => (
                    <li key={i} className="text-xs text-ink-secondary flex items-start gap-2">
                      <span className="mt-1.5 w-1 h-1 rounded-full bg-[#7F6D54] shrink-0" />
                      <span>{win}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealBlock>
          )}
        </div>
      )}

      {/* Skills Evidence Matrix + Format Checks */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <RevealBlock className="lg:col-span-7 bg-surface border border-border rounded-xl p-6 shadow-sheet space-y-5">
          <div>
            <h3 className="text-base font-semibold text-[#151514]">
              Canonical Skill Evidence Matrix
            </h3>
            <p className="text-xs text-ink-secondary mt-1">
              Proven skills appear inside experience/project bullets; listed-only skills receive
              partial credit.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-2.5">
                Must-Have Requirements ({mustSkills.length})
              </p>
              {mustSkills.length === 0 ? (
                <p className="text-xs text-ink-muted italic">
                  No explicit must-have technical keywords extracted from this job description.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {mustSkills.map((s, idx) => (
                    <div
                      key={`${s.skill}-${idx}`}
                      className="flex items-center justify-between px-3.5 py-2.5 rounded-lg border border-border bg-canvas/50"
                    >
                      <span className="text-xs font-medium text-[#151514]">{s.skill}</span>
                      {renderSkillBadge(s.status)}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {niceSkills.length > 0 && (
              <div className="pt-3 border-t border-border">
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-2.5">
                  Nice-to-Have Requirements ({niceSkills.length})
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {niceSkills.map((s, idx) => (
                    <div
                      key={`${s.skill}-${idx}`}
                      className="flex items-center justify-between px-3.5 py-2.5 rounded-lg border border-border bg-canvas/50"
                    >
                      <span className="text-xs font-medium text-[#151514]">{s.skill}</span>
                      {renderSkillBadge(s.status)}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </RevealBlock>

        <RevealBlock delay={0.08} className="lg:col-span-5 bg-surface border border-border rounded-xl p-6 shadow-sheet space-y-4">
          <div>
            <h3 className="text-base font-semibold text-[#151514]">PDF Format &amp; Hygiene</h3>
            <p className="text-xs text-ink-secondary mt-1">
              Coordinate-level checks via pdfplumber.
            </p>
          </div>
          <ul className="divide-y divide-border">
            {(result.format_checks || []).map((check) => (
              <li key={check.id} className="py-3 first:pt-0 last:pb-0 flex items-start gap-3">
                {check.passed ? (
                  <CheckCircle2 className="w-4 h-4 text-status-pass shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-4 h-4 text-status-fail shrink-0 mt-0.5" />
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#151514]">{check.label}</span>
                    <span className="font-mono text-[10px] uppercase text-ink-muted">
                      {check.severity}
                    </span>
                  </div>
                  <p className="text-xs text-ink-secondary mt-0.5 leading-snug">{check.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </RevealBlock>
      </div>

      {/* Strengths & Weaknesses */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <RevealBlock className="lg:col-span-5 bg-surface border border-border rounded-xl p-6 shadow-sheet space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-[#151514]">Verified Strengths</h3>
            <span className="font-mono text-xs text-status-pass">
              {(result.strengths || []).length} cited
            </span>
          </div>
          {result.strengths?.length > 0 ? (
            <div className="space-y-4">
              {result.strengths.map((str, i) => (
                <div key={i} className="p-4 rounded-lg border border-border bg-canvas/50 space-y-2">
                  <p className="text-sm font-semibold text-[#151514]">{str.title}</p>
                  <blockquote className="text-xs font-mono text-ink-secondary bg-surface border-l-2 border-[#1C5D49] pl-3 py-1.5">
                    &ldquo;{str.evidence_quote}&rdquo;
                  </blockquote>
                  <p className="text-xs text-ink-secondary leading-relaxed">
                    {str.why_it_matters_for_this_jd}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-ink-muted">
              No verbatim strength citations were generated for this document.
            </p>
          )}

          {result.red_flags?.length > 0 && (
            <div className="pt-4 border-t border-border space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-status-fail flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Recruiter Red Flags</span>
              </p>
              <ul className="space-y-1.5">
                {result.red_flags.map((flag, idx) => (
                  <li key={idx} className="text-xs text-ink-secondary flex items-start gap-2">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-status-fail shrink-0" />
                    <span>{flag}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </RevealBlock>

        <div className="lg:col-span-7 bg-surface border border-border rounded-xl p-6 shadow-sheet space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-[#151514]">
              Actionable Weaknesses &amp; Bullet Rewrites
            </h3>
            <span className="font-mono text-xs text-ink-muted">
              {(result.weaknesses || []).length} findings
            </span>
          </div>

          {result.weaknesses?.length > 0 ? (
            <StaggerGrid className="space-y-4">
              {result.weaknesses.map((w, i) => (
                <StaggerItem key={i}>
                  <Tilt3DCard maxTilt={3} glareOpacity={0.1}>
                    <div className="p-5 rounded-xl border border-border bg-canvas/40 space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <h4 className="text-sm font-semibold text-[#151514]">{w.title}</h4>
                        <span
                          className={`font-mono text-[10px] uppercase px-2 py-0.5 rounded border ${severityBadge(
                            w.severity
                          )}`}
                        >
                          {w.severity}
                        </span>
                      </div>

                      {w.evidence_quote && (
                        <p className="text-xs font-mono text-ink-muted bg-surface px-3 py-2 rounded border border-border">
                          Evidence: &ldquo;{w.evidence_quote}&rdquo;
                        </p>
                      )}

                      <p className="text-xs text-ink-secondary leading-relaxed">
                        <strong className="text-[#151514]">Why it hurts:</strong> {w.why_it_hurts}
                      </p>
                      <p className="text-xs text-ink-secondary leading-relaxed">
                        <strong className="text-[#151514]">Recommended fix:</strong> {w.fix}
                      </p>

                      {w.rewrite_example && (
                        <div className="p-3.5 rounded-lg bg-[#1C5D49]/[0.06] border border-[#1C5D49]/20 space-y-1">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-status-pass flex items-center gap-1.5">
                            <Sparkles className="w-3 h-3" />
                            <span>Suggested Bullet Rewrite</span>
                          </p>
                          <p className="text-xs text-[#151514] leading-relaxed">
                            {w.rewrite_example}
                          </p>
                        </div>
                      )}
                    </div>
                  </Tilt3DCard>
                </StaggerItem>
              ))}
            </StaggerGrid>
          ) : (
            <p className="text-xs text-ink-muted">
              No high-severity content weaknesses flagged in this audit.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
