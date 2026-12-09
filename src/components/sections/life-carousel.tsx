"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import type { GalleryItem } from "@/types/site";

/**
 * Horizontal, touch-swipeable photo strip using native scroll snap.
 * Arrow buttons appear on large screens; no auto-advance.
 */
export default function LifeCarousel({
  title,
  description,
  items,
}: {
  title: string;
  description?: string;
  items: GalleryItem[];
}) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: dir * el.clientWidth * 0.85,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  const arrow =
    "inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] transition hover:bg-[var(--surface-2)] disabled:cursor-not-allowed disabled:opacity-35";

  return (
    <section aria-labelledby="life-title" className="py-20 sm:py-24">
      <Container as="div">
        <div className="flex items-end justify-between gap-6">
          <SectionHeading
            id="life-title"
            title={title}
            description={description}
            className="mb-0 sm:mb-0"
          />
          <div className="hidden shrink-0 gap-2 lg:flex">
            <button
              type="button"
              className={arrow}
              onClick={() => scrollByPage(-1)}
              disabled={atStart}
              aria-label="Previous photos"
              aria-controls="life-track"
            >
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
                <path d="M12.5 4.5 7 10l5.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              className={arrow}
              onClick={() => scrollByPage(1)}
              disabled={atEnd}
              aria-label="Next photos"
              aria-controls="life-track"
            >
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
                <path d="M7.5 4.5 13 10l-5.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </Container>

      {/* The track bleeds to the viewport edge but starts aligned with the container. */}
      <ul
        id="life-track"
        ref={trackRef}
        tabIndex={0}
        aria-label={`${title} photos, scroll horizontally`}
        className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-px-4 px-4 pb-2 sm:mt-10 sm:scroll-px-8 sm:px-8 lg:scroll-px-[max(2.5rem,calc((100vw-72rem)/2+2.5rem))] lg:px-[max(2.5rem,calc((100vw-72rem)/2+2.5rem))]"
      >
        {items.map((item, i) => (
          <li
            key={item.src}
            // Fixed row height; width follows each photo's real proportions, so nothing is cropped.
            className="relative h-60 shrink-0 snap-start overflow-hidden rounded-lg bg-[var(--surface-2)] sm:h-80 lg:h-[26rem]"
            style={{ aspectRatio: `${item.width} / ${item.height}` }}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              loading={i < 3 ? "eager" : "lazy"}
              sizes={`(min-width: 1024px) ${Math.round((416 * item.width) / item.height)}px, (min-width: 640px) ${Math.round((320 * item.width) / item.height)}px, ${Math.round((240 * item.width) / item.height)}px`}
              className="object-cover"
            />
          </li>
        ))}
      </ul>

      <Container as="div">
        <p className="mt-4 text-sm text-[var(--muted)]">
          Socials, coffee chats, family events and retreats.
        </p>
      </Container>
    </section>
  );
}
