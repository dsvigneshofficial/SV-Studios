"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

interface RotatingWordProps {
  words: string[];
  intervalMs?: number;
  className?: string;
}

export default function RotatingWord({
  words,
  intervalMs = 2600,
  className = "",
}: RotatingWordProps) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || words.length <= 1) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % words.length);
    }, intervalMs);
    return () => clearInterval(id);
  }, [reduce, words.length, intervalMs]);

  if (words.length === 0) return null;

  return (
    <span className={`relative inline-block ${className}`}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.em
          key={words[index]}
          className="font-display italic text-sv-orange"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -18 }}
          transition={{ duration: reduce ? 0.15 : 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {words[index]}
        </motion.em>
      </AnimatePresence>
      {/* Reserve width of longest word so layout doesn't shift */}
      <span aria-hidden="true" className="invisible">
        {words.reduce((a, b) => (a.length >= b.length ? a : b))}
      </span>
    </span>
  );
}