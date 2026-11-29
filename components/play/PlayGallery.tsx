"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import clsx from "clsx";
import { Container } from "@/components/layout/Container";
import { PLAY_KINDS, type PlayKind, type PlayPiece } from "@/lib/data/play";

export type SizedImage = { src: string; width: number; height: number };
export type SizedPiece = Omit<PlayPiece, "images"> & { images: SizedImage[] };

const caption = (title: string, year?: string) => (year ? `${title} · ${year}` : title);

export function PlayGallery({ pieces: all }: { pieces: SizedPiece[] }) {
  const [filter, setFilter] = useState<PlayKind | "All">("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // Only offer chips for kinds that actually have work in them.
  const kinds = PLAY_KINDS.filter((k) => all.some((p) => p.kind === k));
  const pieces = filter === "All" ? all : all.filter((p) => p.kind === filter);

  // Flattened, in display order, for lightbox next/prev navigation.
  const flat = useMemo(
    () => pieces.flatMap((p) => p.images.map((img) => ({ ...img, caption: caption(p.title, p.year) }))),
    [pieces]
  );

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (activeIndex === null) return;
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") setActiveIndex((i) => (i === null ? i : (i + 1) % flat.length));
      if (e.key === "ArrowLeft") setActiveIndex((i) => (i === null ? i : (i - 1 + flat.length) % flat.length));
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, flat.length]);

  const active = activeIndex !== null ? flat[activeIndex] : undefined;

  return (
    <div className="pt-40">
      <Container className="border-b border-line pb-16">
        <p className="label-caps mb-4">Play</p>
        <h1 className="font-display text-display-lg italic text-signal">Playground</h1>
        <p className="mt-3 max-w-prose text-body-lg text-ink-60">
          Drawings, prints, mixed media, sketchbook pages and the experiments
          that don&rsquo;t fit in a case study.
        </p>

        {kinds.length > 1 && (
          <LayoutGroup>
            <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter work">
              {(["All", ...kinds] as const).map((k) => (
                <button
                  key={k}
                  onClick={() => setFilter(k)}
                  aria-pressed={filter === k}
                  className={clsx(
                    "relative rounded-full border px-4 py-1.5 font-mono text-label uppercase tracking-[0.1em] transition-colors duration-400",
                    filter === k ? "border-ink text-ink" : "border-line text-ink-60 hover:text-ink"
                  )}
                >
                  {filter === k && (
                    <motion.span
                      layoutId="play-filter"
                      className="absolute inset-0 rounded-full bg-panel"
                      transition={{ duration: 0.25, ease: [0.65, 0, 0.35, 1] }}
                    />
                  )}
                  <span className="relative">{k}</span>
                </button>
              ))}
            </div>
          </LayoutGroup>
        )}
      </Container>

      <Container className="py-20">
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          {pieces.map((piece) => {
            const flatStart = flat.findIndex((f) => f.src === piece.images[0]?.src);
            const series = piece.images.length > 1;
            return (
              <figure key={piece.id} className="mb-8 break-inside-avoid">
                {/* Every image keeps its own aspect ratio. In a series, each one's
                    flex-grow is its width/height ratio, so they share one height
                    and nothing gets cropped. */}
                <div className={clsx("overflow-hidden rounded-sm", series && "flex items-start gap-1")}>
                  {piece.images.map((img, i) => (
                    <button
                      key={img.src}
                      onClick={() => setActiveIndex(flatStart + i)}
                      data-cursor="view"
                      data-cursor-label="View"
                      aria-label={`Open ${piece.title}${series ? `, image ${i + 1}` : ""}`}
                      className="block min-w-0 overflow-hidden"
                      style={series ? { flex: `${img.width / img.height} 1 0%` } : undefined}
                    >
                      <Image
                        src={img.src}
                        alt={piece.title}
                        width={img.width}
                        height={img.height}
                        sizes={
                          series
                            ? "(min-width: 1024px) 12vw, (min-width: 640px) 17vw, 33vw"
                            : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        }
                        className="h-auto w-full transition-transform duration-500 ease-signature hover:scale-[1.03]"
                      />
                    </button>
                  ))}
                </div>
                <figcaption className="mt-3 flex items-baseline justify-between gap-4 font-mono text-caption uppercase tracking-[0.08em]">
                  <span className="text-ink-60">{piece.title}</span>
                  <span className="shrink-0 text-ink-40">
                    {piece.kind}
                    {piece.year ? ` · ${piece.year}` : ""}
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </Container>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-ink/95 p-8"
            role="dialog"
            aria-modal="true"
            aria-label={active.caption}
          >
            <div
              className="relative flex max-h-[80vh] w-full max-w-3xl items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={active.src}
                alt={active.caption}
                width={active.width}
                height={active.height}
                className="max-h-[80vh] w-auto object-contain"
              />
            </div>
            <p className="absolute bottom-8 left-1/2 max-w-[90vw] -translate-x-1/2 truncate text-center font-mono text-caption uppercase tracking-[0.1em] text-white/80">
              {active.caption}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
