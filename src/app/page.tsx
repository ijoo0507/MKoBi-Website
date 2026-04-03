import Hero from "@/components/sections/hero";
import PlacementGrid from "@/components/sections/placement-grid";
import Container from "@/components/ui/container";
import Button from "@/components/ui/button";
import { homeHero, placementLogos, siteConfig } from "@/data/site";

export default function HomePage() {
  return (
    <>
      <Hero
        eyebrow={homeHero.eyebrow}
        title={homeHero.title}
        subtitle={homeHero.subtitle}
        primaryCta={homeHero.primaryCta}
        secondaryCta={homeHero.secondaryCta}
      />

      <PlacementGrid
        title="Member Placements"
        description="Our members have gone on to internships and full-time roles across a range of leading companies and industries."
        logos={placementLogos}
      />

      <Container className="pb-24">
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] px-6 py-10 sm:px-8 sm:py-12">
          <p className="text-sm font-medium uppercase tracking-[0.14em] text-[var(--muted)]">
            Join the community
          </p>

          <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">
            Learn more about MKoBi and take the next step when you are ready.
          </h2>

          <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--muted)]">
            Explore the club, meet the members, and review the application
            process for the next cycle.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/apply">Apply</Button>
            <Button href="/members" variant="secondary">
              Meet Members
            </Button>
          </div>

          <p className="mt-8 text-sm text-[var(--muted)]">{siteConfig.name}</p>
        </div>
      </Container>
    </>
  );
}