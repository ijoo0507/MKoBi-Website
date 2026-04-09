import Hero from "@/components/sections/hero";
import PlacementGrid from "@/components/sections/placement-grid";
import { homeHero, placementLogos } from "@/data/site";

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
    </>
  );
}