import React from 'react';
import { Link } from 'react-router-dom';
import BrandMark from './BrandMark';

export default function Footer() {
  return (
    <footer className="bg-[#151514] text-[#EBE9E5] border-t border-white/10">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          <div className="md:col-span-5 space-y-5">
            <BrandMark inverted />
            <p className="text-sm text-[#EBE9E5]/70 max-w-sm leading-relaxed">
              Deterministic ATS structural auditing, canonical skill gap verification, and
              editorial career document synthesis built with precision engineering and craft.
            </p>
            <p className="font-mono text-xs text-[#EBE9E5]/55 tracking-wider uppercase">
              Engine v2.0 · Deterministic Rubric + Evidence Guards
            </p>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#EBE9E5]/50">
              Studio
            </h3>
            <ul className="space-y-2.5 text-sm text-[#EBE9E5]/80">
              <li>
                <Link to="/workspace/scoring" className="hover:text-white transition-colors">
                  ATS Audit
                </Link>
              </li>
              <li>
                <Link to="/workspace/resume" className="hover:text-white transition-colors">
                  Resume Builder
                </Link>
              </li>
              <li>
                <Link to="/workspace/roadmap" className="hover:text-white transition-colors">
                  Skill Gap Roadmap
                </Link>
              </li>
              <li>
                <Link to="/workspace/cover-letter" className="hover:text-white transition-colors">
                  Cover Letter
                </Link>
              </li>
              <li>
                <Link to="/workspace/outreach" className="hover:text-white transition-colors">
                  Outreach Studio
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#EBE9E5]/50">
              Platform
            </h3>
            <ul className="space-y-2.5 text-sm text-[#EBE9E5]/80">
              <li>
                <Link to="/templates" className="hover:text-white transition-colors">
                  Templates &amp; Benchmarks
                </Link>
              </li>
              <li>
                <Link to="/history" className="hover:text-white transition-colors">
                  Analysis Archive
                </Link>
              </li>
              <li>
                <Link to="/methodology" className="hover:text-white transition-colors">
                  Scoring Methodology
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#EBE9E5]/50">
              Disclosures
            </h3>
            <ul className="space-y-2.5 text-sm text-[#EBE9E5]/80">
              <li>
                <Link to="/legal/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/legal/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#EBE9E5]/55">
          <p>Skillify® — Engineered by Aadi (@Adiiii-i)</p>
          <p className="font-mono">PDF Structural Audit · HBS Format · DOCX / Print Export</p>
        </div>
      </div>
    </footer>
  );
}
