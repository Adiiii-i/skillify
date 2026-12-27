import React, { useRef, useState } from 'react';
import { NavLink, Outlet, Link, useLocation } from 'react-router-dom';
import {
  BarChart2,
  Briefcase,
  Target,
  FileText,
  Send,
  UploadCloud,
  Play,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  History,
  FileCheck2,
  RotateCcw,
} from 'lucide-react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { useAnalysis } from '../context/AnalysisContext';
import { DotLoader } from '../components/ui/dot-loader';
import { EDITORIAL_EASE } from '../components/motion/motionConfig';

const STUDIO_TABS = [
  { to: '/workspace/scoring', label: 'ATS Audit', icon: BarChart2 },
  { to: '/workspace/resume', label: 'Resume Studio', icon: Briefcase },
  { to: '/workspace/roadmap', label: 'Skill Roadmap', icon: Target },
  { to: '/workspace/cover-letter', label: 'Cover Letter', icon: FileText },
  { to: '/workspace/outreach', label: 'Outreach', icon: Send },
];

const LOADER_FRAMES = [
  [14, 7, 0, 8, 6, 13, 20],
  [14, 7, 13, 20, 16, 27, 21],
  [14, 20, 27, 21, 34, 24, 28],
  [27, 21, 34, 28, 41, 32, 35],
  [34, 28, 41, 35, 48, 40, 42],
  [34, 28, 41, 35, 48, 42, 46],
  [34, 28, 41, 35, 48, 42, 38],
  [34, 28, 41, 35, 48, 30, 21],
  [34, 28, 41, 48, 21, 22, 14],
  [34, 28, 41, 21, 14, 16, 27],
  [34, 28, 21, 14, 10, 20, 27],
  [28, 21, 14, 4, 13, 20, 27],
];

