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
  return (
    <Container className="pb-20">
      <SectionHeading title={title} description={description} />

      <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] px-6 py-10 sm:px-8 sm:py-12 dark:bg-[#20283a]">
        <div className="grid grid-cols-2 justify-items-center gap-x-10 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
          {logos.map((logo) => {
            return (
              <div
                key={logo.name}
                className="flex h-24 w-full items-center justify-center"
              >
                <div className="relative h-14 w-40 sm:h-16 sm:w-44">
                  <Image
                    src={`/images/placements/${logo.file}`}
                    alt={logo.name}
                    fill
                    sizes="176px"
                    className="object-contain opacity-95 dark:hidden"
                  />
                  <Image
                    src={`/images/placements-bw/${logo.file.replace(".svg", "-bw.svg")}`}
                    alt={logo.name}
                    fill
                    sizes="176px"
                    className="hidden object-contain opacity-95 dark:block"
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