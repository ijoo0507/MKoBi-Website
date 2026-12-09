import Container from "@/components/ui/container";
import { navItems, siteConfig } from "@/data/site";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[var(--band-bg)] text-[var(--band-fg)]">
      <Container as="div" className="py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Image
              src="/images/brand/mkobi-logo-white.png"
              alt={siteConfig.shortName}
              width={720}
              height={180}
              className="h-8 w-auto"
            />
            <p className="mt-3 text-sm text-[var(--band-muted)]">{siteConfig.name}</p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-5 inline-block break-all text-sm font-medium underline underline-offset-4 hover:no-underline"
            >
              {siteConfig.email}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-x-14 gap-y-3 text-sm">
            <nav aria-label="Footer" className="flex flex-col gap-3">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="text-[var(--band-muted)] hover:text-[var(--band-fg)]">
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="flex flex-col gap-3">
              <a href={siteConfig.instagram} target="_blank" rel="noreferrer" className="text-[var(--band-muted)] hover:text-[var(--band-fg)]">
                Instagram
              </a>
              <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" className="text-[var(--band-muted)] hover:text-[var(--band-fg)]">
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <p className="mt-12 border-t border-white/10 pt-6 text-xs text-[var(--band-muted)]">
          © {new Date().getFullYear()} {siteConfig.name} at the University of Michigan
        </p>
      </Container>
    </footer>
  );
}
