"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import Reveal from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";

const AUTO_INTERVAL_MS = 5000;

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const reduce = useReducedMotion();
  const count = testimonials.length;
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isPausedRef = useRef(false);

  const go = useCallback(
    (next: number, direction: 1 | -1) => {
      setDir(direction);
      setActive((next + count) % count);
    },
    [count],
  );

  // Auto-rotate
  useEffect(() => {
    if (reduce || count <= 1) return;
    const tick = () => {
      if (!isPausedRef.current) {
        setDir(1);
        setActive((cur) => (cur + 1) % count);
      }
      timerRef.current = setTimeout(tick, AUTO_INTERVAL_MS);
    };
    timerRef.current = setTimeout(tick, AUTO_INTERVAL_MS);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [reduce, count]);

  // Pause on hover/focus within the carousel
  const pause = useCallback(() => {
    isPausedRef.current = true;
  }, []);
  const resume = useCallback(() => {
    isPausedRef.current = false;
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(active + 1, 1);
      if (e.key === "ArrowLeft") go(active - 1, -1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, go]);

  const t = testimonials[active];

  return (
    <section
      id="testimonials"
      className="relative scroll-mt-24 overflow-hidden py-20 sm:py-28"
    >
      {/* Full-section background image */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <Image
          src="/images/testimonial-background-bg.png"
          alt="Happy wedding couple photographed by SV Studios, Avadi Chennai"
          width={1672}
          height={941}
          sizes="100vw"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8">
        <Reveal className="text-center">
          <Eyebrow className="justify-center">Happy Couples</Eyebrow>
          <h2 className="font-display text-4xl leading-[1.08] text-sv-charcoal sm:text-5xl">
            Their Words /{" "}
            <em className="italic text-sv-orange">Our Biggest Reward</em>
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="relative mx-auto mt-14 max-w-3xl">
          <div
            className="flex items-center justify-between gap-4"
            aria-roledescription="carousel"
            aria-label="Couple testimonials"
            role="group"
            onMouseEnter={pause}
            onMouseLeave={resume}
            onFocus={pause}
            onBlur={resume}
          >
            <button
              type="button"
              onClick={() => go(active - 1, -1)}
              aria-label="Previous testimonial"
              className="hidden shrink-0 rounded-full border border-sv-charcoal/15 p-3 text-sv-charcoal transition-colors hover:border-sv-orange hover:text-sv-orange sm:flex"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="min-h-[340px] w-full overflow-hidden">
              <AnimatePresence mode="wait" custom={dir}>
                <motion.blockquote
                  key={t.id}
                  custom={dir}
                  initial={
                    reduce
                      ? { opacity: 0 }
                      : { opacity: 0, x: dir * 60 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    reduce
                      ? { opacity: 0 }
                      : { opacity: 0, x: dir * -60 }
                  }
                  transition={{ duration: reduce ? 0.1 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="mx-auto flex h-full flex-col items-center justify-center rounded-[24px] border border-sv-border bg-sv-white/70 px-6 py-10 text-center sm:px-14"
                >
                  <Quote className="h-8 w-8 rotate-180 text-sv-orange/50" strokeWidth={1.5} aria-hidden="true" />
                  <p className="mt-6 font-display text-xl leading-relaxed text-sv-charcoal sm:text-2xl">
                    “{t.quote}”
                  </p>
                  <div className="mt-6 flex items-center gap-1" aria-label={`${t.rating} star rating`}>
                    {Array.from({ length: t.rating }).map((_, s) => (
                      <Star key={s} className="h-4 w-4 fill-sv-orange text-sv-orange" aria-hidden="true" />
                    ))}
                  </div>
                  <footer className="mt-4">
                    <p className="font-semibold text-sv-charcoal">{t.name}</p>
                    <p className="text-[12px] uppercase tracking-[0.18em] text-sv-muted">
                      {t.event}
                    </p>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => go(active + 1, 1)}
              aria-label="Next testimonial"
              className="hidden shrink-0 rounded-full border border-sv-charcoal/15 p-3 text-sv-charcoal transition-colors hover:border-sv-orange hover:text-sv-orange sm:flex"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2">
            {testimonials.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => go(i, i > active ? 1 : -1)}
                aria-label={`Go to testimonial ${i + 1}`}
                aria-current={i === active ? "true" : undefined}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === active
                    ? "w-8 bg-sv-orange"
                    : "w-2 bg-sv-charcoal/20 hover:bg-sv-orange/60"
                }`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}