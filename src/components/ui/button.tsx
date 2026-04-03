import Link from "next/link";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
};

export default function Button({
  href,
  children,
  variant = "primary",
}: ButtonProps) {
  const isExternal = href.startsWith("http");

  const primaryStyle = {
    backgroundColor: "var(--button-primary-bg)",
    color: "var(--button-primary-text)",
  };

  const secondaryStyle = {
    backgroundColor: "var(--surface)",
    color: "var(--foreground)",
    borderColor: "var(--border)",
  };

  return (
    <Link
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer" : undefined}
      className={`inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-medium transition sm:text-base ${
        variant === "primary"
          ? "hover:opacity-90"
          : "border hover:bg-[var(--surface-2)]"
      }`}
      style={variant === "primary" ? primaryStyle : secondaryStyle}
    >
      {children}
    </Link>
  );
}