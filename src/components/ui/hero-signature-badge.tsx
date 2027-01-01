"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ARCHITECTURAL_EASE } from "@/components/ui/motion-primitives";

export interface SignatureLogoProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  imageClassName?: string;
}

/**
 * Refined brand signature overlaid near the bottom-right corner of product hero images.
 * Features a subtle 1.2s perimeter border draw in brand navy (#28377F) and light white/grey.
 */
export function HeroSignatureBadge({
  src,
  alt,
  width,
  height,
  imageClassName = "h-[31px] sm:h-[40px] lg:h-[46px]",
}: SignatureLogoProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.55, delay: 0.2, ease: ARCHITECTURAL_EASE }}
      className="group absolute bottom-3 right-3 z-10 rounded-[2px] border border-[#E7E7E7]/80 bg-white/90 px-3 py-2 backdrop-blur-[1px] transition-colors duration-300 hover:bg-white sm:bottom-5 sm:right-5 sm:px-3.5 sm:py-2.5"
    >
      {/* Subtle animated perimeter border drawing in brand navy (#28377F) */}
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.55, delay: 0.25, ease: ARCHITECTURAL_EASE }}
        className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] origin-left bg-[#28377F]/60 transition-colors duration-300 group-hover:bg-[#28377F]"
      />
      <motion.span
        aria-hidden="true"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 0.45, delay: 0.45, ease: ARCHITECTURAL_EASE }}
        className="pointer-events-none absolute inset-y-0 right-0 w-[1.5px] origin-top bg-[#28377F]/60 transition-colors duration-300 group-hover:bg-[#28377F]"
      />
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.55, delay: 0.6, ease: ARCHITECTURAL_EASE }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-right bg-[#28377F]/60 transition-colors duration-300 group-hover:bg-[#28377F]"
      />
      <motion.span
        aria-hidden="true"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 0.45, delay: 0.78, ease: ARCHITECTURAL_EASE }}
        className="pointer-events-none absolute inset-y-0 left-0 w-[1.5px] origin-bottom bg-[#28377F]/60 transition-colors duration-300 group-hover:bg-[#28377F]"
      />

      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority
        className={`relative block w-auto object-contain ${imageClassName}`}
      />
    </motion.div>
  );
}
