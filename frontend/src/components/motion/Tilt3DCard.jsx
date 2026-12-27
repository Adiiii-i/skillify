import React, { useRef, useState } from 'react';
import { motion as Motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

/**
 * Interactive 3D perspective card with spring-damped cursor tilt,
 * preserve-3d depth support, and subtle specular sheen.
 */
export default function Tilt3DCard({
  children,
  className = '',
  maxTilt = 6,
  scaleOnHover = 1.012,
  glareOpacity = 0.14,
  perspective = 1200,
  disabled = false,
}) {
  const cardRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 240, damping: 24, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 240, damping: 24, mass: 0.6 });

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);
  const glareX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(smoothY, [0, 1], ['0%', '100%']);
  const glareBackground = useTransform(
    [glareX, glareY],
    ([gx, gy]) =>
      `radial-gradient(circle 340px at ${gx} ${gy}, rgba(255, 255, 255, 0.7), rgba(210, 180, 124, 0.16) 40%, transparent 72%)`
  );

  const handleMouseMove = (e) => {
    if (disabled || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const y = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseEnter = () => {
    if (!disabled) setHovered(true);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div style={{ perspective: `${perspective}px` }} className="relative">
      <Motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: disabled ? 0 : rotateX,
          rotateY: disabled ? 0 : rotateY,
          transformStyle: 'preserve-3d',
        }}
        animate={{ scale: hovered && !disabled ? scaleOnHover : 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className={`relative will-change-transform ${className}`}
      >
        {children}

        {/* Subtle specular surface sheen */}
        {!disabled && (
          <Motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden"
            animate={{ opacity: hovered ? glareOpacity : 0 }}
            transition={{ duration: 0.25 }}
          >
            <Motion.div
              className="absolute inset-0"
              style={{ background: glareBackground }}
            />
          </Motion.div>
        )}
      </Motion.div>
    </div>
  );
}
