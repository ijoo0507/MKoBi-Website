import Container from "@/components/ui/container";
import { navItems, siteConfig } from "@/data/site";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--background)]">
      <Container className="py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-md">
            <p className="text-base font-semibold tracking-tight">{siteConfig.name}</p>
            <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
              A professional community centered on mentorship, development, and long-term support.
            </p>
            <p className="mt-3 text-sm text-[var(--muted)]">{siteConfig.email}</p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-[var(--muted)]">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-[var(--foreground)]">
                {item.label}
              </Link>
            ))}
            <Link href={siteConfig.linkedin} target="_blank" className="hover:text-[var(--foreground)]">
              LinkedIn
            </Link>
            <Link href={siteConfig.instagram} target="_blank" className="hover:text-[var(--foreground)]">
              Instagram
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}