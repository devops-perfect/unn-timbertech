"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ARCHITECTURAL_EASE } from "@/components/ui/motion-primitives";

interface SectionHeadingProps {
  label: string;
  heading: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
  headingAs?: "h1" | "h2" | "h3";
}

export function SectionHeading({
  label,
  heading,
  description,
  align = "left",
  tone = "dark",
  className,
  headingAs: Heading = "h2",
}: SectionHeadingProps) {
  const isLight = tone === "light";
  const MotionHeading =
    Heading === "h1" ? motion.h1 : Heading === "h3" ? motion.h3 : motion.h2;

  return (
    <div
      className={cn(
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
        className
      )}
    >
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.55, delay: 0, ease: ARCHITECTURAL_EASE }}
        className={cn(
          "inline-flex items-center gap-3 font-accent text-[13px] font-semibold uppercase tracking-[0.14em]",
          isLight ? "text-white/75" : "text-navy"
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "inline-block h-[1px] w-7",
            isLight ? "bg-white/45" : "bg-navy/45"
          )}
        />
        <span>{label}</span>
      </motion.p>

      <MotionHeading
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.65, delay: 0.08, ease: ARCHITECTURAL_EASE }}
        className={cn(
          "mt-5 font-heading font-semibold leading-[1.12] tracking-[0.005em]",
          Heading === "h1"
            ? "text-4xl sm:text-5xl lg:text-[3.5rem]"
            : "text-3xl sm:text-4xl lg:text-[2.625rem]",
          isLight ? "text-white" : "text-charcoal"
        )}
      >
        {heading}
      </MotionHeading>

      {description ? (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.65, delay: 0.16, ease: ARCHITECTURAL_EASE }}
          className={cn(
            "mt-5 text-[15px] leading-[1.75] sm:text-base",
            isLight ? "text-white/75" : "text-body-text"
          )}
        >
          {description}
        </motion.p>
      ) : null}
    </div>
  );
}
