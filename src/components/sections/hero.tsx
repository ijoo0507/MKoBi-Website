import Button from "@/components/ui/button";
import Container from "@/components/ui/container";

type HeroProps = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  primaryCta?: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
};

export default function Hero({
  eyebrow,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
}: HeroProps) {
  return (
    <Container className="py-24 sm:py-28 lg:py-36">
      <div className="max-w-4xl">
        {eyebrow ? (
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.14em] text-[var(--muted)]">
            {eyebrow}
          </p>
        ) : null}

        <h1 className="max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
          {title}
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">
          {subtitle}
        </p>

        {(primaryCta || secondaryCta) && (
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {primaryCta ? (
              <Button href={primaryCta.href}>{primaryCta.label}</Button>
            ) : null}

            {secondaryCta ? (
              <Button href={secondaryCta.href} variant="secondary">
                {secondaryCta.label}
              </Button>
            ) : null}
          </div>
        )}
      </div>
    </Container>
  );
}