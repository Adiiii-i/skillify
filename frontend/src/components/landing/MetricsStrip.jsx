import React from 'react';
import { motion as Motion } from 'framer-motion';
import { StaggerGrid, StaggerItem } from '../motion/MotionPrimitives';

const METRICS = [
  {
    figure: '35 / 15 / 30 / 20',
    label: 'Deterministic Weights',
    detail: 'Must-have skills, nice-to-have skills, experience alignment, and format hygiene.',
  },
  {
    figure: '7 Structural Audits',
    label: 'PDF Layout Inspection',
    detail: 'Detects multi-column parsing traps, tables, hidden white text, and margin loss.',
  },
  {
    figure: 'Proven vs. Listed',
    label: 'Canonical Evidence Check',
    detail: 'Separates skills backed by work bullets from keywords stuffed into a footer list.',
  },
  {
    figure: '5 Studio Outputs',
    label: 'Single-Pass Synthesis',
    detail: 'Audit telemetry, HBS resume, skill roadmap, cover letter, and hiring outreach.',
  },
];

export default function MetricsStrip() {
  return (
    <section className="border-y border-border bg-surface">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border">
          {METRICS.map((item) => (
            <StaggerItem key={item.label}>
              <Motion.div
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
                className="py-8 sm:px-6 first:sm:pl-0 last:sm:pr-0 space-y-2 h-full"
              >
                <p className="font-mono text-sm font-semibold text-brass tabular-nums">
                  {item.figure}
                </p>
                <h2 className="text-sm font-semibold text-[#151514] tracking-[-0.01em] uppercase">
                  {item.label}
                </h2>
                <p className="text-xs text-ink-secondary leading-relaxed">{item.detail}</p>
              </Motion.div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
