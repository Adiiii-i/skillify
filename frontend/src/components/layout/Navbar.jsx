import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { motion as Motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import BrandMark from './BrandMark';
import { useAnalysis } from '../../context/AnalysisContext';
import { EDITORIAL_EASE } from '../motion/motionConfig';

const NAV_LINKS = [
  { to: '/', label: 'Overview', exact: true },
  { to: '/workspace/scoring', label: 'Studio', matchPrefix: '/workspace' },
  { to: '/templates', label: 'Templates' },
  { to: '/history', label: 'History' },
  { to: '/methodology', label: 'Methodology' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { result } = useAnalysis();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  const isLinkActive = (item) => {
    if (item.exact) return location.pathname === item.to;
    if (item.matchPrefix) return location.pathname.startsWith(item.matchPrefix);
    return location.pathname.startsWith(item.to);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#EBE9E5]/90 backdrop-blur-md border-b border-[#151514]/10 text-[#151514]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-6">
        <Link to="/" className="shrink-0 focus:outline-none">
          <Motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
            <BrandMark />
          </Motion.div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {NAV_LINKS.map((item) => {
            const active = isLinkActive(item);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={`relative py-2 text-[13.5px] font-medium tracking-[-0.005em] transition-opacity ${
                  active ? 'text-[#151514] opacity-100' : 'text-[#151514] opacity-65 hover:opacity-100'
                }`}
              >
                <span>{item.label}</span>
                {active && (
                  <Motion.span
                    layoutId="navbar-active-underline"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#151514]"
                  />
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          {result && (
            <Link
              to="/workspace/scoring"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#151514]/20 bg-surface text-xs font-mono tabular-nums text-[#151514] hover:border-[#151514] transition-colors"
              title="View active audit"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-status-pass animate-pulse" />
              <span>Audit {result.score}/100</span>
            </Link>
          )}
          <Motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}>
            <Link
              to="/workspace/scoring"
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#151514] text-[#EBE9E5] text-[13.5px] font-medium tracking-[-0.01em] hover:opacity-90 transition-opacity"
            >
              <span>Launch Studio</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </Motion.div>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-full border border-[#151514]/20 bg-surface text-[#151514]"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Scroll Progress Hairline */}
      <Motion.div
        style={{ scaleX }}
        className="h-[1.5px] bg-[#151514] origin-left opacity-75"
      />

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <Motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className="md:hidden overflow-hidden border-t border-[#151514]/10 bg-surface px-5 py-5 space-y-4"
          >
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const active = isLinkActive(item);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={`px-3 py-2.5 rounded-lg text-sm font-medium ${
                      active
                        ? 'bg-subtle text-[#151514]'
                        : 'text-ink-secondary hover:bg-subtle/60 hover:text-[#151514]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="pt-3 border-t border-border flex items-center justify-between gap-3">
              {result && (
                <Link
                  to="/workspace/scoring"
                  onClick={() => setMobileOpen(false)}
                  className="text-xs font-mono tabular-nums text-status-pass font-medium"
                >
                  Active Audit: {result.score}/100
                </Link>
              )}
              <Link
                to="/workspace/scoring"
                onClick={() => setMobileOpen(false)}
                className="ml-auto inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#151514] text-[#EBE9E5] text-sm font-medium"
              >
                <span>Launch Studio</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
