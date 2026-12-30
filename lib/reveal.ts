/** Framer Motion props for item `i` of a group that rises in one after another. */
export const stagger = (i: number) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  // Capped, so items far down a long list don't feel stuck.
  transition: { duration: 0.5, delay: Math.min(i, 4) * 0.12, ease: "easeOut" as const },
});
