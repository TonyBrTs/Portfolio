'use client';

import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import React from 'react';

interface MagneticWrapProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}

export default function MagneticWrap({
  children,
  strength = 10,
  className = 'inline-block',
}: MagneticWrapProps) {
  const prefersReducedMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const smoothX = useSpring(x, { stiffness: 220, damping: 20, mass: 0.4 });
  const smoothY = useSpring(y, { stiffness: 220, damping: 20, mass: 0.4 });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    x.set(relX * strength);
    y.set(relY * strength);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{ x: smoothX, y: smoothY }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={className}
    >
      {children}
    </motion.div>
  );
}
