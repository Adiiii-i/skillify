import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SculptureHero from '@/components/ui/liquid-sculpture-hero';
import { useAnalysis } from '../../context/AnalysisContext';

export default function HeroSection() {
  const [launchingSample, setLaunchingSample] = useState(false);
  const { loadSample } = useAnalysis();
  const navigate = useNavigate();

  const handlePrimaryClick = (e) => {
    e.preventDefault();
    navigate('/workspace/scoring');
  };

  const handleSecondaryClick = async (e) => {
    e.preventDefault();
    if (launchingSample) return;
    setLaunchingSample(true);
    await loadSample('backend', { autoAnalyze: false });
    setLaunchingSample(false);
    navigate('/workspace/scoring');
  };

  return (
    <SculptureHero
      showNav={false}
      background="#EBE9E5"
      textColor="#151514"
      accentColor="#151514"
      backdropText="skillify"
      eyebrow="Deterministic ATS Audit — Engine v2.0"
      headline={'Resumes that\nanswer back.'}
      headlineAccent="answer back."
      body="We audit PDF layout geometry, verify every skill against real project evidence, and synthesize tailored HBS resumes, gap roadmaps, cover letters, and outreach."
      primaryCta={{
        label: 'Open Analysis Studio',
        href: '/workspace/scoring',
        onClick: handlePrimaryClick,
      }}
      secondaryCta={{
        label: launchingSample ? 'Loading Sample...' : 'Load Sample Audit',
        href: '/workspace/scoring',
        onClick: handleSecondaryClick,
      }}
      hint="Move across the sculpture"
      hintTouch="Touch the sculpture"
      height="calc(100svh - 72px)"
      style={{ minHeight: '620px' }}
      intro={false}
      ambient={true}
      ambientIntensity={0.45}
      showCredit={false}
    />
  );
}
