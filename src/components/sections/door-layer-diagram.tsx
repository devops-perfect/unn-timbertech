"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { DOORS_PAGE } from "@/data/site-content";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ARCHITECTURAL_EASE, Reveal } from "@/components/ui/motion-primitives";

const ROLE_DESCRIPTIONS: Record<string, string> = {
  FACE: "Outer face veneer providing smooth surface finish and refined architectural appearance.",
  CORE: "Balanced structural core veneers cross-layered for dimensional strength and flatness.",
  FILLER:
    "Central seasoned timber filler providing mass, impact tolerance, screw holding, and insulation.",
};

export function DoorLayerDiagram() {
  const [activeLayer, setActiveLayer] = React.useState<number>(4);
  const selected =
    DOORS_PAGE.layers.find((layer) => layer.number === activeLayer) ??
    DOORS_PAGE.layers[3];

  return (
    <section className="border-t border-border-grey bg-off-white py-20 lg:py-28">
      <Container size="wide">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              label="Door Architecture"
              heading={DOORS_PAGE.layersHeading}
              description={DOORS_PAGE.layersSubtitle}
            />

            <Reveal delay={0.18} className="mt-8 border-t-2 border-navy bg-white p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selected.number}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.24, ease: ARCHITECTURAL_EASE }}
                >
                  <p className="font-accent text-[11px] font-semibold uppercase tracking-[0.15em] text-navy">
                    {selected.label} · {selected.role}
                  </p>
                  <p className="mt-3 text-[15px] leading-[1.7] text-body-text">
                    {ROLE_DESCRIPTIONS[selected.role]}
                  </p>
                </motion.div>
              </AnimatePresence>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="border border-border-grey bg-white p-6 sm:p-10">
              <p className="mb-6 font-accent text-[11px] font-semibold uppercase tracking-[0.15em] text-muted-text">
                Cross-Section Assembly (Select a layer to inspect)
              </p>

              <div className="space-y-2">
                {DOORS_PAGE.layers.map((layer) => {
                  const isActive = layer.number === activeLayer;

                  return (
                    <button
                      key={layer.number}
                      type="button"
                      onClick={() => setActiveLayer(layer.number)}
                      onMouseEnter={() => setActiveLayer(layer.number)}
                      className={cn(
                        "group flex w-full items-center gap-4 text-left transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/40",
                        isActive ? "opacity-100" : "opacity-80 hover:opacity-100"
                      )}
                    >
                      <div className="w-16 shrink-0 font-accent text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-text sm:w-20">
                        {layer.label}
                      </div>

                      <div
                        className={cn(
                          "relative flex-1 transition-all duration-200",
                          layer.thicknessClass,
                          layer.toneClass,
                          isActive
                            ? "ring-2 ring-navy ring-offset-2"
                            : "ring-0"
                        )}
                      />

                      <div
                        className={cn(
                          "w-16 shrink-0 text-right font-accent text-xs font-semibold tracking-[0.12em] transition-colors sm:w-20",
                          isActive ? "text-navy-dark" : "text-charcoal/70"
                        )}
                      >
                        {layer.role}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
