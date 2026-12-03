import { motion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Subtle fade-up on scroll. Headings are never clipped or masked:
 * only opacity + a small 12px rise, 0.45s, once. If motion is
 * reduced, the content still renders — Framer Motion respects
 * prefers-reduced-motion by default for these transforms.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
