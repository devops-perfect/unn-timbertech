import type { FeatureItem } from "@/data/site-content";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/motion-primitives";

interface FeatureLedgerProps {
  label: string;
  heading: string;
  description?: string;
  items: readonly FeatureItem[];
  columns?: 2 | 3;
  surface?: "white" | "off-white";
}

function getBentoSpan(index: number, total: number): string {
  if (total === 4) {
    if (index === 0) return "md:col-span-2 lg:col-span-7";
    if (index === 1) return "md:col-span-1 lg:col-span-5";
    if (index === 2) return "md:col-span-1 lg:col-span-5";
    return "md:col-span-2 lg:col-span-7";
  }

  if (total === 6) {
    if (index === 0) return "md:col-span-2 lg:col-span-7 lg:row-span-2";
    if (index === 1) return "md:col-span-1 lg:col-span-5";
    if (index === 2) return "md:col-span-1 lg:col-span-5";
    return "md:col-span-1 lg:col-span-4";
  }

  return "md:col-span-1 lg:col-span-4";
}

function getCardTone(index: number, total: number): "navy" | "grey" | "white" {
  if (index === 0) return "navy";
  if (total === 4) {
    return index === 2 ? "grey" : "white";
  }
  return index === 2 || index === 4 ? "grey" : "white";
}

export function FeatureLedger({
  label,
  heading,
  description,
  items,
  surface = "off-white",
}: FeatureLedgerProps) {
  const total = items.length;

  return (
    <section
      className={cn(
        "border-t border-border-grey py-20 lg:py-28",
        surface === "off-white" ? "bg-off-white" : "bg-white"
      )}
    >
      <Container size="wide">
        <SectionHeading
          label={label}
          heading={heading}
          description={description}
        />

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {items.map((item, idx) => {
            const tone = getCardTone(idx, total);
            const isNavy = tone === "navy";
            const isFeatured = idx === 0;
            const hasDetail = Boolean(item.detail);

            return (
              <Reveal
                key={item.index}
                delay={idx * 0.055}
                className={cn("flex", getBentoSpan(idx, total))}
              >
                <article
                  className={cn(
                    "group flex w-full flex-col justify-between rounded-[6px] border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[2px]",
                    hasDetail
                      ? cn(
                          "p-8 lg:p-10",
                          isFeatured && total === 4 && "lg:min-h-[260px] lg:p-12",
                          !isFeatured && "min-h-[180px] lg:min-h-[200px]"
                        )
                      : cn(
                          isFeatured
                            ? "min-h-[136px] p-7 lg:min-h-0 lg:p-9"
                            : "min-h-[104px] px-6 py-5 lg:min-h-[116px] lg:px-7 lg:py-6"
                        ),
                    isNavy &&
                      "border-navy bg-navy text-white hover:border-navy-dark hover:bg-navy-dark",
                    tone === "white" &&
                      "border-border-grey bg-white text-charcoal hover:border-navy/40",
                    tone === "grey" &&
                      "border-border-grey bg-light-grey text-charcoal hover:border-navy/40 hover:bg-[#ECEEF0]"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "font-accent text-[13px] font-semibold tracking-[0.14em]",
                        isNavy ? "text-white/75" : "text-navy"
                      )}
                    >
                      {item.index}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-[1px] w-8 transition-all duration-300 group-hover:w-12",
                        isNavy ? "bg-white/35" : "bg-navy/30 group-hover:bg-navy"
                      )}
                    />
                  </div>

                  <div
                    className={cn(
                      hasDetail
                        ? isFeatured
                          ? "mt-14 lg:mt-16"
                          : "mt-10"
                        : isFeatured
                          ? "mt-7 lg:mt-10"
                          : "mt-5"
                    )}
                  >
                    <h3
                      className={cn(
                        "font-heading font-semibold leading-[1.18]",
                        isFeatured
                          ? total === 6
                            ? "text-2xl sm:text-3xl lg:text-[2.125rem]"
                            : "text-2xl sm:text-3xl lg:text-[2rem]"
                          : "text-lg sm:text-[1.25rem]",
                        isNavy ? "text-white" : "text-charcoal"
                      )}
                    >
                      {item.title}
                    </h3>
                    {item.detail ? (
                      <p
                        className={cn(
                          "mt-4 max-w-xl font-sans text-[15px] leading-[1.75]",
                          isNavy ? "text-white/80" : "text-body-text"
                        )}
                      >
                        {item.detail}
                      </p>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
