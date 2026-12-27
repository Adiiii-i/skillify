import React, { useState } from 'react';
import { Download, Printer, RotateCcw, Loader2, FileText } from 'lucide-react';
import { motion as Motion } from 'framer-motion';
import { useAnalysis } from '../../context/AnalysisContext';
import CoverLetterPreview from '../../components/CoverLetterPreview';
import Tilt3DCard from '../../components/motion/Tilt3DCard';
import { exportToPDF, exportViaPrint } from '../../utils/pdfExport';

const FALLBACK_LETTER = `Elena Vance
San Francisco, CA | (415) 555-0192 | elena.vance@example.com

December 2026

Hiring Committee
Target Engineering Organization

Dear Hiring Manager,

Run an audit in the Studio above to synthesize a tailored cover letter grounded in your resume achievements and the target job description, or edit this text live on the left to preview and export.

Sincerely,
Elena Vance`;

export default function CoverLetterStudioView() {
  const { result, coverLetterDraft, setCoverLetterDraft, resetCoverLetterDraft } = useAnalysis();
  const [downloading, setDownloading] = useState(false);
  const [zoom, setZoom] = useState(0.8);
  const [exportError, setExportError] = useState('');

  const activeLetter = coverLetterDraft || FALLBACK_LETTER;

  const handleExport = async (method) => {
    setDownloading(true);
    setExportError('');
    const filename = 'Skillify_Cover_Letter';
    try {
      if (method === 'pdf') {
        await exportToPDF({ filename: `${filename}.pdf`, elementId: 'cover-letter-content' });
      } else {
        exportViaPrint('cover-letter-content', `${filename}.pdf`);
      }
    } catch (err) {
      setExportError(err.message || 'Could not export cover letter.');
    } finally {
      setTimeout(() => setDownloading(false), 600);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-surface border border-border rounded-xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-sheet">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-subtle flex items-center justify-center text-[#151514] shrink-0">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[#151514]">
              Tailored Cover Letter Studio
            </h2>
            <p className="text-xs text-ink-secondary">
              Refine wording inline and export on an executive 1-inch margin letter sheet.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center rounded-md border border-border bg-canvas p-0.5 text-xs font-mono">
            {[0.7, 0.8, 0.92].map((scale) => (
              <button
                key={scale}
                type="button"
                onClick={() => setZoom(scale)}
                className={`px-2.5 py-1 rounded transition-colors ${
                  zoom === scale ? 'bg-obsidian text-[#EBE9E5]' : 'text-ink-secondary'
                }`}
              >
                {Math.round(scale * 100)}%
              </button>
            ))}
          </div>

          {result && (
            <button
              type="button"
              onClick={resetCoverLetterDraft}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-border bg-surface text-xs font-medium text-ink-secondary hover:text-[#151514]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset AI Draft</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => handleExport('print')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-border bg-surface text-xs font-medium text-[#151514] hover:bg-subtle"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print</span>
          </button>

          <Motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleExport('pdf')}
            disabled={downloading}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-obsidian text-[#EBE9E5] text-xs font-medium hover:bg-[#2A2927] disabled:opacity-50"
          >
            {downloading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Download className="w-3.5 h-3.5 text-[#C8B9A6]" />
            )}
            <span>{downloading ? 'Exporting...' : 'Export PDF'}</span>
          </Motion.button>
        </div>
      </div>

      {exportError && (
        <div className="p-3 rounded-lg border border-[#932F2F]/30 bg-[#932F2F]/5 text-xs text-status-fail">
          {exportError}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 bg-surface border border-border rounded-xl overflow-hidden shadow-sheet">
          <div className="px-4 py-3 bg-subtle/60 border-b border-border flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#151514]">
              Letter Source
            </span>
            <span className="font-mono text-[11px] text-ink-muted tabular-nums">
              {activeLetter.split(/\s+/).filter(Boolean).length} words
            </span>
          </div>
          <textarea
            value={activeLetter}
            onChange={(e) => setCoverLetterDraft(e.target.value)}
            aria-label="Cover letter editor"
            className="w-full min-h-[620px] p-5 font-sans text-sm leading-relaxed text-[#151514] bg-surface focus:outline-none resize-y"
          />
        </div>

        <div className="lg:col-span-7 bg-subtle/60 border border-border rounded-xl p-4 sm:p-6 overflow-x-auto custom-scrollbar">
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="font-mono text-[11px] uppercase tracking-wider text-ink-secondary">
              Business Letter Preview · US Letter
            </span>
            <span className="font-mono text-[11px] text-[#7F6D54]">1.0 in Margins</span>
          </div>
          <div className="flex justify-center py-2">
            <Motion.div
              animate={{ scale: zoom }}
              transition={{ type: 'spring', stiffness: 260, damping: 26 }}
              style={{
                transformOrigin: 'top center',
                marginBottom: `${(zoom - 1) * 1050}px`,
              }}
            >
              <Tilt3DCard maxTilt={3.5} scaleOnHover={1.008} glareOpacity={0.14}>
                <CoverLetterPreview data={activeLetter} className="shadow-sheet-lg" />
              </Tilt3DCard>
            </Motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
