import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BarChart2, Briefcase, Target, FileText, Send } from 'lucide-react';
import Tilt3DCard from '../motion/Tilt3DCard';
import { RevealBlock, StaggerGrid, StaggerItem } from '../motion/MotionPrimitives';

const MODULES = [
  {
    index: '01',
    route: '/workspace/scoring',
    icon: BarChart2,
    tag: 'Diagnostic Telemetry',
    title: 'CV Scoring & Evidence Audit',
    description:
      'Inspect exactly where points are won or lost across Must-Have skills, Nice-to-Have skills, tenure alignment, and format hygiene—complete with verbatim evidence quotes and rewrite comparisons.',
    bullets: [
      'Must-have vs. nice-to-have proven/listed/missing matrix',
      'Severity-ranked weaknesses with concrete rewrite examples',
      'Integrity caps & quick-win score projections',
    ],
    previewLabel: 'Audit Snapshot',
    previewRows: [
      { left: 'Python / FastAPI', right: 'PROVEN' },
      { left: 'PostgreSQL Tuning', right: 'PROVEN' },
      { left: 'Kubernetes', right: 'MISSING' },
    ],
  },
  {
    index: '02',
    route: '/workspace/resume',
    icon: Briefcase,
    tag: 'Split-Pane Authoring',
    title: 'Harvard Format Resume Studio',
    description:
      'Edit your tailored Markdown resume side-by-side against a print-faithful Harvard Business School sheet. Refine bullet phrasing live, then export as clean ATS-parseable PDF, Print, or Word DOCX.',
    bullets: [
      'Single-column HBS serif layout built for zero parser loss',
      'Live split-screen Markdown editor with instant paper preview',
      'One-click Print, PDF, and structured DOCX download',
    ],
    previewLabel: 'HBS Sheet Layout',
    previewRows: [
      { left: 'Margins & Hierarchy', right: '0.75 in' },
      { left: 'Export Targets', right: 'PDF · DOCX' },
      { left: 'Section Standard', right: 'ATS Clean' },
    ],
  },
  {
    index: '03',
    route: '/workspace/roadmap',
    icon: Target,
    tag: 'Targeted Upskilling',
    title: 'Skill Gap & Project Roadmap',
    description:
      'Every missing requirement triggers a tailored action plan: why the job description expects it, an estimated week-by-week timeline, a concrete portfolio build, and proof to show recruiters.',
    bullets: [
      'Focused on verified missing skills from the target JD',
      'Practical portfolio project ideas instead of generic courses',
      'Recruiter-ready proof checklist for GitHub and resume bullets',
    ],
    previewLabel: 'Action Plan Sample',
    previewRows: [
      { left: 'Kubernetes Deploy', right: '~2 Weeks' },
      { left: 'Helm + Health Probes', right: 'Portfolio' },
      { left: 'Recruiter Proof', right: 'GitHub + CV' },
    ],
  },
  {
    index: '04',
    route: '/workspace/cover-letter',
    icon: FileText,
    tag: 'Executive Correspondence',
    title: 'Tailored Cover Letter Studio',
    description:
      'Synthesizes your proven accomplishments against the company’s role requirements into a clean business letter you can edit inline and export without awkward template placeholders.',
    bullets: [
      'Traditional business-letter typography and spacing',
      'Grounded strictly in verified resume achievements',
      'Live text refinement with PDF and print-ready output',
    ],
    previewLabel: 'Correspondence Spec',
    previewRows: [
      { left: 'Format', right: '1.0 in Letter' },
      { left: 'Tone', right: 'Executive' },
      { left: 'Verification', right: 'Evidence Only' },
    ],
  },
  {
    index: '05',
    route: '/workspace/outreach',
    icon: Send,
    tag: 'Hiring Manager Reach-Outs',
    title: 'Cold Email & LinkedIn DM Studio',
    description:
      'Drafts two distinct outreach tracks—an Executive Cold Email and a concise LinkedIn Direct Message—with live character counts and one-click clipboard copy.',
    bullets: [
      'Dual tone variants: Executive Professional & Direct Creative',
      'Calibrated length for high-response LinkedIn DMs',
      'Inline editing with instant copy confirmation',
    ],
    previewLabel: 'Outreach Channels',
    previewRows: [
      { left: 'Executive Email', right: '~145 words' },
      { left: 'LinkedIn DM', right: '~380 chars' },
      { left: 'Personalization', right: 'Role-Matched' },
    ],
  },
];

export default function SuiteSpreads() {
  return (
    <section className="py-20 md:py-28 border-b border-border bg-surface">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-8 border-b border-border">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass">
              The Five-Module Suite
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-medium tracking-[-0.035em] text-[#151514] leading-[1.06]">
              Dedicated views, not a{' '}
              <em className="font-serif italic font-normal tracking-[-0.02em]">
                crowded single box.
              </em>
            </h2>
          </div>
          <Link
            to="/workspace/scoring"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#151514] border-b border-[#151514]/40 pb-0.5 hover:border-[#151514] transition-colors self-start md:self-auto"
          >
            <span>Enter Intelligence Studio</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </RevealBlock>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MODULES.map((mod, idx) => {
            const Icon = mod.icon;
            return (
              <StaggerItem key={mod.index} className={idx === 0 ? 'lg:col-span-2' : ''}>
                <Tilt3DCard
                  maxTilt={5}
                  scaleOnHover={1.015}
                  glareOpacity={0.14}
                  className="h-full"
                >
                  <div className="group h-full flex flex-col justify-between bg-canvas/75 border border-border rounded-xl p-7 hover:bg-surface hover:shadow-sheet-lg transition-all">
                    <div className="space-y-5">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 font-mono text-xs text-brass">
                          <span>{mod.index}</span>
                          <span className="text-ink-muted">/ {mod.tag}</span>
                        </span>
                        <div className="w-9 h-9 rounded-lg border border-border bg-surface flex items-center justify-center text-[#151514] group-hover:border-[#151514]/40 transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                      </div>

                      <div>
                        <h3 className="font-display text-2xl font-medium text-[#151514] tracking-[-0.025em]">
                          {mod.title}
                        </h3>
                        <p className="text-sm text-ink-secondary leading-relaxed mt-2.5">
                          {mod.description}
                        </p>
                      </div>

                      <ul className="space-y-2 pt-1">
                        {mod.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="text-xs text-ink-secondary flex items-start gap-2"
                          >
                            <span className="mt-1.5 w-1 h-1 rounded-full bg-[#151514]/55 shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 pt-5 border-t border-border space-y-4">
                      <div
                        style={{ transform: 'translateZ(20px)' }}
                        className="bg-surface border border-border rounded-lg p-3.5 space-y-2 shadow-sm"
                      >
                        <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                          {mod.previewLabel}
                        </p>
                        {mod.previewRows.map((row) => (
                          <div
                            key={row.left}
                            className="flex items-center justify-between text-xs border-t border-border/60 pt-1.5 first:border-t-0 first:pt-0"
                          >
                            <span className="text-[#151514] font-medium">{row.left}</span>
                            <span className="font-mono text-[11px] text-ink-secondary">
                              {row.right}
                            </span>
                          </div>
                        ))}
                      </div>

                      <Link
                        to={mod.route}
                        className="inline-flex items-center justify-between w-full text-xs font-semibold uppercase tracking-wider text-[#151514] group-hover:opacity-75 transition-opacity"
                      >
                        <span>Open {mod.title}</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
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
