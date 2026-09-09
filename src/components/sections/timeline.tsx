import Button from "@/components/ui/button";
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import type { TimelineItem } from "@/types/site";

type CtaVariant = "primary" | "secondary";

export default function Timeline({
  title,
  description,
  items,
  ctaHref,
  ctaLabel,
  ctaVariant = "primary",
  secondaryCtaHref,
  secondaryCtaLabel,
  secondaryCtaVariant = "secondary",
}: {
  title: string;
  description?: string;
  items: TimelineItem[];
  ctaHref?: string;
  ctaLabel?: string;
  ctaVariant?: CtaVariant;
  secondaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaVariant?: CtaVariant;
}) {
  return (
    <Container className="py-20">
      <SectionHeading title={title} description={description} />

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {items.map((item) => (
          <div
            key={`${item.title}-${item.date}`}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
          >
            <p className="text-sm font-medium uppercase tracking-[0.12em] text-[var(--muted)]">
              {item.date}
            </p>
            <h3 className="mt-3 text-xl font-semibold tracking-tight">
              {item.title}
            </h3>
            {item.details ? (
              <p className="mt-3 text-sm leading-7 text-[var(--muted)] sm:text-base">
                {item.details}
              </p>
            ) : null}
          </div>
        ))}
      </div>

      {(ctaHref && ctaLabel) || (secondaryCtaHref && secondaryCtaLabel) ? (
        <div className="mt-10 flex flex-wrap gap-4">
          {ctaHref && ctaLabel ? (
            <Button href={ctaHref} variant={ctaVariant}>
              {ctaLabel}
            </Button>
          ) : null}
          {secondaryCtaHref && secondaryCtaLabel ? (
            <Button href={secondaryCtaHref} variant={secondaryCtaVariant}>
              {secondaryCtaLabel}
            </Button>
          ) : null}
        </div>
      ) : null}
    </Container>
  );
}