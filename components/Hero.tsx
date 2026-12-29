"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Button from "@/components/ui/Button";
import RotatingWord from "@/components/ui/RotatingWord";

const stats = [
  { value: "500+", label: "Happy Couples" },
  { value: "10+", label: "Years of Experience" },
  { value: "1000+", label: "Memories Captured" },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -70]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-[72px]"
      aria-label="Home"
    >
      {/* Background image — starts below the 72px header, anchored to top so it never overlaps the menu */}
      <motion.div
        style={reduce ? undefined : { y: bgY, scale: reduce ? 1 : 1.08, transformOrigin: "center top" }}
        className="absolute inset-x-0 bottom-0 top-[72px] z-0"
        aria-hidden="true"
      >
        <Image
          src="/images/hero/wedding-couple-01.png"
          alt="Wedding photography in Avadi, Chennai - bride and groom portrait by SV Studios"
          priority
          fill
          sizes="100vw"
          className="object-cover object-left sm:object-top"
        />
      </motion.div>

      {/* Content */}
      <motion.div
        style={reduce ? undefined : { y: contentY, opacity: fade }}
        className="relative z-10 mx-auto w-full max-w-[1320px] px-5 pb-20 pt-10 sm:px-8 lg:pt-16"
      >
        <div className="max-w-2xl">
          <motion.p
            className="mb-5 inline-flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.32em] text-sv-charcoal"
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            Wedding Photography in Avadi, Chennai
          </motion.p>

          <motion.h1
            className="font-display font-medium leading-[0.98] text-sv-charcoal text-[14vw] sm:text-7xl lg:text-[80px]"
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            A Story Worth
            <br />
            <RotatingWord
              words={["Reliving", "Remembering", "Returning"]}
              intervalMs={2600}
            />
          </motion.h1>

          <motion.span
            className="mt-6 block h-[3px] w-16 rounded-full bg-sv-orange"
            aria-hidden="true"
            initial={reduce ? { opacity: 1 } : { opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "left center" }}
          />

          <motion.p
            className="mt-6 max-w-md text-base leading-relaxed text-sv-text sm:text-lg"
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            Wedding photography and videography from our studio in Avadi.
            Two-session packages from ₹27,500. Photos in 2 days, album in
            15 days after you select.
          </motion.p>

          <motion.div
            className="mt-9 flex flex-wrap items-center gap-4"
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <Button
              bookingTrigger
              bookingLabel="hero"
              size="lg"
              showArrow
              ariaLabel="Book your wedding photography"
            >
              Book Your Wedding
            </Button>
          </motion.div>

          <motion.div
            className="mt-14 grid grid-cols-1 gap-y-5 lg:flex lg:flex-wrap lg:items-start lg:gap-0"
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`flex items-baseline gap-3 border-t border-sv-charcoal/15 pt-4 lg:flex-col lg:items-start lg:border-t-0 lg:pt-0 lg:pr-8 ${
                  i > 0 ? "lg:border-l lg:border-sv-charcoal/25 lg:pl-8" : ""
                }`}
              >
                <p className="font-display text-3xl font-semibold leading-none text-sv-charcoal sm:text-4xl">
                  {s.value}
                </p>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-sv-muted sm:text-[11px]">
                  {s.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Handwritten script accent (right side over image) — white text on orange plate */}
      <motion.div
        initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-20 right-8 z-10 hidden text-right sm:right-12 sm:block lg:bottom-24 lg:right-20"
        aria-hidden="true"
      >
        <div className="rounded-[18px] bg-sv-orange px-6 py-4 shadow-[0_20px_50px_-20px_rgba(241,90,36,0.6)] lg:px-7 lg:py-5">
          <p className="font-script text-3xl leading-[1.1] text-white lg:text-4xl">
            More Than Photos
          </p>
          <p className="font-script text-3xl leading-[1.1] text-white lg:text-4xl">
            Feelings Forever
          </p>
        </div>
      </motion.div>
    </section>
  );
}