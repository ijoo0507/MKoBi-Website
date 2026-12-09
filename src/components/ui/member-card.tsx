import Image from "next/image";
import type { Member } from "@/types/site";

export default function MemberCard({
  name,
  role,
  majorYear,
  image,
  linkedin,
}: Member) {
  return (
    <article>
      {/* Headshots are pre-cropped so every face sits at the same position and
          size (centered, face width ≈ 58% of the frame, 298:368). */}
      <div className="relative aspect-[298/368] w-full overflow-hidden rounded-lg bg-[var(--surface-2)]">
        <Image
          src={image}
          alt={`Headshot of ${name}`}
          fill
          loading="lazy"
          sizes="(min-width: 1280px) 200px, (min-width: 1024px) 22vw, (min-width: 640px) 30vw, 45vw"
          className="object-cover"
        />
      </div>

      <div className="mt-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-base font-semibold leading-snug tracking-tight sm:text-lg">
            {name}
          </h3>
          {role ? (
            <p className="mt-0.5 text-sm font-medium text-[var(--accent-text)]">{role}</p>
          ) : null}
          <p className="mt-0.5 text-sm text-[var(--muted)]">{majorYear}</p>
        </div>

        {linkedin ? (
          <a
            href={linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label={`${name} on LinkedIn`}
            className="-mr-2 -mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-[var(--muted)] transition hover:text-[var(--foreground)]"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
              <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.34 18H5.67V9.41h2.67V18ZM7 8.25a1.55 1.55 0 1 1 0-3.09 1.55 1.55 0 0 1 0 3.09ZM18 18h-2.66v-4.18c0-1-.02-2.29-1.39-2.29-1.39 0-1.6 1.09-1.6 2.21V18H9.69V9.41h2.56v1.17h.04c.36-.68 1.23-1.39 2.53-1.39 2.71 0 3.21 1.78 3.21 4.09V18Z" />
            </svg>
          </a>
        ) : null}
      </div>
    </article>
  );
}
