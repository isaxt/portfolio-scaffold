"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { ProjectCard } from "@/components/ui/ProjectCard";
import type { ProjectCardData } from "@/lib/data/projects";

type Category = { name: string; projects: ProjectCardData[] };
type View = "grid" | "index";

const STORAGE_KEY = "work-view";

/**
 * Two ways through the same work: the image grid grouped by category, and a
 * dense index of every project on one screen (title, year, medium, category)
 * for people who already know what they are looking for.
 */
export function WorkViews({ categories }: { categories: Category[] }) {
  const [view, setView] = useState<View>("grid");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "grid" || saved === "index") setView(saved);
    } catch {
      /* storage unavailable: stay on the grid */
    }
  }, []);

  const choose = (next: View) => {
    setView(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  };

  const rows = categories
    .flatMap((c) => c.projects.map((p) => ({ ...p, category: c.name })))
    .sort((a, b) => Number(b.year) - Number(a.year));

  return (
    <>
      <Container className="flex items-baseline justify-between gap-6 pb-6">
        <p className="font-mono text-label uppercase tracking-[0.1em] text-ink-60">
          {rows.length} projects
        </p>
        <div role="group" aria-label="Layout" className="flex gap-4">
          {(["grid", "index"] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => choose(v)}
              className={clsx(
                "font-mono text-label uppercase tracking-[0.1em] underline-offset-[6px] transition-colors duration-200",
                view === v ? "text-signal underline" : "text-ink-60 hover:text-ink"
              )}
            >
              {v}
            </button>
          ))}
        </div>
      </Container>

      {view === "grid" ? (
        categories.map((category, i) => (
          <Section
            key={category.name}
            eyebrow={category.name}
            eyebrowVariant="category"
            spacing={i === 0 ? "default" : "tight"}
            className="border-t border-line"
          >
            <div className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {category.projects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </Section>
        ))
      ) : (
        <Container className="pb-section">
          <h2 className="sr-only">Index of all projects</h2>
          <ul className="border-t border-line">
            {rows.map((row) => (
              <li key={row.slug} className="border-b border-line">
                <Link
                  href={`/projects/${row.slug}`}
                  data-cursor="view"
                  data-cursor-label="View"
                  className="group grid grid-cols-[3.5rem_1fr] items-baseline gap-x-4 gap-y-1 py-3 sm:grid-cols-[4rem_minmax(0,1.4fr)_minmax(0,1fr)] lg:grid-cols-[4rem_minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]"
                >
                  <span className="font-mono text-label text-ink-60">{row.year}</span>
                  <span className="font-display text-[1.375rem] italic leading-tight text-ink transition-colors duration-200 group-hover:text-signal">
                    {row.title}
                  </span>
                  <span className="col-start-2 text-[0.9375rem] text-ink-60 sm:col-start-auto">
                    {row.medium}
                  </span>
                  <span className="hidden text-[0.9375rem] text-ink-60 lg:block">
                    {row.category}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      )}
    </>
  );
}
