"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import clsx from "clsx";
import { Command } from "lucide-react";
import { CommandPalette } from "./CommandPalette";

const LINKS: { href: string; label: string; short?: string }[] = [
  { href: "/projects", label: "Work" },
  { href: "/play", label: "Play" },
  { href: "/research", label: "Research/Writing", short: "Research" },
  { href: "/about", label: "About" },
];

export function Nav() {
  const pathname = usePathname();
  const [paletteOpen, setPaletteOpen] = useState(false);

  return (
    <>
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-3 sm:top-6"
        aria-label="Primary"
      >
        <div className="pointer-events-auto flex max-w-full items-center gap-0.5 rounded-full border border-line bg-paper/80 px-1.5 py-1.5 sm:gap-1 sm:px-2 sm:py-2 shadow-[0_1px_0_rgba(20,24,27,0.04)] backdrop-blur">
          <Link
            href="/"
            className="whitespace-nowrap px-2 font-display italic text-body-lg text-signal hover:text-signal-dark sm:px-3"
          >
            <span className="sm:hidden">Isa</span>
            <span className="hidden sm:inline">Isabella Tedesco</span>
          </Link>
          <span className="h-4 w-px bg-line" />
          {LINKS.map((link) => {
            const active = pathname?.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  "relative whitespace-nowrap rounded-full px-2 py-1.5 font-mono text-label uppercase tracking-[0.08em] transition-colors duration-400 sm:px-3 sm:tracking-[0.12em]",
                  active ? "text-ink" : "text-ink-60 hover:text-ink"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-panel"
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
                {link.short ? (
                  <>
                    <span className="relative sm:hidden">{link.short}</span>
                    <span className="relative hidden sm:inline">{link.label}</span>
                  </>
                ) : (
                  <span className="relative">{link.label}</span>
                )}
              </Link>
            );
          })}
          <span className="hidden h-4 w-px bg-line sm:block" />
          <button
            onClick={() => setPaletteOpen(true)}
            className="hidden items-center sm:flex gap-1.5 rounded-full px-3 py-1.5 text-ink-60 hover:text-ink"
            aria-label="Open command palette"
          >
            <Command size={13} strokeWidth={1.75} />
            <span className="font-mono text-label uppercase tracking-[0.12em]">K</span>
          </button>
        </div>
      </motion.nav>

      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} links={LINKS} />
    </>
  );
}
