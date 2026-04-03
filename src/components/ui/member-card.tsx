import Image from "next/image";
import Link from "next/link";
import type { Member } from "@/types/site";

export default function MemberCard({
  name,
  role,
  majorYear,
  image,
  linkedin,
  size = "default",
}: Member & { size?: "default" | "compact" }) {
  const imageSizes = size === "compact" ? "aspect-[4/4.8]" : "aspect-[4/5]";

  return (
    <article>
      <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
        <div className={`relative w-full ${imageSizes}`}>
          <Image
            src={image}
            alt={name}
            fill
            sizes="(min-width: 1024px) 20vw, (min-width: 640px) 30vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="text-xl font-semibold tracking-tight text-[var(--foreground)]">
            {name}
          </h3>

          {role ? (
            <p className="mt-1 text-sm font-medium text-[var(--foreground)]/85">
              {role}
            </p>
          ) : null}

          <p className="mt-1 text-sm text-[var(--muted)]">{majorYear}</p>
        </div>

        {linkedin ? (
          <Link
            href={linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label={`${name} LinkedIn`}
            className="mt-1 shrink-0 text-slate-300 transition hover:text-slate-500"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-6 w-6"
              aria-hidden="true"
            >
              <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.34 18H5.67V9.41h2.67V18ZM7 8.25a1.55 1.55 0 1 1 0-3.09 1.55 1.55 0 0 1 0 3.09ZM18 18h-2.66v-4.18c0-1-.02-2.29-1.39-2.29-1.39 0-1.6 1.09-1.6 2.21V18H9.69V9.41h2.56v1.17h.04c.36-.68 1.23-1.39 2.53-1.39 2.71 0 3.21 1.78 3.21 4.09V18Z" />
            </svg>
          </Link>
        ) : null}
      </div>
    </article>
  );
}