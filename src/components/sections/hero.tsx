import Container from "@/components/ui/container";

/** Page title block for About / Members / Apply. */
export default function Hero({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}) {
  return (
    <Container className="pb-10 pt-14 sm:pb-14 sm:pt-20">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
      {subtitle ? (
        <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--muted)]">{subtitle}</p>
      ) : null}
      {children}
    </Container>
  );
}
