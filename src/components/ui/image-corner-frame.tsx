import * as React from "react";
import { cn } from "@/lib/utils";

interface ImageCornerFrameProps {
  children: React.ReactNode;
  className?: string;
  /** Color of the top-right bracket (use "white" when overlapping dark navy panels) */
  topRightTone?: "neutral" | "white";
}

/**
 * Minimal architectural top-right corner accent framing every content image.
 * The bracket sits cleanly outside the image perimeter so zero image pixels are covered.
 */
export function ImageCornerFrame({
  children,
  className,
  topRightTone = "neutral",
}: ImageCornerFrameProps) {
  return (
    <div className={cn("relative", className)}>
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -right-2.5 -top-2.5 z-10 h-10 w-10 border-r-2 border-t-2 sm:-right-3.5 sm:-top-3.5 sm:h-14 sm:w-14",
          topRightTone === "white" ? "border-white/55" : "border-[#D0D4DC]"
        )}
      />
      {children}
    </div>
  );
}
