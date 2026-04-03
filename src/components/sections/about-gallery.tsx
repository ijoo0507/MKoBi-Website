import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import type { GalleryItem } from "@/types/site";
import Image from "next/image";

export default function AboutGallery({
  title,
  description,
  items,
}: {
  title: string;
  description?: string;
  items: GalleryItem[];
}) {
  return (
    <Container className="py-20">
      <SectionHeading title={title} description={description} />

      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <div
            key={item.src}
            className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
          >
            <div className="relative aspect-[4/3] w-full">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>

            {item.label ? (
              <div className="px-4 py-3">
                <p className="text-sm font-medium text-[var(--muted)]">
                  {item.label}
                </p>
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </Container>
  );
}