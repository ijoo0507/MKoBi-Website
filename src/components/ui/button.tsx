import Link from "next/link";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "onBand";
  className?: string;
};

const variants = {
  primary:
    "bg-[var(--button-primary-bg)] text-[var(--button-primary-text)] hover:opacity-90",
  secondary:
    "border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:bg-[var(--surface-2)]",
  // Maize on navy, for use inside the navy hero band in either theme.
  onBand: "bg-[var(--maize)] text-[var(--navy)] hover:brightness-95",
};

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonProps) {
  const isExternal = href.startsWith("http");

  return (
    <Link
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer" : undefined}
      className={`inline-flex min-h-11 items-center justify-center rounded-md px-5 py-2.5 text-sm font-semibold transition sm:text-base ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
