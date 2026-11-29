"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

/**
 * "Current interests": the low-poly portrait with six gadgets around it.
 * Each gadget can be dragged anywhere inside the frame, and shows a short
 * caption tying it back to a project.
 *
 * Desktop: hover or keyboard focus shows the caption.
 * Touch: tap toggles it (a drag doesn't count as a tap), tapping
 * anywhere else closes it.
 */

type Gadget = {
  id: string;
  src: string;
  alt: string;
  interest: string; // tooltip heading
  caption: string;
  angle: number; // starting position around the portrait, in degrees
};

const GADGETS: Gadget[] = [
  {
    id: "arduino",
    src: "/photos/arduino.png",
    alt: "Arduino",
    interest: "Physical computing",
    caption: "Ran the screen inside tender evidence and the touch sensors in my knitted textiles.",
    angle: 0,
  },
  {
    id: "ipod",
    src: "/photos/ipod.png",
    alt: "iPod",
    interest: "Music",
    caption: "Currently on repeat: 6arelyhuman, asteria, kets4eki.",
    angle: 60,
  },
  {
    id: "headset",
    src: "/photos/meta_headset.png",
    alt: "Meta Quest headset",
    interest: "XR",
    caption: "Where Dream.ee and Unsubtle live. Both were built for Quest 3.",
    angle: 120,
  },
  {
    id: "mac",
    src: "/photos/old_mac.png",
    alt: "Old Macintosh",
    interest: "The early web",
    caption: "The hand-coded early web I keep going back to. See web archeology.",
    angle: 180,
  },
  {
    id: "projector",
    src: "/photos/projector.png",
    alt: "Projector",
    interest: "Projection and light",
    caption: "Threw light onto fabric for bits and pieces and the grounding of touch.",
    angle: 240,
  },
  {
    id: "gameboy",
    src: "/photos/game_boy.png",
    alt: "Game Boy",
    interest: "Pixels and small screens",
    caption: "Also the little icon in your browser tab.",
    angle: 300,
  },
];

const RADIUS = 42; // percent of the frame

export function PortraitOrbit() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const reduced = useReducedMotion();

  // Close an open caption when tapping/clicking anywhere outside a gadget.
  useEffect(() => {
    function handlePointerDown(e: PointerEvent) {
      if (!(e.target as HTMLElement).closest("[data-gadget]")) setActive(null);
    }
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  return (
    <div className="mx-auto w-full max-w-md">
      <div ref={frameRef} className="relative aspect-square w-full select-none">
        {/* Portrait */}
        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute inset-[12%] overflow-hidden rounded-full bg-cream"
        >
          <Image
            src="/photos/isa_low_poly.png"
            alt="Isabella Tedesco"
            fill
            sizes="400px"
            className="object-cover"
            priority
          />
        </motion.div>

        {/* Gadgets */}
        {GADGETS.map((g, i) => {
          const rad = ((g.angle - 90) * Math.PI) / 180;
          const x = 50 + RADIUS * Math.cos(rad);
          const y = 50 + RADIUS * Math.sin(rad);
          const isOpen = active === g.id;
          // keep captions on screen near the left/right edges
          const align =
            x < 35 ? "left-0" : x > 65 ? "right-0" : "left-1/2 -translate-x-1/2";

          return (
            // Static wrapper does the positioning so Framer's drag transform
            // on the button never fights the centering translate.
            <div
              key={g.id}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${x}%`, top: `${y}%`, zIndex: isOpen ? 30 : 10 }}
            >
              <motion.button
                type="button"
                data-gadget
                aria-label={`${g.interest}: ${g.caption}`}
                aria-expanded={isOpen}
                drag
                dragConstraints={frameRef}
                dragMomentum={false}
                dragElastic={0.12}
                whileDrag={{ scale: 1.1, rotate: -4 }}
                whileHover={reduced ? undefined : { scale: 1.06 }}
                onHoverStart={() => setActive(g.id)}
                onHoverEnd={() => setActive((a) => (a === g.id ? null : a))}
                onFocus={(e) => {
                  // keyboard focus only; taps are handled by onTap
                  if (e.currentTarget.matches(":focus-visible")) setActive(g.id);
                }}
                onBlur={() => setActive((a) => (a === g.id ? null : a))}
                onTap={(e) => {
                  // mouse already shows captions on hover; taps toggle on touch
                  if ((e as PointerEvent).pointerType !== "mouse") {
                    setActive((a) => (a === g.id ? null : g.id));
                  }
                }}
                initial={reduced ? false : { opacity: 0, scale: 0.4 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="relative block h-12 w-12 cursor-grab touch-none rounded-md active:cursor-grabbing sm:h-16 sm:w-16"
              >
                <Image
                  src={g.src}
                  alt=""
                  fill
                  sizes="64px"
                  draggable={false}
                  className="pointer-events-none object-contain drop-shadow-[0_4px_6px_rgba(26,23,20,0.12)]"
                />
                {isOpen && (
                  <motion.span
                    role="tooltip"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className={`pointer-events-none absolute top-full mt-2 block w-52 rounded-md border border-line bg-paper/95 px-3 py-2.5 text-left shadow-sm backdrop-blur ${align}`}
                  >
                    <span className="block font-mono text-label uppercase tracking-[0.1em] text-signal">
                      {g.interest}
                    </span>
                    <span className="mt-1 block text-caption leading-snug text-ink">
                      {g.caption}
                    </span>
                  </motion.span>
                )}
              </motion.button>
            </div>
          );
        })}
      </div>

      <p className="mt-6 text-center font-mono text-label uppercase tracking-[0.12em] text-ink-60">
        Current interests
      </p>
    </div>
  );
}
