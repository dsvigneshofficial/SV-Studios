"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { galleryCategories, galleryImages } from "@/data/gallery";
import Reveal from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { trackEvent } from "@/lib/analytics";

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const reduce = useReducedMotion();

  const images =
    activeFilter === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeFilter);

  const close = useCallback(() => setLightboxIndex(null), []);

  const step = useCallback((dir: 1 | -1) => {
    setLightboxIndex((cur) => {
      if (cur === null) return cur;
      return (cur + dir + images.length) % images.length;
    });
  }, [images.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, close, step]);

  return (
    <section id="gallery" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <Reveal className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Eyebrow>Our Gallery</Eyebrow>
            <h2 className="font-display text-4xl leading-[1.08] text-sv-charcoal sm:text-5xl">
              Real Moments /{" "}
              <em className="italic text-sv-orange">Real People</em>
            </h2>
          </div>

          <div
            className="scrollbar-none -mx-5 flex max-w-full gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0"
            role="tablist"
            aria-label="Gallery filters"
          >
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeFilter === cat}
                onClick={() => setActiveFilter(cat)}
                className={`whitespace-nowrap rounded-full border px-4 py-2 text-[12px] font-semibold tracking-wide transition-all duration-300 ${
                  activeFilter === cat
                    ? "border-sv-orange bg-sv-orange text-white"
                    : "border-sv-charcoal/15 text-sv-muted hover:border-sv-orange hover:text-sv-orange"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 columns-2 gap-3 sm:columns-3 sm:gap-5 xl:columns-4 xl:gap-6">
          <AnimatePresence mode="popLayout">
            {images.map((img, i) => (
              <motion.button
                key={`${activeFilter}-${img.id}`}
                type="button"
                role="button"
                onClick={() => {
                  setLightboxIndex(i);
                  trackEvent("gallery_open", { image_id: img.id });
                }}
                aria-label={`Open ${img.alt}`}
                initial={reduce ? { opacity: 1 } : { opacity: 0, y: 18 }}
                animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="group relative mb-3 w-full break-inside-avoid overflow-hidden rounded-[16px] text-left sm:mb-5"
                style={{ aspectRatio: img.aspect }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  sizes="(max-width: 639px) 48vw, (max-width: 1023px) 31vw, 24vw"
                  className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.06]"
                />
                <div
                  className="absolute inset-0 flex items-end bg-gradient-to-t from-sv-charcoal/70 via-sv-charcoal/0 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />
                <span className="absolute bottom-3 left-4 right-4 flex translate-y-2 items-center justify-between text-[12px] font-semibold tracking-wide text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {img.category}
                  <ZoomIn className="h-4 w-4" aria-hidden="true" />
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && images[lightboxIndex] && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-sv-charcoal/92 p-4 backdrop-blur-sm sm:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label="Image lightbox"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-10 rounded-full border border-white/20 p-2.5 text-white transition-colors hover:border-sv-orange hover:text-sv-orange"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              aria-label="Previous image"
              className="absolute left-3 z-10 rounded-full border border-white/20 p-2.5 text-white transition-colors hover:border-sv-orange hover:text-sv-orange sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              aria-label="Next image"
              className="absolute right-3 z-10 rounded-full border border-white/20 p-2.5 text-white transition-colors hover:border-sv-orange hover:text-sv-orange sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <motion.figure
              key={images[lightboxIndex].id}
              initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: reduce ? 0.1 : 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative max-h-[80dvh] overflow-hidden rounded-[18px]">
                <Image
                  src={images[lightboxIndex].src}
                  alt={images[lightboxIndex].alt}
                  width={images[lightboxIndex].width}
                  height={images[lightboxIndex].height}
                  sizes="90vw"
                  className="max-h-[80dvh] w-auto object-contain"
                />
              </div>
              <figcaption className="mt-4 flex items-center justify-between text-sm text-white/70">
                <span>{images[lightboxIndex].alt}</span>
                <span className="text-white/40">
                  {lightboxIndex + 1} / {images.length}
                </span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}