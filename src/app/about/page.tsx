import AboutGallery from "@/components/sections/about-gallery";
import Hero from "@/components/sections/hero";
import ValuesGrid from "@/components/sections/values-grid";
import Button from "@/components/ui/button";
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import { aboutGallery, aboutValues } from "@/data/site";

export default function AboutPage() {
  return (
    <>
      <Hero
        eyebrow="About"
        title="Built to Grow Together"
        subtitle="MKoBi was founded to create a space where Korean students can grow, 
        with long-term support built on trust, mentorship, and giving back."      />

      <ValuesGrid
        title="Our Three Pillars"
        description="The MKoBi experience is grounded in three core pillars that shape how members grow and support one another."
        items={aboutValues}
      />

      <AboutGallery
        title="Inside MKoBi"
        description="A look at the people, events, and moments that shape the club."
        items={aboutGallery}
      />

      <Container className="pb-24">
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] px-6 py-10 sm:px-8 sm:py-12">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Meet the members behind the community.
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--muted)]">
            Explore the people who shape MKoBi, from the executive board to the
            broader member network.
          </p>

          <div className="mt-8">
            <Button href="/members">View Members</Button>
          </div>
        </div>
      </Container>
    </>
  );
}