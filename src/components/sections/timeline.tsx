import type { TimelineItem } from "@/types/site";

/** Stacked on small screens, four across on large screens. */
export default function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="grid gap-px overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, i) => (
        <li key={item.title} className="bg-[var(--surface)] p-5 sm:p-6">
          <p className="text-sm text-[var(--muted)]">
            {i + 1}. {item.date}
          </p>
          <h3 className="mt-1 text-lg font-semibold">{item.title}</h3>
          {item.details ? (
            <p className="mt-1 text-sm leading-6 text-[var(--muted)]">{item.details}</p>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
