import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Columns, FileWarning, EyeOff, ShieldAlert } from 'lucide-react';
import Obsidian3DLattice from '../motion/Obsidian3DLattice';
import Tilt3DCard from '../motion/Tilt3DCard';
import { RevealBlock, StaggerGrid, StaggerItem } from '../motion/MotionPrimitives';

const TRAPS = [
  {
    icon: Columns,
    code: 'CHECK · single_column',
    title: 'Multi-Column Reading Scrambles',
    detail:
      'Sidebars and two-column designer templates frequently interleave dates and skills across unrelated lines in older ATS parsers. Skillify flags horizontal column buckets automatically.',
  },
  {
    icon: FileWarning,
    code: 'CHECK · no_header_footer',
    title: 'Margin Contact Stripping',
    detail:
      'Placing your email or phone inside top 3.5% headers or bottom footers can cause parsers to drop contact metadata entirely—triggering automatic hygiene deductions.',
  },
  {
    icon: EyeOff,
    code: 'CHECK · hidden_text',
    title: 'White-Text & Micro-Font Penalties',
    detail:
      'Font sizes under 4pt or white-on-white keyword blocks trigger severe spam caps. Our inspector scans PDF word attributes directly to surface hidden-text flags.',
  },
  {
    icon: ShieldAlert,
    code: 'CHECK · proven_vs_listed',
    title: 'Unbacked Skills Sections',
    detail:
      'Listing 30 buzzwords in a Skills block without demonstrating them in experience or projects only earns half credit in our canonical rubric—never full credit.',
  },
];

export default function ObsidianDiagnosticsBand() {
  return (
    <section className="relative bg-[#151514] text-[#EBE9E5] py-20 md:py-28 border-b border-white/10 overflow-hidden">
      <Obsidian3DLattice />

      <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8">
        <RevealBlock className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-14">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C8B9A6]">
              Failure Analysis
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[48px] font-medium tracking-[-0.035em] leading-[1.05]">
              Why qualified engineers fail{' '}
              <em className="font-serif italic font-normal tracking-[-0.02em]">
                silent ATS filters.
              </em>
            </h2>
          </div>
          <div className="lg:col-span-5 space-y-5 lg:pt-2">
            <p className="text-sm sm:text-base text-[#EBE9E5]/75 leading-relaxed">
              Visual resume builders prioritize aesthetics over machine legibility. Skillify runs
              coordinate-level PDF diagnostics so structural bugs never silently discard your
              application.
            </p>
            <Link
              to="/methodology"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#C8B9A6] hover:text-white transition-colors"
            >
              <span>Read Full Scoring Methodology</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </RevealBlock>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TRAPS.map((trap) => {
            const Icon = trap.icon;
            return (
              <StaggerItem key={trap.code}>
                <Tilt3DCard maxTilt={5.5} glareOpacity={0.1} scaleOnHover={1.015}>
                  <div className="p-7 rounded-xl border border-white/15 bg-[#1B1A18]/85 backdrop-blur-md hover:border-[#C8B9A6]/45 transition-colors space-y-4 shadow-2xl">
                    <div
                      style={{ transform: 'translateZ(18px)' }}
                      className="flex items-center justify-between"
                    >
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#C8B9A6]">
                        {trap.code}
                      </span>
                      <Icon className="w-4 h-4 text-[#EBE9E5]/70" />
                    </div>
                    <h3 className="text-lg font-medium tracking-[-0.015em] text-[#EBE9E5]">
                      {trap.title}
                    </h3>
                    <p className="text-sm text-[#EBE9E5]/70 leading-relaxed">{trap.detail}</p>
                  </div>
                </Tilt3DCard>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