export default function WorkspaceLayout() {
  const {
    file,
    setFile,
    jobDescription,
    setJobDescription,
    result,
    loading,
    error,
    samples,
    activeSampleId,
    runAnalysis,
    loadSample,
  } = useAnalysis();

  const [composerOpen, setComposerOpen] = useState(!result);
  const fileInputRef = useRef(null);
  const location = useLocation();

  const handleDrop = (e) => {
    e.preventDefault();
    const dropped = e.dataTransfer.files?.[0];
    if (dropped) {
      setFile(dropped);
    }
  };

  const handleFileChange = (e) => {
    const picked = e.target.files?.[0];
    if (picked) {
      setFile(picked);
    }
  };

  const handleRun = async () => {
    const out = await runAnalysis();
    if (out) {
      setComposerOpen(false);
    }
  };

  const handlePickSample = async (sampleId) => {
    await loadSample(sampleId, { autoAnalyze: false });
  };

  return (
    <div className="bg-canvas min-h-[calc(100vh-72px)]">
      {/* Studio Sub-Navigation Header */}
      <div className="bg-surface border-b border-border">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-7 pb-0">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7F6D54]">
                Intelligence Studio
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-medium text-[#151514] tracking-[-0.035em] mt-1">
                Resume Diagnostics &amp;{' '}
                <em className="font-serif italic font-normal tracking-[-0.02em]">
                  Career Synthesis
                </em>
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {result && (
                <button
                  type="button"
                  onClick={() => setComposerOpen((v) => !v)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-border bg-canvas text-xs font-medium text-[#151514] hover:border-[#7F6D54] transition-colors"
                >
                  <span>{composerOpen ? 'Hide Input Drawer' : 'Edit Resume / Job Description'}</span>
                  {composerOpen ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
              )}
              <Link
                to="/history"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-border bg-surface text-xs font-medium text-ink-secondary hover:text-[#151514] transition-colors"
              >
                <History className="w-3.5 h-3.5" />
                <span>Saved History</span>
              </Link>
            </div>
          </div>

          {/* 5 Studio Tabs with Spring layoutId */}
          <nav
            className="flex items-center gap-1 overflow-x-auto custom-scrollbar -mb-px"
            aria-label="Studio views"
          >
            {STUDIO_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = location.pathname === tab.to;
              return (
                <NavLink
                  key={tab.to}
                  to={tab.to}
                  className={`relative inline-flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive ? 'text-[#151514]' : 'text-ink-secondary hover:text-[#151514]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                  {tab.to === '/workspace/scoring' && result && (
                    <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-subtle text-[#151514] tabular-nums">
                      {result.score}
                    </span>
                  )}
                  {tab.to === '/workspace/roadmap' && result?.gaps?.length > 0 && (
                    <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-[#8F5B1B]/10 text-status-warn tabular-nums">
                      {result.gaps.length}
                    </span>
                  )}
                  {isActive && (
                    <Motion.span
                      layoutId="studio-tab-underline"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#7F6D54]"
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-8 space-y-8">
        {/* Compact Active Session Summary Strip when Drawer is Collapsed */}
        {result && !composerOpen && (
          <Motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className="bg-surface border border-border rounded-xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-4 shadow-sm"
          >
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="inline-flex items-center gap-1.5 font-mono text-status-pass font-medium">
                <FileCheck2 className="w-4 h-4" />
                <span>{file?.name || 'Loaded from saved archive'}</span>
              </span>
              <span className="text-ink-muted">·</span>
              <span className="text-ink-secondary">
                Score:{' '}
                <strong className="font-mono text-[#151514] tabular-nums">
                  {result.score}/100 ({result.band})
                </strong>
              </span>
              <span className="text-ink-muted hidden sm:inline">·</span>
              <span className="font-mono text-[11px] text-ink-muted hidden sm:inline">
                Confidence: {result.confidence?.toUpperCase()} · Parse:{' '}
                {result.parse_quality?.toUpperCase()}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setComposerOpen(true)}
              className="text-xs font-medium text-[#7F6D54] hover:text-[#151514] transition-colors"
            >
              Run New Audit →
            </button>
          </Motion.div>
        )}

        {/* Collapsible Input & Sample Session Drawer */}
        <AnimatePresence initial={false}>
          {(composerOpen || !result) && (
            <Motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              className="bg-surface border border-border rounded-xl p-6 sm:p-8 shadow-sheet space-y-6"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-border">
                <div>
                  <h2 className="text-base font-semibold text-[#151514]">
                    1. Source Resume (PDF) &amp; Target Role Description
                  </h2>
                  <p className="text-xs text-ink-secondary mt-1">
                    Upload a PDF resume (max 5 MB) so our inspector can verify layout geometry, or
                    load a curated sample profile below.
                  </p>
                </div>

                {/* Sample Loaders */}
                {samples.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mr-1">
                      Samples:
                    </span>
                    {samples.map((s) => (
                      <Motion.button
                        key={s.id}
                        type="button"
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handlePickSample(s.id)}
                        className={`px-3 py-1.5 rounded-md border text-xs font-medium transition-colors ${
                          activeSampleId === s.id
                            ? 'bg-obsidian text-[#EBE9E5] border-obsidian'
                            : 'bg-canvas text-[#151514] border-border hover:border-[#7F6D54]'
                        }`}
                      >
                        {s.title}
                      </Motion.button>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Dropzone */}
                <div className="lg:col-span-5">
                  <Motion.div
                    whileHover={{ scale: 1.008 }}
                    transition={{ duration: 0.2 }}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`h-full min-h-[168px] border border-dashed rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-colors ${
                      file
                        ? 'border-[#1C5D49]/50 bg-[#1C5D49]/[0.03]'
                        : 'border-[#151514]/25 bg-canvas/50 hover:bg-subtle/40 hover:border-[#7F6D54]'
                    }`}
                  >
                    <UploadCloud
                      className={`w-7 h-7 mb-3 ${
                        file ? 'text-status-pass' : 'text-ink-muted'
                      }`}
                    />
                    {file ? (
                      <div className="space-y-1 max-w-full px-2">
                        <p className="text-sm font-semibold text-[#151514] truncate">{file.name}</p>
                        <p className="font-mono text-[11px] text-status-pass">
                          {(file.size / 1024).toFixed(1)} KB · Ready for PDF audit
                        </p>
                        <p className="text-[11px] text-ink-muted pt-1">Click to replace file</p>
                      </div>
                    ) : (
                      <div className="space-y-1">
                        <p className="text-sm font-semibold text-[#151514]">
                          Drop PDF resume or click to browse
                        </p>
                        <p className="text-xs text-ink-muted">
                          PDF format only (max 5 MB) · Single-column recommended
                        </p>
                      </div>
                    )}
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,application/pdf"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </Motion.div>
                </div>

                {/* Job Description + Run */}
                <div className="lg:col-span-7 flex flex-col justify-between gap-4">
                  <div>
                    <label
                      htmlFor="studio-jd"
                      className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-2"
                    >
                      Target Job Description (Optional, Recommended for Skill Matrix)
                    </label>
                    <textarea
                      id="studio-jd"
                      value={jobDescription}
                      onChange={(e) => setJobDescription(e.target.value)}
                      placeholder="Paste required skills, tenure expectations, and role responsibilities..."
                      className="w-full min-h-[112px] p-3.5 rounded-xl border border-border bg-canvas/40 text-sm text-[#151514] placeholder:text-ink-muted focus:outline-none focus:border-[#7F6D54] focus:bg-surface transition-colors resize-y"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p className="text-xs text-ink-muted">
                      One pass produces ATS Audit, Tailored HBS Resume, Gap Roadmap, Cover Letter,
                      and Outreach.
                    </p>
                    <Motion.button
                      type="button"
                      whileHover={!loading && file ? { y: -1 } : undefined}
                      whileTap={!loading && file ? { scale: 0.98 } : undefined}
                      onClick={handleRun}
                      disabled={loading || !file}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-obsidian text-[#EBE9E5] text-sm font-medium hover:bg-[#2A2927] disabled:opacity-40 disabled:cursor-not-allowed transition-colors shrink-0 shadow-sm"
                    >
                      {loading ? (
                        <>
                          <span className="w-4 h-4 border-2 border-[#EBE9E5]/30 border-t-[#EBE9E5] rounded-full animate-spin" />
                          <span>Running Audit...</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4 text-[#C8B9A6]" />
                          <span>Analyze Resume</span>
                        </>
                      )}
                    </Motion.button>
                  </div>
                </div>
              </div>

              {error && (
                <div className="p-4 rounded-lg border border-[#932F2F]/25 bg-[#932F2F]/5 flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-4 h-4 text-status-fail shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold text-status-fail">Audit Error</p>
                      <p className="text-xs text-ink-secondary mt-0.5">{error}</p>
                    </div>
                  </div>
                  {file && (
                    <button
                      type="button"
                      onClick={handleRun}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#932F2F]/30 text-xs font-medium text-status-fail hover:bg-[#932F2F]/10 shrink-0"
                    >
                      <RotateCcw className="w-3 h-3" />
                      Retry
                    </button>
                  )}
                </div>
              )}
            </Motion.div>
          )}
        </AnimatePresence>

        {/* Loading State or Outlet */}
        {loading ? (
          <Motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-surface border border-border rounded-xl p-12 md:p-16 flex flex-col items-center justify-center text-center shadow-sheet"
          >
            <div className="mb-6">
              <DotLoader frames={LOADER_FRAMES} duration={110} className="dot-loader-grid" />
            </div>
            <h3 className="font-display text-2xl font-semibold text-[#151514]">
              Auditing Structure &amp; Synthesizing Studio Assets
            </h3>
            <p className="text-sm text-ink-secondary max-w-md mt-2 leading-relaxed">
              Running coordinate-level PDF inspection, canonical skill verification, deterministic
              rubric scoring, and document generation.
            </p>
          </Motion.div>
        ) : (
          <Motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
          >
            <Outlet />
          </Motion.div>
        )}
      </div>
    </div>
  );
}
