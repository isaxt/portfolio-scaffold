"use client";

import { motion } from "framer-motion";
import clsx from "clsx";
import type { ReactNode } from "react";
import { Container } from "./Container";
import { revealUp } from "@/components/motion/tokens";

/**
 * Vertical rhythm is set per section instead of one padding everywhere:
 * - "default": the standard gap between unrelated sections
 * - "tight":   for sections that continue the one above (category after category)
 * - "loose":   for a change of register, like moving from work to personal things
 *
 * The scroll reveal is opt-in. Most content is simply there when you arrive;
 * motion is kept for the places where it adds something.
 */
const SPACING = {
  default: "py-section",
  tight: "py-[clamp(2rem,4vw,3.5rem)]",
  loose: "py-[clamp(4rem,9vw,8rem)]",
} as const;

export function Section({
  children,
  eyebrow,
  eyebrowVariant = "label",
  spacing = "default",
  reveal = false,
  className,
  id,
}: {
  children: ReactNode;
  eyebrow?: string;
  /** "label": mono uppercase caption. "category": italic serif accent, matching .work-category labels. */
  eyebrowVariant?: "label" | "category";
  spacing?: keyof typeof SPACING;
  reveal?: boolean;
  className?: string;
  id?: string;
}) {
  const inner = (
    <Container>
      {eyebrow && eyebrowVariant === "category" && (
        <h2 className="mb-6 font-display text-display-sm italic text-signal">{eyebrow}</h2>
      )}
      {eyebrow && eyebrowVariant === "label" && <h2 className="label-caps mb-6">{eyebrow}</h2>}
      {children}
    </Container>
  );

  if (!reveal) {
    return (
      <section id={id} className={clsx(SPACING[spacing], className)}>
        {inner}
      </section>
    );
  }

  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-15% 0px" }}
      variants={revealUp}
      className={clsx(SPACING[spacing], className)}
    >
      {inner}
    </motion.section>
  );
}
