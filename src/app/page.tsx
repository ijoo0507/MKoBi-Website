import HomeHero from "@/components/sections/home-hero";
import LifeCarousel from "@/components/sections/life-carousel";
import NewestCohort from "@/components/sections/newest-cohort";
import PlacementMarquee from "@/components/sections/placement-marquee";
import {
  homeHero,
  lifeGallery,
  memberGroups,
  newestCohort,
  placementLogos,
} from "@/data/site";

export default function HomePage() {
  const cohort =
    memberGroups.find((g) => g.title === newestCohort.title) ?? memberGroups[0];

  return (
    <>
      <HomeHero {...homeHero} />

      <LifeCarousel
        title="Life at MKoBi"
        items={lifeGallery}
      />

      <PlacementMarquee
        title="Where our members go"
        description="Internships and full-time roles our members have landed."
        logos={placementLogos}
      />

      <NewestCohort cohort={cohort} image={newestCohort.image} />
    </>
  );
}
