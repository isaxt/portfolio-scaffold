"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import type { ProjectCardData } from "@/lib/data/projects";

/**
 * Image well with a gentle hover zoom, and the project's title, one-line hook
 * and "Year · Medium" always visible underneath, so the card reads the same on
 * touch screens as it does with a mouse.
 *
 * Takes only the fields it shows (see toCard in projects.ts). Passing the
 * whole Project would ship every case study to the browser on every page
 * that lists cards, because this is a client component.
 */
export function ProjectCard({ project }: { project: ProjectCardData }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      data-cursor="view"
      data-cursor-label="View"
      className="group block"
    >
      <motion.article
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-cream">
          {project.cardImage ? (
            <Image
              src={project.cardImage}
              alt=""
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 ease-signature group-hover:scale-[1.04]"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-mono text-label uppercase tracking-[0.1em] text-ink-40">
                {project.slug}.jpg
              </span>
            </div>
          )}
        </div>

        <div className="mt-3">
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-ink-60">
            {project.year} · {project.medium}
          </p>
          <h3 className="mt-1.5 font-display text-[1.375rem] italic leading-tight text-ink transition-colors duration-400 group-hover:text-signal">
            {project.title}
          </h3>
          <p className="mt-1 text-[0.9375rem] leading-snug text-ink-60">{project.hook}</p>
        </div>
      </motion.article>
    </Link>
  );
}
