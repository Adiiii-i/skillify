import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion as Motion } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import { EDITORIAL_EASE } from '../motion/motionConfig';

export default function AppShell({ children }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-foreground">
      <Navbar />
      <Motion.main
        key={pathname.split('/')[1] || 'home'}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
        className="flex-1"
      >
        {children}
      </Motion.main>
      <Footer />
    </div>
  );
}
