import Image from "next/image";
import type { GalleryItem } from "@/types/site";

/**
 * Masonry collage: every photo keeps its real proportions (no cropping).
 * Two columns on phones, three on large screens.
 */
export default function AboutGallery({ items }: { items: GalleryItem[] }) {
  return (
    <ul className="columns-2 gap-3 sm:gap-4 lg:columns-3">
      {items.map((item, i) => (
        <li key={item.src} className="mb-3 break-inside-avoid sm:mb-4">
          <Image
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            loading={i < 3 ? "eager" : "lazy"}
            sizes="(min-width: 1024px) 360px, 50vw"
            className="h-auto w-full rounded-lg bg-[var(--surface-2)]"
          />
        </li>
      ))}
    </ul>
  );
}
