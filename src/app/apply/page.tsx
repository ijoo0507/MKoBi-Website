import Hero from "@/components/sections/hero";
import Timeline from "@/components/sections/timeline";
import FAQItem from "@/components/ui/faq-item";
import Button from "@/components/ui/button";
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import { applicationTimeline, faqs } from "@/data/site";

export default function ApplyPage() {
  return (
    <>
      <Hero
        eyebrow="Apply"
        title="Learn more about the recruitment process and how to join MKoBi."
        subtitle="Explore the application timeline, expectations, and frequently asked questions."
      />

      <Timeline
        title="Recruitment Timeline"
        description="A general overview of the application process for the Fall 2026 cycle."
        items={applicationTimeline}
        ctaHref="https://docs.google.com/forms/d/e/1FAIpQLSdnKUjBCC3SumvWbGXrxaqjqqlIwJBReWpWZrkh7nRH2sLkkQ/viewform?usp=dialog"
        ctaLabel="Interest Form"
      />

      <Container className="py-20">
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] px-6 py-10 sm:px-8 sm:py-12">
          <SectionHeading
            title="What we look for"
            description="We value students who are thoughtful, motivated, collaborative, and committed to growing within a professional community."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {[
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
            ].map((item) => (
              <div key={item.title}>
                <h3 className="text-xl font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-3 text-base leading-7 text-[var(--muted)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <Button href="https://docs.google.com/forms/d/e/1FAIpQLSfXMJWyGqUGIMDYI1xRuF5w-RJZYGLaf75H7Qh11BMmi6j0Iw/viewform?usp=header">
              Start Application
            </Button>
          </div>
        </div>
      </Container>

      <Container className="pb-24">
        <SectionHeading
          title="Frequently Asked Questions"
          description="A few common questions from prospective applicants."
        />

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-6 py-2 sm:px-8">
          {faqs.map((item) => (
            <FAQItem
              key={item.question}
              question={item.question}
              answer={item.answer}
            />
          ))}
        </div>
      </Container>
    </>
  );
}