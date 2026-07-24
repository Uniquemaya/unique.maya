// Shared, "expensive-feeling" motion primitives for the Hero — slow, plastic,
// no bounce/spring/overshoot per the art direction brief.
export const luxEase = [0.16, 0.8, 0.24, 1]

export const revealVariants = {
  hidden: {
    opacity: 0,
    y: 36,
    scale: 1.03,
    filter: 'blur(12px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: { duration: 1.1, ease: luxEase },
  },
}

export const heroStagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.15,
    },
  },
}
