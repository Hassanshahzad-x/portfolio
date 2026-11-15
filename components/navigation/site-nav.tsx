import Link from "next/link";
import { site } from "@/lib/content";
import { MobileMenu } from "./mobile-menu";
import { ThemeToggle } from "./theme-toggle";

export const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/work", label: "Projects / Case studies" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
] as const;

export function SiteNav() {
  return (
    <header className="nav-surface sticky top-0 z-40 border-b border-transparent backdrop-blur-md">
      <nav aria-label="Primary" className="shell flex h-(--nav-h) items-center justify-between gap-6">
        <Link href="/" className="font-display text-[1.125rem] font-semibold tracking-[-0.01em]">
          Hassan<span className="text-accent">·</span>Shahzad
          <span className="sr-only">, home</span>
        </Link>

        <ul className="hidden items-center gap-2 font-mono text-[0.8125rem] md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="rounded-full px-3 py-1.5 text-fg-2 transition-colors hover:bg-accent/12 hover:text-accent-ink"
              >
                {l.label.toLowerCase()}
              </Link>
            </li>
          ))}
          <li>
            <ThemeToggle />
          </li>
          <li>
            <a
              href={site.links.resume}
              className="press rounded-full border border-line-strong px-3.5 py-1.5 text-fg transition-colors hover:border-accent hover:bg-accent/12 hover:text-accent-ink"
            >
              résumé
            </a>
          </li>
        </ul>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <MobileMenu links={navLinks} resume={site.links.resume} />
        </div>
      </nav>
    </header>
  );
}
