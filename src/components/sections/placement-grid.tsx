"use client";

import { useEffect, useState } from "react";
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import type { PlacementLogo } from "@/types/site";
import Image from "next/image";

export default function PlacementGrid({
  title,
  description,
  logos,
}: {
  title: string;
  description?: string;
  logos: PlacementLogo[];
}) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;

    const syncTheme = () => {
      setIsDark(root.classList.contains("dark"));
    };

    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  return (
    <Container className="pb-20">
      <SectionHeading title={title} description={description} />

      <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] px-6 py-10 sm:px-8 sm:py-12 dark:bg-[#20283a]">
        <div className="grid grid-cols-2 justify-items-center gap-x-10 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
          {logos.map((logo) => {
            const src = isDark
              ? `/images/placements-bw/${logo.file.replace(".svg", "-bw.svg")}`
              : `/images/placements/${logo.file}`;

            return (
              <div
                key={logo.name}
                className="flex h-24 w-full items-center justify-center"
              >
                <div className="relative h-14 w-40 sm:h-16 sm:w-44">
                  <Image
                    src={src}
                    alt={logo.name}
                    fill
                    sizes="176px"
                    className="object-contain opacity-95"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Container>
  );
}