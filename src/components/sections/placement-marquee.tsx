"use client";

import Image from "next/image";
import { useSyncExternalStore, useState } from "react";
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import type { PlacementLogo } from "@/types/site";

/**
 * Optical sizing: give every logo roughly the same visible ink area instead of
 * the same bounding box. Wide wordmarks get shorter, compact marks get taller,
 * and thin/light marks get a small boost so they don't look weaker than dense ones.
 */
const TARGET_AREA = 5200; // px² of visible logo at density 0.4
const MAX_H = 58;
const MAX_W = 196;

export function opticalSize(aspect: number, density: number, optical = 1) {
  const densityBoost = Math.min(1.18, Math.max(0.88, (0.4 / density) ** 0.18));
  let w = Math.sqrt(TARGET_AREA * aspect) * densityBoost * optical;
  let h = w / aspect;
  if (h > MAX_H) {
    h = MAX_H;
    w = h * aspect;
  }
  if (w > MAX_W) {
    w = MAX_W;
    h = w / aspect;
  }
  return { width: Math.round(w), height: Math.round(h) };
}

function Logo({ logo, decorative = false }: { logo: PlacementLogo; decorative?: boolean }) {
  const { width, height } = opticalSize(logo.aspect, logo.density, logo.optical);
  const alt = decorative ? "" : logo.name;
  return (
    <span className="flex h-16 items-center justify-center" style={{ width }}>
      <Image
        src={logo.src}
        alt={alt}
        width={width}
        height={height}
        style={{ width, height }}
        className="object-contain dark:hidden"
      />
      <Image
        src={logo.darkSrc}
        alt={alt}
        width={width}
        height={height}
        style={{ width, height }}
        className="hidden object-contain dark:block"
      />
    </span>
  );
}

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

export default function PlacementMarquee({
  title,
  description,
  logos,
}: {
  title: string;
  description?: string;
  logos: PlacementLogo[];
}) {
  const [paused, setPaused] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );

  const rows = [
    logos.filter((_, i) => i % 2 === 0),
    logos.filter((_, i) => i % 2 === 1),
  ];

  return (
    <section aria-labelledby="placements-title" className="border-y border-[var(--border)] bg-[var(--surface)] py-20 sm:py-24">
      <Container as="div">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            id="placements-title"
            title={title}
            description={description}
            className="mb-0 sm:mb-0"
          />
          {!reducedMotion ? (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
              className="inline-flex h-11 items-center gap-2 rounded-md border border-[var(--border)] px-4 text-sm font-medium text-[var(--muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--foreground)]"
            >
              {paused ? (
                <svg viewBox="0 0 16 16" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
                  <path d="M4 2.5v11l9-5.5z" />
                </svg>
              ) : (
                <svg viewBox="0 0 16 16" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
                  <path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" />
                </svg>
              )}
              {paused ? "Play logos" : "Pause logos"}
            </button>
          ) : null}
        </div>
      </Container>

      {reducedMotion ? (
        <Container as="div" className="mt-12">
          <ul className="grid grid-cols-2 items-center justify-items-center gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
            {logos.map((logo) => (
              <li key={logo.name}>
                <Logo logo={logo} />
              </li>
            ))}
          </ul>
        </Container>
      ) : (
        <div
          className="marquee mt-12 space-y-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
          data-paused={paused}
        >
          {rows.map((row, r) => (
            <div
              key={r}
              className="marquee-track flex w-max"
              data-reverse={r === 1}
              style={{ ["--marquee-duration" as string]: `${row.length * 6}s` }}
            >
              {[0, 1].map((copy) => (
                <ul
                  key={copy}
                  aria-hidden={copy === 1 ? true : undefined}
                  className="flex shrink-0 items-center gap-14 pr-14 sm:gap-20 sm:pr-20"
                >
                  {row.map((logo) => (
                    <li key={logo.name}>
                      <Logo logo={logo} decorative={copy === 1} />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
