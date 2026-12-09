import Hero from "@/components/sections/hero";
import Timeline from "@/components/sections/timeline";
import FAQItem from "@/components/ui/faq-item";
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import { applicationSteps, faqs, recruitment } from "@/data/site";

const lookFor = [
  {
    title: "Initiative",
    description:
      "We appreciate students who are proactive, curious, and willing to invest in their own growth.",
  },
  {
    title: "Community mindset",
    description:
      "MKoBi is built on mutual support, so we look for people who genuinely want to contribute to others.",
  },
  {
    title: "Professionalism",
    description:
      "Strong members approach opportunities with maturity, consistency, and respect for the people around them.",
  },
  {
    title: "Giving back",
    description:
      "We look for people who want to give back to the community and support the members who come after them.",
  },
];

export default function ApplyPage() {
  return (
    <>
      <Hero title="Apply" subtitle="We recruit a small cohort each semester." />

      <Container className="pb-16">
        <p
          role="status"
          className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 text-lg font-medium sm:p-6"
        >
          {recruitment.status}
        </p>
      </Container>

      <Container aria-labelledby="process-title" className="pb-20">
        <SectionHeading
          id="process-title"
          title="How recruitment works"
          description="Dates will be posted here and on Instagram."
        />
        <Timeline items={applicationSteps} />
      </Container>

      <Container aria-labelledby="lookfor-title" className="pb-20">
        <SectionHeading id="lookfor-title" title="What we look for" />
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {lookFor.map((item) => (
            <li key={item.title}>
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 text-base leading-7 text-[var(--muted)]">{item.description}</p>
            </li>
          ))}
        </ul>
      </Container>

      <Container aria-labelledby="faq-title" className="pb-24">
        <SectionHeading id="faq-title" title="FAQ" />
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-5 sm:px-8">
          {faqs.map((item) => (
            <FAQItem key={item.question} question={item.question} answer={item.answer} />
          ))}
        </div>
      </Container>
    </>
  );
}
