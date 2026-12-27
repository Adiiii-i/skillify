import React, { useState } from 'react';
import { Download, Printer, FileText, RotateCcw, Loader2, Briefcase } from 'lucide-react';
import { motion as Motion } from 'framer-motion';
import { useAnalysis } from '../../context/AnalysisContext';
import ResumePreview from '../../components/ResumePreview';
import Tilt3DCard from '../../components/motion/Tilt3DCard';
import { exportToPDF, exportViaPrint, exportToDocx } from '../../utils/pdfExport';

const DEFAULT_FALLBACK_MARKDOWN = `# YOUR NAME
City, State | (555) 000-0000 | email@example.com

## PROFESSIONAL SUMMARY
Run an audit in the Studio or edit this Markdown directly to preview and export a Harvard Business School format resume.

## PROFESSIONAL EXPERIENCE
### Senior Software Engineer
**Company Name** | Jan 2022 — Present
- Architected scalable backend services reducing p99 latency by 40%.
- Led technical design and automated CI/CD releases across core product teams.

## EDUCATION
### B.S. in Computer Science
**University Name** | 2016 — 2020

## SKILLS
**Languages & Core:** Python, TypeScript, React, PostgreSQL, Docker, AWS`;

export default function ResumeStudioView() {
  const { result, resumeDraft, setResumeDraft, resetResumeDraft } = useAnalysis();
  const [downloading, setDownloading] = useState(false);
  const [zoom, setZoom] = useState(0.82);
  const [exportError, setExportError] = useState('');

  const activeContent = resumeDraft || DEFAULT_FALLBACK_MARKDOWN;

  const handleExport = async (method) => {
    setDownloading(true);
    setExportError('');
    const filename = 'Skillify_Tailored_Resume';
    try {
      if (method === 'pdf') {
        await exportToPDF({ filename: `${filename}.pdf`, elementId: 'resume-content' });
      } else if (method === 'print') {
        exportViaPrint('resume-content', `${filename}.pdf`);
      } else if (method === 'docx') {
        await exportToDocx(activeContent, `${filename}.docx`);
      }
    } catch (err) {
      setExportError(err.message || 'Export failed. Try Print for native browser PDF output.');
    } finally {
      setTimeout(() => setDownloading(false), 600);
    }
  };

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="bg-surface border border-border rounded-xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-sheet">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-subtle flex items-center justify-center text-[#151514] shrink-0">
            <Briefcase className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[#151514]">
              Harvard Format Resume Studio
            </h2>
            <p className="text-xs text-ink-secondary">
              {result
                ? 'Edit your tailored Markdown on the left and verify the single-column HBS print sheet on the right.'
                : 'Previewing specimen template. Run an audit above to generate a tailored resume from your PDF.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Scale */}
          <div className="inline-flex items-center rounded-md border border-border bg-canvas p-0.5 text-xs font-mono">
            {[0.7, 0.82, 0.95].map((scale) => (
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
              onClick={resetResumeDraft}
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

          <button
            type="button"
            onClick={() => handleExport('docx')}
            disabled={downloading}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-border bg-surface text-xs font-medium text-[#151514] hover:bg-subtle disabled:opacity-50"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>DOCX</span>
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

      {/* Split Pane Editor + 3D Paper Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 bg-surface border border-border rounded-xl overflow-hidden shadow-sheet">
          <div className="px-4 py-3 bg-subtle/60 border-b border-border flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#151514]">
              Markdown Source
            </span>
            <span className="font-mono text-[11px] text-ink-muted tabular-nums">
              {activeContent.split(/\s+/).filter(Boolean).length} words
            </span>
          </div>
          <textarea
            value={activeContent}
            onChange={(e) => setResumeDraft(e.target.value)}
            aria-label="Tailored resume markdown editor"
            className="w-full min-h-[680px] p-5 font-mono text-xs leading-relaxed text-[#151514] bg-surface focus:outline-none resize-y"
          />
        </div>

        <div className="lg:col-span-7 bg-subtle/60 border border-border rounded-xl p-4 sm:p-6 overflow-x-auto custom-scrollbar">
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="font-mono text-[11px] uppercase tracking-wider text-ink-secondary">
              Paper Preview · US Letter (8.5 × 11 in)
            </span>
            <span className="font-mono text-[11px] text-status-pass">Single-Column ATS Safe</span>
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
                <ResumePreview data={activeContent} className="shadow-sheet-lg" />
              </Tilt3DCard>
            </Motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
