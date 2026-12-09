export default function FAQItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  return (
    <details className="group border-b border-[var(--border)] py-4 last:border-b-0">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-left [&::-webkit-details-marker]:hidden">
        <span className="text-base font-medium sm:text-lg">{question}</span>
        <span className="text-xl text-[var(--muted)] group-open:hidden">+</span>
        <span className="hidden text-xl text-[var(--muted)] group-open:inline">−</span>
      </summary>
      <div>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-[var(--muted)] sm:text-base">
          {answer}
        </p>
      </div>
    </details>
  );
}