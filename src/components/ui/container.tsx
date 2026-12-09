export default function Container({
  children,
  className = "",
  as: Tag = "section",
  ...rest
}: {
  children: React.ReactNode;
  className?: string;
  as?: "section" | "div";
} & React.HTMLAttributes<HTMLElement>) {
  return (
    <Tag
      className={`mx-auto w-full max-w-6xl px-4 sm:px-8 lg:px-10 ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
