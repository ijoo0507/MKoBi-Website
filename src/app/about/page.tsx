import AboutGallery from "@/components/sections/about-gallery";
import Hero from "@/components/sections/hero";
import Button from "@/components/ui/button";
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import { aboutGallery, aboutValues } from "@/data/site";

export default function AboutPage() {
  return (
    <>
      <Hero
        title="Built to grow together"
        subtitle="MKoBi was founded to create a space where Korean students can grow, with long-term support built on trust, mentorship, and giving back."
      >
        <div className="mt-10 sm:mt-12">
          <AboutGallery items={aboutGallery} />
        </div>
      </Hero>

      <Container aria-labelledby="pillars-title" className="py-16 sm:py-20">
        <SectionHeading id="pillars-title" title="Our three pillars" />
        <ul className="grid gap-8 md:grid-cols-3">
          {aboutValues.map((item) => (
            <li key={item.title}>
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 text-base leading-7 text-[var(--muted)]">{item.description}</p>
            </li>
          ))}
        </ul>
      </Container>

      <Container className="pb-24">
        <div className="flex flex-col items-start justify-between gap-6 border-t border-[var(--border)] pt-10 sm:flex-row sm:items-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Meet our members</h2>
          <Button href="/members">View members</Button>
        </div>
      </Container>
    </>
  );
}
