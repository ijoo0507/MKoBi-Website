export default function SectionHeading({
  title,
  description,
  id,
  className = "",
}: {
  title: string;
  description?: string;
  id?: string;
  className?: string;
}) {
  return (
    <div className={`mb-8 max-w-3xl ${className}`}>
      <h2 id={id} className="text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-7 text-[var(--muted)] sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
