import Image from "next/image";
import Button from "@/components/ui/button";
import Container from "@/components/ui/container";
import type { MemberGroup } from "@/types/site";

export default function NewestCohort({
  cohort,
  image,
}: {
  cohort: MemberGroup;
  image: { src: string; alt: string };
}) {
  return (
    <Container aria-labelledby="cohort-title" className="py-20 sm:py-24">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-14">
        <Image
          src={image.src}
          alt={image.alt}
          width={2000}
          height={1333}
          loading="lazy"
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="h-auto w-full rounded-lg bg-[var(--surface-2)]"
        />

        <div>
          <h2 id="cohort-title" className="text-3xl font-bold tracking-tight sm:text-4xl">
            Meet our newest cohort
          </h2>
          <p className="mt-2 text-[var(--muted)]">{cohort.title}</p>

          <ul className="mt-6 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {cohort.members.map((m) => (
              <li key={m.name} className="flex items-baseline justify-between gap-4 py-3">
                <span className="font-semibold">{m.name}</span>
                <span className="text-right text-sm text-[var(--muted)]">{m.majorYear}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Button href="/members" variant="secondary">
              See all members
            </Button>
          </div>
        </div>
      </div>
    </Container>
  );
}
