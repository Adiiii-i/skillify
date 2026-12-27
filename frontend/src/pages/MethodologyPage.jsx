import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Obsidian3DLattice from '../components/motion/Obsidian3DLattice';
import Tilt3DCard from '../components/motion/Tilt3DCard';
import { RevealBlock, StaggerGrid, StaggerItem } from '../components/motion/MotionPrimitives';

const RUBRIC_WEIGHTS = [
  {
    component: 'Must-Have Skills',
    max: '35 pts',
    rule: 'Full credit per skill when proven inside work experience or projects; 50% credit when listed only in a Skills header.',
  },
  {
    component: 'Experience Tenure',
    max: '30 pts',
    rule: 'Compares extracted timeline months against target JD experience; full points when ratio >= 1.0, scaled proportionally above 0.5.',
  },
  {
    component: 'Format & Hygiene',
    max: '20 pts',
    rule: 'Deducts 5 points each for missing email or missing phone number alongside structural PDF layout inspection.',
  },
  {
    component: 'Nice-to-Have Skills',
    max: '15 pts',
    rule: 'Normalized through SkillTaxonomy canonical aliases with the same proven (100%) vs. listed (50%) evidence hierarchy.',
  },
];

const PDF_CHECKS = [
  'File size threshold check (< 5 MB)',
  'Experience-calibrated page count validation',
  'Extractable text threshold check to flag scanned image PDFs',
  'Single-column x0 bucket & horizontal gap detection',
  'Embedded table detection via pdfplumber',
  'Image & text-in-graphic count audit',
  'Top 3.5% header and bottom 3.5% footer margin safety check',
  'Hidden white-text and sub-4pt font keyword-stuffing detection',
  'Standard section heading verification (Summary, Experience, Education, Skills)',
];

export default function MethodologyPage() {
  return (
    <div className="bg-canvas min-h-screen py-14 md:py-20">
      <div className="max-w-[1100px] mx-auto px-5 sm:px-8 space-y-16">
        <RevealBlock className="space-y-4 border-b border-border pb-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#7F6D54]">
            Methodology · Engine v2.0
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-medium tracking-[-0.035em] text-[#151514] leading-[1.06]">
            Deterministic Scoring &amp;{' '}
            <em className="font-serif italic font-normal tracking-[-0.02em]">
              Evidence Verification
            </em>
          </h1>
          <p className="text-base text-ink-secondary max-w-2xl leading-relaxed">
            Skillify treats an LLM as a structured entity extractor and prose writer—never as an
            arbitrary score generator. Every number in your audit comes from deterministic Python
            rules in <code className="font-mono text-xs bg-subtle px-1.5 py-0.5 rounded">scoring.py</code>{' '}
            and{' '}
            <code className="font-mono text-xs bg-subtle px-1.5 py-0.5 rounded">pdf_inspect.py</code>.
          </p>
        </RevealBlock>

        {/* 100-Point Rubric */}
        <RevealBlock className="space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#151514]">
            1. The 100-Point Scoring Rubric
          </h2>
          <Tilt3DCard maxTilt={2.5} glareOpacity={0.1}>
            <div className="bg-surface border border-border rounded-xl overflow-hidden shadow-sheet divide-y divide-border">
              {RUBRIC_WEIGHTS.map((row) => (
                <div
                  key={row.component}
                  className="p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
                >
                  <div className="md:col-span-4 flex items-center justify-between md:block">
                    <h3 className="text-base font-semibold text-[#151514]">{row.component}</h3>
                    <span className="font-mono text-sm font-semibold text-[#7F6D54] md:mt-1 md:block">
                      {row.max}
                    </span>
                  </div>
                  <p className="md:col-span-8 text-sm text-ink-secondary leading-relaxed">
                    {row.rule}
                  </p>
                </div>
              ))}
            </div>
          </Tilt3DCard>
        </RevealBlock>

        {/* PDF Structural Inspection */}
        <section className="space-y-6">
          <RevealBlock>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#151514]">
              2. Coordinate-Level PDF Layout Inspection
            </h2>
            <p className="text-sm text-ink-secondary leading-relaxed max-w-2xl mt-2">
              Using <code className="font-mono text-xs bg-subtle px-1.5 py-0.5 rounded">pdfplumber</code>,
              Skillify inspects bounding boxes, color attributes, and text geometry before running
              analysis:
            </p>
          </RevealBlock>
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {PDF_CHECKS.map((chk) => (
              <StaggerItem key={chk}>
                <div className="p-4 rounded-xl border border-border bg-surface flex items-start gap-3 h-full hover:border-[#7F6D54]/50 transition-colors">
                  <CheckCircle2 className="w-4 h-4 text-status-pass shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-[#151514]">{chk}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </section>

        {/* Evidence Guards with 3D WebGL Backdrop */}
        <RevealBlock>
          <section className="relative bg-obsidian text-[#EBE9E5] rounded-2xl p-8 sm:p-10 space-y-4 overflow-hidden shadow-sheet-lg">
            <Obsidian3DLattice />
            <div className="relative z-10 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C8B9A6]">
                3. Hallucination Guards
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                No fabricated skills. Every claim verified against extracted text.
              </h2>
              <p className="text-sm text-[#EBE9E5]/75 leading-relaxed max-w-2xl">
                Generated strengths and weaknesses pass through programmatic filters in{' '}
                <code className="font-mono text-xs bg-white/10 px-1.5 py-0.5 rounded">explain.py</code>{' '}
                to verify evidence quotes against your extracted resume text, and gap action plans
                are strictly scoped to verified missing requirements from the target job description.
              </p>
              <div className="pt-2">
                <Link
                  to="/workspace/scoring"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#EBE9E5] text-[#151514] text-xs font-semibold hover:bg-white transition-colors"
                >
                  <span>Test Your Resume Against the Rubric</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </section>
        </RevealBlock>
      </div>
    </div>
  );
}
