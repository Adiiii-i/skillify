import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion as Motion } from 'framer-motion';
import HeroSection from '../components/landing/HeroSection';
import MetricsStrip from '../components/landing/MetricsStrip';
import SpecimenShowcase from '../components/landing/SpecimenShowcase';
import PipelineShowcase from '../components/landing/PipelineShowcase';
import SuiteSpreads from '../components/landing/SuiteSpreads';
import ObsidianDiagnosticsBand from '../components/landing/ObsidianDiagnosticsBand';
import DocumentShowcase from '../components/landing/DocumentShowcase';
import FaqSection from '../components/landing/FaqSection';
import Tilt3DCard from '../components/motion/Tilt3DCard';
import { RevealBlock } from '../components/motion/MotionPrimitives';

export default function LandingPage() {
  return (
    <div>
      <HeroSection />
      <MetricsStrip />
      <SpecimenShowcase />
      <PipelineShowcase />
      <SuiteSpreads />
      <ObsidianDiagnosticsBand />
      <DocumentShowcase />
      <FaqSection />

      {/* Closing 3D Elevated CTA */}
      <section className="py-20 md:py-24 bg-canvas">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <RevealBlock>
            <Tilt3DCard maxTilt={3.5} glareOpacity={0.14}>
              <div className="bg-surface border border-border rounded-2xl p-10 md:p-16 shadow-sheet-lg flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="max-w-2xl space-y-3">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass">
                    Ready to Audit
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-[-0.035em] text-[#151514] leading-[1.08]">
                    Benchmark your resume against your{' '}
                    <em className="font-serif italic font-normal tracking-[-0.02em]">
                      next target role.
                    </em>
                  </h2>
                  <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                    Upload a PDF resume or test with a curated role profile in seconds—complete
                    with ATS diagnostics, Harvard resume rewriting, gap roadmaps, and outreach
                    drafts.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <Motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                    <Link
                      to="/workspace/scoring"
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#151514] text-[#EBE9E5] text-sm font-medium hover:opacity-90 transition-opacity shadow-sm"
                    >
                      <span>Open Analysis Studio</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Motion.div>
                  <Motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                    <Link
                      to="/history"
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#151514]/25 bg-canvas text-sm font-medium text-[#151514] hover:border-[#151514] transition-colors"
                    >
                      <span>View Saved Audits</span>
                    </Link>
                  </Motion.div>
                </div>
              </div>
            </Tilt3DCard>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}
