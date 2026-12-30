export const motionConfig = {
  duration: {
    fast: 0.2,
    normal: 0.35,
    slow: 0.6,
  },
  easing: [0.22, 1, 0.36, 1] as const,
  viewport: {
    once: true,
    amount: 0.15,
  },
  reveal: {
    initial: {
      opacity: 0,
      y: 16,
    },
    whileInView: {
      opacity: 1,
      y: 0,
    },
  },
};
