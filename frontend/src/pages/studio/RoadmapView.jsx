import React from 'react';
import { Target, AlertCircle, FileText, CheckCircle2, Clock } from 'lucide-react';
import { motion as Motion } from 'framer-motion';
import { useAnalysis } from '../../context/AnalysisContext';
import Tilt3DCard from '../../components/motion/Tilt3DCard';
import {
  AnimatedNumber,
  StaggerGrid,
  StaggerItem,
} from '../../components/motion/MotionPrimitives';
import { EDITORIAL_EASE } from '../../components/motion/motionConfig';

export default function RoadmapView() {
  const { result, samples, loadSample } = useAnalysis();

  if (!result) {
    return (
      <Tilt3DCard maxTilt={3.5} glareOpacity={0.12}>
        <div className="bg-surface border border-border rounded-xl p-10 md:p-14 text-center space-y-4 shadow-sheet">
          <Target className="w-10 h-10 text-[#7F6D54] mx-auto" />
          <h2 className="font-display text-2xl font-semibold text-[#151514]">
            Skill Gap Roadmap Requires an Active Audit
          </h2>
          <p className="text-sm text-ink-secondary max-w-md mx-auto leading-relaxed">
            Upload your PDF resume and paste a job description to generate week-by-week skill action
            plans, portfolio builds, and recruiter proof milestones.
          </p>
          {samples.length > 0 && (
            <div className="pt-2 flex flex-wrap justify-center gap-2">
              {samples.map((s) => (
                <Motion.button
                  key={s.id}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => loadSample(s.id, { autoAnalyze: true })}
                  className="px-4 py-2 rounded-md border border-border bg-canvas text-xs font-medium text-[#151514] hover:border-[#7F6D54]"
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

  const gaps = result.gaps || [];
  const gapPlans = result.gap_plans || [];
  const totalWeeks = gapPlans.reduce((acc, p) => acc + (p.time_estimate_weeks || 0), 0);

  return (
    <div className="space-y-8">
      {/* Progress Overview */}
      <div className="bg-surface border border-border rounded-xl p-6 sm:p-8 shadow-sheet space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7F6D54]">
              Role Readiness Trajectory
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#151514] mt-1">
              From <AnimatedNumber value={result.score} />% Current Match to{' '}
              <AnimatedNumber value={result.potential_score} />% Potential
            </h2>
          </div>
          <div className="flex items-center gap-6 font-mono text-xs tabular-nums">
            <div>
              <span className="text-ink-muted block text-[10px] uppercase">Missing Skills</span>
              <span className="text-base font-semibold text-[#151514]">{gaps.length}</span>
            </div>
            <div>
              <span className="text-ink-muted block text-[10px] uppercase">Est. Sprint</span>
              <span className="text-base font-semibold text-[#151514]">{totalWeeks} wks</span>
            </div>
          </div>
        </div>

        <div className="w-full h-2.5 rounded-full bg-subtle overflow-hidden relative">
          <Motion.div
            initial={{ width: 0 }}
            animate={{ width: `${result.potential_score || result.score}%` }}
            transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
            className="h-full bg-[#7F6D54]/35 rounded-full absolute left-0 top-0"
          />
          <Motion.div
            initial={{ width: 0 }}
            animate={{ width: `${result.score}%` }}
            transition={{ duration: 0.85, delay: 0.12, ease: EDITORIAL_EASE }}
            className="h-full bg-obsidian rounded-full relative z-10"
          />
        </div>
      </div>

      {/* Missing Skill Pills */}
      {gaps.length > 0 && (
        <div className="bg-surface border border-border rounded-xl p-6 shadow-sheet space-y-4">
          <h3 className="text-base font-semibold text-[#151514] flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-status-warn" />
            <span>Missing Requirements Identified ({gaps.length})</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {gaps.map((g, idx) => (
              <div
                key={`${g.skill}-${idx}`}
                className="p-3.5 rounded-lg border border-border bg-canvas/50 flex items-center justify-between"
              >
                <span className="text-sm font-medium text-[#151514]">{g.skill}</span>
                <span
                  className={`font-mono text-[10px] uppercase px-2 py-0.5 rounded ${
                    g.priority === 'must'
                      ? 'bg-[#932F2F]/10 text-status-fail'
                      : 'bg-[#8F5B1B]/10 text-status-warn'
                  }`}
                >
                  {g.priority === 'must' ? 'Must-Have' : 'Nice-to-Have'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action Plans */}
      <div className="space-y-5">
        <h3 className="text-lg font-semibold text-[#151514]">
          Step-by-Step Closure &amp; Proof Plan
        </h3>

        {gapPlans.length === 0 ? (
          <div className="bg-surface border border-border rounded-xl p-8 text-center">
            <CheckCircle2 className="w-8 h-8 text-status-pass mx-auto mb-2" />
            <p className="text-sm font-semibold text-[#151514]">Zero missing core skill gaps</p>
            <p className="text-xs text-ink-secondary mt-1">
              Every extracted requirement from the job description appears in your resume.
            </p>
          </div>
        ) : (
          <StaggerGrid className="space-y-5">
            {gapPlans.map((plan, idx) => (
              <StaggerItem key={`${plan.skill}-${idx}`}>
                <Tilt3DCard maxTilt={3.2} glareOpacity={0.12}>
                  <div className="bg-surface border border-border rounded-xl p-6 sm:p-7 shadow-sheet space-y-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border">
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-md bg-obsidian text-[#EBE9E5] font-mono text-xs flex items-center justify-center">
                          0{idx + 1}
                        </span>
                        <h4 className="font-display text-xl font-semibold text-[#151514]">
                          {plan.skill}
                        </h4>
                      </div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs px-3 py-1 rounded-md border border-border bg-canvas text-[#151514] self-start sm:self-auto">
                        <Clock className="w-3.5 h-3.5 text-[#7F6D54]" />
                        <span>~{plan.time_estimate_weeks} weeks</span>
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mb-1">
                            Why the Job Description Needs It
                          </p>
                          <p className="text-sm text-ink-secondary leading-relaxed">
                            {plan.why_this_jd_needs_it}
                          </p>
                        </div>
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mb-1">
                            Recommended Action
                          </p>
                          <p className="text-sm text-[#151514] leading-relaxed">{plan.action}</p>
                        </div>
                      </div>

                      <div
                        style={{ transform: 'translateZ(16px)' }}
                        className="space-y-4 p-4 rounded-lg bg-canvas border border-border shadow-sm"
                      >
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[#7F6D54] flex items-center gap-1.5 mb-1">
                            <FileText className="w-3.5 h-3.5" />
                            <span>Portfolio Build Idea</span>
                          </p>
                          <p className="text-xs text-ink-secondary leading-relaxed">
                            {plan.project_idea}
                          </p>
                        </div>
                        <div className="pt-3 border-t border-border">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-status-pass flex items-center gap-1.5 mb-1">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Proof for Recruiters</span>
                          </p>
                          <p className="text-xs text-[#151514] leading-relaxed">
                            {plan.proof_to_show_recruiters}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Tilt3DCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        )}
      </div>
    </div>
  );
}
