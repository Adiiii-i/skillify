import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { RevealBlock } from '../motion/MotionPrimitives';
import { EDITORIAL_EASE } from '../motion/motionConfig';

const FAQS = [
  {
    q: 'Why does Skillify use a deterministic score instead of pure LLM scoring?',
    a: 'Asking an LLM to guess a score out of 100 produces inconsistent results across runs. Skillify extracts structured entities first, then computes your score deterministically across 4 fixed weights (35 Must-Have, 15 Nice-to-Have, 30 Experience, 20 Format & Hygiene) with explicit integrity caps.',
  },
  {
    q: 'What is the difference between a "Proven" and "Listed" skill?',
    a: 'A skill marked Proven appears inside actual work experience or project descriptions—showing how you applied it. A skill marked Listed appears only in a standalone skills header, earning half credit until backed by concrete bullet evidence.',
  },
  {
    q: 'Why are uploads restricted to PDF?',
    a: 'Our layout engine uses pdfplumber to examine real page coordinates, column gaps, tables, margin boundaries, and white-text keyword stuffing—checks that depend on rendered PDF layout geometry. Once audited, you can export your tailored resume as PDF, Print, or DOCX.',
  },
  {
    q: 'How is my analysis history stored?',
    a: 'Completed analyses are persisted in a local SQLite database inside the backend service so you can reopen past scores, compare tailored iterations, or permanently delete any record from the History archive.',
  },
];

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="py-20 md:py-24 bg-surface border-b border-border">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <RevealBlock className="lg:col-span-4 space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass">
              Transparency
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.035em] text-[#151514] leading-[1.08]">
              Questions on scoring &amp;{' '}
              <em className="font-serif italic font-normal tracking-[-0.02em]">architecture.</em>
            </h2>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Clear answers on how Skillify inspects documents, prevents hallucinations, and stores
              session outputs.
            </p>
          </RevealBlock>

          <div className="lg:col-span-8 divide-y divide-border border-y border-border">
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.q} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-6 text-left group"
                  >
                    <span className="text-base font-medium tracking-[-0.01em] text-[#151514] group-hover:opacity-75 transition-opacity">
                      {item.q}
                    </span>
                    <Motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                      className="w-7 h-7 rounded-full border border-border flex items-center justify-center shrink-0 text-[#151514]"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </Motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <Motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="mt-3 text-sm text-ink-secondary leading-relaxed pr-10">
                          {item.a}
                        </p>
                      </Motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
