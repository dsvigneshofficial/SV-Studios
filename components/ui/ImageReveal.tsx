"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

interface ImageRevealProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  sizes?: string;
  zoom?: boolean;
  rounded?: string;
}

export default function ImageReveal({
  src,
  alt,
  fill = false,
  width,
  height,
  className = "",
  imgClassName = "",
  priority = false,
  sizes,
  zoom = true,
  rounded = "rounded-[18px]",
}: ImageRevealProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={`relative overflow-hidden ${rounded} ${className}`}
      initial={reduce ? { opacity: 0 } : { clipPath: "inset(18% 6% 18% 6% round 18px)", opacity: 0.55 }}
      whileInView={
        reduce
          ? { opacity: 1 }
          : { clipPath: "inset(0% 0% 0% 0% round 18px)", opacity: 1 }
      }
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={`group ${zoom ? "h-full w-full" : ""}`}>
        <Image
          src={src}
          alt={alt}
          fill={fill}
          width={width}
          height={height}
          priority={priority}
          sizes={sizes}
          className={`object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03] ${imgClassName}`}
        />
      </div>
    </motion.div>
  );
}