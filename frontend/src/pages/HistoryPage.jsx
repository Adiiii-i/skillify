import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  Trash2,
  ArrowUpRight,
  History as HistoryIcon,
  Loader2,
  FileText,
} from 'lucide-react';
import { motion as Motion } from 'framer-motion';
import { getHistory, deleteHistoryItem } from '../services/api';
import { useAnalysis } from '../context/AnalysisContext';
import Tilt3DCard from '../components/motion/Tilt3DCard';
import {
  AnimatedNumber,
  RevealBlock,
} from '../components/motion/MotionPrimitives';
import { EDITORIAL_EASE } from '../components/motion/motionConfig';

const BANDS = ['All', 'Excellent', 'Good', 'Needs Work'];

export default function HistoryPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [bandFilter, setBandFilter] = useState('All');
  const [openingId, setOpeningId] = useState(null);

  const { loadFromHistory } = useAnalysis();
  const navigate = useNavigate();

  const fetchList = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getHistory(50);
      setItems(data.items || []);
    } catch (err) {
      setError(err.message || 'Could not load saved history.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      const matchesBand = bandFilter === 'All' || item.band === bandFilter;
      const matchesQuery =
        !q ||
        item.resume_filename?.toLowerCase().includes(q) ||
        item.jd_preview?.toLowerCase().includes(q);
      return matchesBand && matchesQuery;
    });
  }, [items, search, bandFilter]);

  const stats = useMemo(() => {
    if (items.length === 0) return { count: 0, avg: 0, best: 0 };
    const total = items.reduce((acc, i) => acc + (i.score || 0), 0);
    const best = Math.max(...items.map((i) => i.score || 0));
    return {
      count: items.length,
      avg: Math.round(total / items.length),
      best,
    };
  }, [items]);

  const handleOpen = async (analysisId) => {
    setOpeningId(analysisId);
    const loaded = await loadFromHistory(analysisId);
    setOpeningId(null);
    if (loaded) {
      navigate('/workspace/scoring');
    }
  };

  const handleDelete = async (e, analysisId) => {
    e.stopPropagation();
    try {
      await deleteHistoryItem(analysisId);
      setItems((prev) => prev.filter((item) => item.analysis_id !== analysisId));
    } catch (err) {
      setError(err.message || 'Failed to delete saved analysis.');
    }
  };

  return (
    <div className="bg-canvas min-h-screen py-14 md:py-20">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-10">
        {/* Header */}
        <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#7F6D54]">
              Audit Archive
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-medium tracking-[-0.035em] text-[#151514] leading-[1.06]">
              Saved Analyses &amp;{' '}
              <em className="font-serif italic font-normal tracking-[-0.02em]">
                Score History
              </em>
            </h1>
            <p className="text-sm sm:text-base text-ink-secondary max-w-2xl">
              Every completed audit is cached in SQLite so you can reopen full scorecards,
              tailored resumes, and gap roadmaps instantly without re-running inference.
            </p>
          </div>
          <Link
            to="/workspace/scoring"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-obsidian text-[#EBE9E5] text-xs font-medium hover:bg-[#2A2927] self-start md:self-auto shadow-sm"
          >
            <span>New Studio Audit</span>
            <ArrowUpRight className="w-4 h-4 text-[#C8B9A6]" />
          </Link>
        </RevealBlock>

        {/* Metrics Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Tilt3DCard maxTilt={4} glareOpacity={0.12}>
            <div className="bg-surface border border-border rounded-xl p-5 shadow-sheet">
              <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                Saved Audits
              </span>
              <p className="font-mono text-3xl font-semibold text-[#151514] tabular-nums mt-1">
                <AnimatedNumber value={stats.count} duration={0.7} />
              </p>
            </div>
          </Tilt3DCard>
          <Tilt3DCard maxTilt={4} glareOpacity={0.12}>
            <div className="bg-surface border border-border rounded-xl p-5 shadow-sheet">
              <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                Average ATS Score
              </span>
              <p className="font-mono text-3xl font-semibold text-[#151514] tabular-nums mt-1">
                <AnimatedNumber value={stats.avg} duration={0.7} />
                <span className="text-sm text-ink-muted font-normal"> / 100</span>
              </p>
            </div>
          </Tilt3DCard>
          <Tilt3DCard maxTilt={4} glareOpacity={0.12}>
            <div className="bg-surface border border-border rounded-xl p-5 shadow-sheet">
              <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                Highest Recorded Score
              </span>
              <p className="font-mono text-3xl font-semibold text-status-pass tabular-nums mt-1">
                <AnimatedNumber value={stats.best} duration={0.7} />
                <span className="text-sm text-ink-muted font-normal"> / 100</span>
              </p>
            </div>
          </Tilt3DCard>
        </div>

        {/* Search & Filter */}
        <div className="bg-surface border border-border rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sheet">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter by filename or job description..."
              className="w-full pl-10 pr-4 py-2 rounded-md border border-border bg-canvas/50 text-sm text-[#151514] placeholder:text-ink-muted focus:outline-none focus:border-[#7F6D54]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {BANDS.map((band) => (
              <button
                key={band}
                type="button"
                onClick={() => setBandFilter(band)}
                className={`relative px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  bandFilter === band
                    ? 'text-[#EBE9E5]'
                    : 'bg-canvas text-ink-secondary hover:text-[#151514]'
                }`}
              >
                {bandFilter === band && (
                  <Motion.span
                    layoutId="history-band-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-md bg-obsidian"
                  />
                )}
                <span className="relative z-10">{band}</span>
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div className="p-4 rounded-xl border border-[#932F2F]/30 bg-[#932F2F]/5 text-xs text-status-fail">
            {error}
          </div>
        )}

        {/* History List */}
        {loading ? (
          <div className="bg-surface border border-border rounded-xl p-12 flex items-center justify-center gap-3 text-sm text-ink-secondary">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Loading saved analyses...</span>
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-surface border border-border rounded-xl p-12 text-center space-y-3 shadow-sheet">
            <HistoryIcon className="w-8 h-8 text-ink-muted mx-auto" />
            <h2 className="text-base font-semibold text-[#151514]">
              {items.length === 0 ? 'No saved analyses yet' : 'No matching records'}
            </h2>
            <p className="text-xs text-ink-secondary max-w-md mx-auto">
              {items.length === 0
                ? 'Run an audit in the Intelligence Studio to automatically save it here.'
                : 'Adjust your search query or score band filter.'}
            </p>
          </div>
        ) : (
          <div className="bg-surface border border-border rounded-xl overflow-hidden shadow-sheet divide-y divide-border">
            {filtered.map((item, idx) => {
              const badgeColor =
                item.score >= 80
                  ? 'bg-[#1C5D49]/10 text-status-pass'
                  : item.score >= 60
                  ? 'bg-[#8F5B1B]/10 text-status-warn'
                  : 'bg-[#932F2F]/10 text-status-fail';

              return (
                <Motion.div
                  key={item.analysis_id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: idx * 0.04, ease: EDITORIAL_EASE }}
                  onClick={() => handleOpen(item.analysis_id)}
                  className="p-5 sm:p-6 hover:bg-canvas/70 transition-colors cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-4 min-w-0 flex-1">
                    <div className="w-10 h-10 rounded-lg bg-subtle flex items-center justify-center text-[#151514] shrink-0">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-sm font-semibold text-[#151514] truncate">
                          {item.resume_filename}
                        </h3>
                        <span
                          className={`font-mono text-[11px] font-semibold px-2 py-0.5 rounded tabular-nums ${badgeColor}`}
                        >
                          {item.score}/100 · {item.band}
                        </span>
                        <span className="font-mono text-[10px] uppercase text-ink-muted">
                          {item.confidence} confidence
                        </span>
                      </div>
                      <p className="text-xs text-ink-secondary truncate">
                        {item.jd_preview || 'General professional profile analysis'}
                      </p>
                      <p className="font-mono text-[11px] text-ink-muted">
                        {new Date(item.created_at).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 self-end md:self-center">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#151514]">
                      {openingId === item.analysis_id ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <>
                          <span>Open in Studio</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#7F6D54]" />
                        </>
                      )}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => handleDelete(e, item.analysis_id)}
                      title="Delete saved analysis"
                      className="p-2 rounded-md border border-border text-ink-muted hover:text-status-fail hover:border-[#932F2F]/40 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </Motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
