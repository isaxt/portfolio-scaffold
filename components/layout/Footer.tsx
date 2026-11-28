import { Container } from "./Container";
import { SITE } from "@/lib/data/site";

/**
 * Site footer. Server component, so "Last updated" is the date of the last
 * build/deploy and never needs hand-editing.
 */
export function Footer() {
  const updated = new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const links = [
    SITE.email && { label: "Email", href: `mailto:${SITE.email}` },
    SITE.linkedin && { label: "LinkedIn", href: SITE.linkedin, external: true },
    SITE.github && { label: "GitHub", href: SITE.github, external: true },
    SITE.resume && { label: "Resume", href: SITE.resume, external: true },
  ].filter(Boolean) as { label: string; href: string; external?: boolean }[];

  return (
    <footer className="border-t border-line">
      <Container className="py-16 sm:py-20">
        <p className="max-w-2xl font-display text-display-md italic text-signal">
          Thanks for stopping by. I&rsquo;m always up for a conversation
          about interfaces, research, or whatever you&rsquo;re building.
        </p>

        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="font-mono text-label uppercase tracking-[0.12em] text-ink transition-colors duration-400 hover:text-signal"
              >
                {link.label}
                {link.external && <span aria-hidden> ↗</span>}
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-12 font-mono text-caption text-ink-60">
          Designed &amp; coded by Isa · Last updated {updated}
        </p>
      </Container>
    </footer>
  );
}
