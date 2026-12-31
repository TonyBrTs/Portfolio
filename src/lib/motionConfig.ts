export const motionConfig = {
  easing: [0.22, 1, 0.36, 1] as const,
  easingCinematic: [0.16, 1, 0.3, 1] as const,
  duration: {
    micro: 0.22,
    button: 0.26,
    hover: 0.36,
    normal: 0.55,
    reveal: 0.72,
    cinematic: 1.05,
  },
  viewport: {
    once: true,
    amount: 0.14,
  },
  reveal: {
    initial: { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
  },
} as const;
