import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/button";

type HomeHeroProps = {
  eyebrow: string;
  title: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  image: { src: string; alt: string };
};

// Left padding that lines the text up with the rest of the page's container.
const alignLeft = "md:pl-[max(2rem,calc((100vw-72rem)/2+2.5rem))]";

export default function HomeHero({
  eyebrow,
  title,
  primaryCta,
  secondaryCta,
  image,
}: HomeHeroProps) {
  return (
    <section
      aria-labelledby="hero-title"
      className="bg-[var(--band-bg)] text-[var(--band-fg)] md:grid md:min-h-[min(46vw,800px)] md:grid-cols-2"
    >
      <div className={`flex flex-col justify-center px-4 py-14 sm:px-8 sm:py-16 md:pr-12 ${alignLeft}`}>
        <h1
          id="hero-title"
          className="text-[2.6rem] font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
        >
          {title}
        </h1>
        <p className="mt-4 text-base text-[var(--band-muted)] sm:text-lg">{eyebrow}</p>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button href={primaryCta.href} variant="onBand">
            {primaryCta.label}
          </Button>
          {secondaryCta ? (
            <Link
              href={secondaryCta.href}
              className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--band-fg)] underline underline-offset-4 hover:no-underline sm:text-base"
            >
              {secondaryCta.label}
            </Link>
          ) : null}
        </div>
      </div>

      {/* Photo runs to the edges of the band: full-bleed right half on desktop,
          flush to the bottom on phones. Bottom-anchored so feet are never cut. */}
      <div className="relative aspect-[6/5] md:aspect-auto">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover object-bottom"
        />
      </div>
    </section>
  );
}
