"use client";

import * as React from "react";
import { motion, MotionConfig } from "framer-motion";
import { cn } from "@/lib/utils";

export const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Subtle fade-in applied on page load and route navigation via app/template.tsx */
export function PageEntrance({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.52, ease: ARCHITECTURAL_EASE }}
    >
      {children}
    </motion.div>
  );
}

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
}

/** Below-the-fold gentle fade-up (runs once when entering viewport) */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 16,
  duration = 0.65,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration, delay, ease: ARCHITECTURAL_EASE }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

/** Above-the-fold hero text stagger entrance */
export function HeroEntrance({
  children,
  className,
  delay = 0,
  y = 16,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.68, delay, ease: ARCHITECTURAL_EASE }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

/** Above-the-fold premium image reveal: soft fade + subtle upward glide */
export function ImageReveal({
  children,
  className,
  delay = 0.14,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.78, delay, ease: ARCHITECTURAL_EASE }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

/** Below-the-fold image reveal for product & editorial sections (runs once) */
export function InViewImageReveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.76, delay, ease: ARCHITECTURAL_EASE }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
