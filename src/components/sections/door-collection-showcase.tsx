"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { DOOR_SHOWCASE_ITEMS } from "@/data/site-content";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ImageCornerFrame } from "@/components/ui/image-corner-frame";
import { ARCHITECTURAL_EASE, Reveal } from "@/components/ui/motion-primitives";

const AUTO_ADVANCE_MS = 5000;

export function DoorCollectionShowcase() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [isHovered, setIsHovered] = React.useState(false);
  const [isFocused, setIsFocused] = React.useState(false);
  const prefersReducedMotion = useReducedMotion();

  const items = DOOR_SHOWCASE_ITEMS;
  const total = items.length;
  const activeItem = items[activeIndex];
  const isPaused = isHovered || isFocused || Boolean(prefersReducedMotion);

  const selectIndex = React.useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  const goPrevious = React.useCallback(() => {
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  }, [total]);

  const goNext = React.useCallback(() => {
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  }, [total]);

  // Subtle 5-second auto-advance; resets cleanly whenever activeIndex changes
  React.useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [activeIndex, isPaused, total]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      goPrevious();
    } else if (event.key === "Home") {
      event.preventDefault();
      selectIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      selectIndex(total - 1);
    }
  };

  const handleFocusCapture = () => {
    setIsFocused(true);
  };

  const handleBlurCapture = (event: React.FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsFocused(false);
    }
  };

  const formattedCounter = `${activeItem.number} / ${String(total).padStart(
    2,
    "0"
  )}`;

  return (
    <section
      aria-label="Door Collection Showcase"
      className="border-t border-border-grey bg-white py-20 lg:py-28"
    >
      <Container size="wide">
        <SectionHeading
          label="Door Collection"
          heading="Explore our four signature door styles."
          description="Select a door series to preview designs, surface finishes, and profiles across the UNN DORS® range."
        />

        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={handleFocusCapture}
          onBlurCapture={handleBlurCapture}
          className="mt-14 grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-10 lg:gap-16"
        >
          {/* LEFT SIDE — Door Selection */}
          <Reveal className="md:col-span-5 lg:col-span-4">
            {/* Mobile horizontally scrollable selector */}
            <div
              role="tablist"
              aria-label="Select door series"
              onKeyDown={handleKeyDown}
              className="flex gap-2 overflow-x-auto border-b border-border-grey pb-3 md:hidden"
            >
              {items.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    id={`door-tab-mobile-${item.id}`}
                    aria-selected={isActive}
                    aria-controls={`door-panel-${item.id}`}
                    onClick={() => selectIndex(idx)}
                    className={cn(
                      "relative shrink-0 whitespace-nowrap px-3.5 py-2.5 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/40",
                      isActive
                        ? "text-navy-dark"
                        : "text-charcoal/60 hover:text-navy"
                    )}
                  >
                    <span className="font-accent text-[11px] font-semibold tracking-[0.14em] text-navy/80">
                      {item.number}
                    </span>
                    <span className="ml-2 font-accent text-sm font-medium">
                      {item.name}
                    </span>
                    {isActive ? (
                      <motion.span
                        layoutId="door-mobile-underline"
                        transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
                        className="absolute inset-x-0 -bottom-[13px] h-[2px] bg-navy"
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>

            {/* Tablet & Desktop vertical selector list */}
            <div
              role="tablist"
              aria-label="Select door series"
              aria-orientation="vertical"
              onKeyDown={handleKeyDown}
              className="hidden divide-y divide-border-grey border-t border-b border-border-grey md:flex md:flex-col"
            >
              {items.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    id={`door-tab-${item.id}`}
                    aria-selected={isActive}
                    aria-controls={`door-panel-${item.id}`}
                    onClick={() => selectIndex(idx)}
                    className={cn(
                      "group relative flex w-full flex-col items-start py-6 pl-5 pr-4 text-left transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/40",
                      isActive
                        ? "text-navy-dark"
                        : "text-charcoal/60 hover:text-charcoal"
                    )}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="door-active-bar"
                        transition={{ duration: 0.4, ease: ARCHITECTURAL_EASE }}
                        className="absolute inset-y-4 left-0 w-[2px] bg-navy"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-4 left-0 w-[2px] bg-transparent transition-colors duration-200 group-hover:bg-navy/20"
                      />
                    )}

                    <div className="flex items-baseline gap-3.5">
                      <span
                        className={cn(
                          "font-accent text-xs font-semibold tracking-[0.14em] transition-colors",
                          isActive ? "text-navy" : "text-muted-text"
                        )}
                      >
                        {item.number}
                      </span>
                      <span className="font-heading text-xl font-medium leading-[1.2] lg:text-[1.4rem]">
                        {item.name}
                      </span>
                    </div>

                    <p
                      className={cn(
                        "mt-2 pl-8 text-sm leading-[1.65] transition-colors",
                        isActive ? "text-body-text" : "text-muted-text/80"
                      )}
                    >
                      {item.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* RIGHT SIDE — Large Image Display + Controls */}
          <Reveal delay={0.1} className="md:col-span-7 lg:col-span-8">
            <ImageCornerFrame>
              <div
                id={`door-panel-${activeItem.id}`}
                role="tabpanel"
                aria-labelledby={`door-tab-${activeItem.id}`}
                className="relative flex h-[280px] w-full items-center justify-center overflow-hidden bg-light-grey/45 p-4 sm:h-[380px] sm:p-6 lg:h-[460px] lg:p-8"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeItem.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.68, ease: ARCHITECTURAL_EASE }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={activeItem.image}
                      alt={activeItem.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 65vw"
                      className="object-contain object-center"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </ImageCornerFrame>

            {/* Counter & Arrow Navigation */}
            <div className="mt-6 flex items-center justify-between border-t border-border-grey pt-5">
              <div className="flex items-center gap-4">
                <span
                  aria-live="polite"
                  className="font-accent text-sm font-semibold tabular-nums tracking-[0.12em] text-navy"
                >
                  {formattedCounter}
                </span>
                <span
                  aria-hidden="true"
                  className="hidden h-[1px] w-6 bg-border-grey sm:inline-block"
                />
                <span className="hidden font-accent text-sm font-medium text-charcoal sm:inline">
                  {activeItem.name}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={goPrevious}
                  aria-label="Previous door"
                  className="inline-flex h-10 w-10 items-center justify-center border border-border-grey bg-white text-charcoal transition-all duration-200 hover:border-navy hover:bg-navy hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/40"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next door"
                  className="inline-flex h-10 w-10 items-center justify-center border border-border-grey bg-white text-charcoal transition-all duration-200 hover:border-navy hover:bg-navy hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/40"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
