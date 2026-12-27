import React, { useEffect, useState, useRef } from 'react';
import { motion as Motion, useInView, animate } from 'framer-motion';
import { EDITORIAL_EASE } from './motionConfig';

export function RevealBlock({
  children,
  className = '',
  delay = 0,
  y = 26,
  duration = 0.65,
}) {
  return (
    <Motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </Motion.div>
  );
}

export function StaggerGrid({ children, className = '', stagger = 0.08 }) {
  return (
    <Motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </Motion.div>
  );
}

export function StaggerItem({ children, className = '' }) {
  return (
    <Motion.div
      variants={{
        hidden: { opacity: 0, y: 24, rotateX: 6 },
        visible: {
          opacity: 1,
          y: 0,
          rotateX: 0,
          transition: { duration: 0.6, ease: EDITORIAL_EASE },
        },
      }}
      className={className}
    >
      {children}
    </Motion.div>
  );
}

export function AnimatedNumber({ value, duration = 1.1, decimals = 0, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, Number(value) || 0, {
      duration,
      ease: EDITORIAL_EASE,
      onUpdate: (latest) => setDisplay(latest),
    });
    return () => controls.stop();
  }, [value, duration, inView]);

  return (
    <span ref={ref} className={className}>
      {decimals > 0 ? display.toFixed(decimals) : Math.round(display)}
    </span>
  );
}

export function PageTransition({ children, className = '' }) {
  return (
    <Motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </Motion.div>
  );
}
