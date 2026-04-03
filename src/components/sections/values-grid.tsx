import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import type { ValueItem } from "@/types/site";

export default function ValuesGrid({
  title,
  description,
  items,
}: {
  title: string;
  description?: string;
  items: ValueItem[];
}) {
  return (
    <Container className="py-20">
      <SectionHeading title={title} description={description} />

      <div className="grid gap-6 md:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
          >
            <h3 className="text-xl font-semibold tracking-tight">{item.title}</h3>
            <p className="mt-3 text-base leading-7 text-[var(--muted)]">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </Container>
  );
}