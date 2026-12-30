'use client';

import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';

interface HeroVisualProps {
  /**
   * "svg" (default): crisp 34.7KB vector animation with native CSS/SMIL animations & reduced-motion support
   * "video": EffectCraft-rendered VP9 WebM with native RGBA transparency & calibrated ambient shadow
   * "lottie": AniCraft Lottie JSON rendered via @lottiefiles/dotlottie-react
   */
  mode?: 'svg' | 'video' | 'lottie';
  className?: string;
}

export default function HeroVisual({ mode = 'svg', className = '' }: HeroVisualProps) {
  const prefersReducedMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 160, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 160, damping: 24 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [2.5, -2.5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-3, 3]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      className={`relative w-full max-w-[680px] mx-auto lg:ml-auto ${className}`}
      style={{ perspective: 1200 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <motion.div
        style={prefersReducedMotion ? undefined : { rotateX, rotateY }}
        className="relative w-full aspect-[1000/840]"
      >
        {mode === 'video' ? (
          <video
            autoPlay={!prefersReducedMotion}
            muted
            loop
            playsInline
            aria-label="Architectural software engineering composition"
            className="h-full w-full object-contain pointer-events-none select-none"
          >
            <source src="/hero/hero-composition.webm" type="video/webm" />
          </video>
        ) : mode === 'lottie' ? (
          <div
            role="img"
            aria-label="Architectural software engineering composition"
            className="h-full w-full drop-shadow-[0_14px_28px_rgba(17,24,39,0.12)]"
          >
            <DotLottieReact
              src="/hero/hero-composition.json"
              loop={!prefersReducedMotion}
              autoplay={!prefersReducedMotion}
              className="h-full w-full"
            />
          </div>
        ) : (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src="/hero/hero-composition.svg"
            alt="Architectural software engineering composition connecting Frontend, Backend, Fintech Data, and QA Automation modules"
            width={1000}
            height={840}
            className="h-full w-full object-contain select-none pointer-events-none drop-shadow-[0_14px_28px_rgba(17,24,39,0.13)]"
          />
        )}
      </motion.div>
    </div>
  );
}
