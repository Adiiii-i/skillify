import React, { useState } from 'react';
import { Copy, Check, Send, RotateCcw } from 'lucide-react';
import { motion as Motion } from 'framer-motion';
import { useAnalysis } from '../../context/AnalysisContext';
import Tilt3DCard from '../../components/motion/Tilt3DCard';

const SAMPLE_PRO = `Subject: Senior Backend Engineer Application — Relevant Distributed API Track Record

Hello [Hiring Manager Name],

I noticed your team is scaling high-throughput backend infrastructure and wanted to share my background directly. Over the last five years—most recently at FinLedger Systems—I architected FastAPI services handling 1,800 RPS at p99 < 42ms and cut PostgreSQL settlement latency by 62%.

I attached my resume for the Senior Backend Engineer role and would welcome a brief conversation regarding how my API and database reliability experience maps to your roadmap.

Best regards,
[Your Name]`;

const SAMPLE_CREATIVE = `Hi [Name] — saw you're hiring for the Backend Engineer role. I recently scaled FastAPI + PostgreSQL pipelines to 45M+ monthly requests (p99 < 42ms) and shipped an open-source Redis rate limiter. Would love to share a quick note on how that maps to your stack if you're open to connecting.`;

export default function OutreachStudioView() {
  const {
    result,
    outreachProDraft,
    setOutreachProDraft,
    outreachCreativeDraft,
    setOutreachCreativeDraft,
    resetOutreachDrafts,
  } = useAnalysis();

  const [copiedKey, setCopiedKey] = useState(null);

  const proText = outreachProDraft || SAMPLE_PRO;
  const creativeText = outreachCreativeDraft || SAMPLE_CREATIVE;

  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch (err) {
      console.error('Copy failed:', err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-surface border border-border rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sheet">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-subtle flex items-center justify-center text-[#151514] shrink-0">
            <Send className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[#151514]">
              Hiring Manager &amp; Recruiter Outreach Studio
            </h2>
            <p className="text-xs text-ink-secondary">
              {result
                ? 'Two tailored reach-out tracks synthesized from your strongest proven evidence.'
                : 'Previewing specimen outreach templates. Run an audit to generate personalized drafts.'}
            </p>
          </div>
        </div>

        {result && (
          <button
            type="button"
            onClick={resetOutreachDrafts}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-border bg-surface text-xs font-medium text-ink-secondary hover:text-[#151514] self-start sm:self-auto"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Drafts</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Executive Cold Email */}
        <Tilt3DCard maxTilt={3.5} glareOpacity={0.12}>
          <div className="bg-surface border border-border rounded-xl overflow-hidden shadow-sheet flex flex-col h-full">
            <div className="px-5 py-4 bg-subtle/60 border-b border-border flex items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#7F6D54]">
                  Variant A · Executive Email
                </p>
                <h3 className="text-sm font-semibold text-[#151514]">
                  Direct Hiring Manager Reach-Out
                </h3>
              </div>
              <Motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => handleCopy('pro', proText)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-surface text-xs font-medium text-[#151514] hover:border-[#7F6D54]"
              >
                {copiedKey === 'pro' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-status-pass" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </Motion.button>
            </div>

            <textarea
              value={proText}
              onChange={(e) => setOutreachProDraft(e.target.value)}
              aria-label="Executive cold email draft"
              className="w-full min-h-[320px] p-5 text-sm leading-relaxed text-[#151514] bg-surface focus:outline-none resize-y flex-1"
            />

            <div className="px-5 py-3 border-t border-border bg-canvas/40 flex items-center justify-between font-mono text-[11px] text-ink-muted tabular-nums">
              <span>{proText.split(/\s+/).filter(Boolean).length} words</span>
              <span>{proText.length} characters</span>
            </div>
          </div>
        </Tilt3DCard>

        {/* Direct LinkedIn / Creative DM */}
        <Tilt3DCard maxTilt={3.5} glareOpacity={0.12}>
          <div className="bg-surface border border-border rounded-xl overflow-hidden shadow-sheet flex flex-col h-full">
            <div className="px-5 py-4 bg-subtle/60 border-b border-border flex items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#7F6D54]">
                  Variant B · Concise DM
                </p>
                <h3 className="text-sm font-semibold text-[#151514]">
                  LinkedIn / Recruiter Note
                </h3>
              </div>
              <Motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => handleCopy('creative', creativeText)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-surface text-xs font-medium text-[#151514] hover:border-[#7F6D54]"
              >
                {copiedKey === 'creative' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-status-pass" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </Motion.button>
            </div>

            <textarea
              value={creativeText}
              onChange={(e) => setOutreachCreativeDraft(e.target.value)}
              aria-label="Direct LinkedIn outreach draft"
              className="w-full min-h-[320px] p-5 text-sm leading-relaxed text-[#151514] bg-surface focus:outline-none resize-y flex-1"
            />

            <div className="px-5 py-3 border-t border-border bg-canvas/40 flex items-center justify-between font-mono text-[11px] text-ink-muted tabular-nums">
              <span>{creativeText.split(/\s+/).filter(Boolean).length} words</span>
              <span>{creativeText.length} chars (LinkedIn invite limit: 300)</span>
            </div>
          </div>
        </Tilt3DCard>
      </div>
    </div>
  );
}
