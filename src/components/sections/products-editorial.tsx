import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRODUCTS_OVERVIEW } from "@/data/site-content";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { InViewImageReveal, Reveal } from "@/components/ui/motion-primitives";
import { ImageCornerFrame } from "@/components/ui/image-corner-frame";
import { cn } from "@/lib/utils";

export function ProductsEditorial() {
  return (
    <section
      id="products"
      className="scroll-mt-20 border-t border-border-grey bg-white py-20 lg:py-28"
    >
      <Container size="wide">
        <SectionHeading
          label="Products & Solutions"
          heading="Three engineered product lines built for modern construction."
          description="Precision-manufactured blockboard, hardwood plywood, and flush doors crafted under ISO 9001:2015 quality systems."
        />

        <div className="mt-16 divide-y divide-border-grey border-t border-b border-border-grey">
          {PRODUCTS_OVERVIEW.map((product, index) => {
            const isReversed = index % 2 === 1;
            const isBlockboard = product.id === "wuddsam-blockboard";
            const isPlywood = product.id === "wuddsam-plywood";
            const isDoors = product.id === "unn-doors";

            return (
              <div
                key={product.id}
                className={cn(
                  "grid grid-cols-1 py-14 lg:grid-cols-12 lg:gap-14 lg:py-20",
                  isPlywood ? "gap-6 md:gap-10 items-center" : "gap-10",
                  isBlockboard
                    ? "items-center lg:items-stretch"
                    : "items-center"
                )}
              >
                <InViewImageReveal
                  delay={0.04}
                  className={cn(
                    "lg:col-span-6",
                    isBlockboard && "lg:flex",
                    isPlywood && "lg:flex lg:justify-center",
                    isReversed ? "lg:order-2" : "lg:order-1"
                  )}
                >
                  <Link
                    href={product.href}
                    className={cn(
                      "group block w-full",
                      isBlockboard &&
                        "mx-auto max-w-[460px] lg:mx-0 lg:flex lg:h-full lg:max-w-none lg:items-center lg:justify-center",
                      isPlywood && "mx-auto max-w-[520px]"
                    )}
                  >
                    <ImageCornerFrame
                      className={cn("w-full", isBlockboard && "lg:h-full")}
                    >
                      {isDoors ? (
                        <div className="relative w-full overflow-hidden bg-white">
                          <Image
                            src={product.image}
                            alt={product.imageAlt}
                            width={2000}
                            height={1125}
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="block h-auto w-full object-contain object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                          />
                        </div>
                      ) : isPlywood ? (
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-light-grey">
                          <Image
                            src={product.image}
                            alt={product.imageAlt}
                            fill
                            sizes="(max-width: 768px) 100vw, 520px"
                            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                          />
                        </div>
                      ) : (
                        <div className="relative aspect-[581/748] w-full overflow-hidden bg-white lg:aspect-auto lg:h-full lg:min-h-[360px]">
                          <Image
                            src={product.image}
                            alt={product.imageAlt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-contain object-center"
                          />
                        </div>
                      )}
                    </ImageCornerFrame>
                  </Link>
                </InViewImageReveal>

                <Reveal
                  delay={0.14}
                  className={cn(
                    "lg:col-span-6",
                    isBlockboard && "lg:flex lg:flex-col lg:justify-center",
                    isReversed ? "lg:order-1 lg:pr-8" : "lg:order-2 lg:pl-8"
                  )}
                >
                  <div className="flex items-center gap-3 font-accent text-[13px] font-semibold uppercase tracking-[0.14em] text-navy">
                    <span>{product.index}</span>
                    <span
                      aria-hidden="true"
                      className="inline-block h-[1px] w-6 bg-navy/40"
                    />
                    <span>{product.tagline}</span>
                  </div>

                  <h3 className="mt-5 font-heading text-3xl font-semibold leading-[1.16] text-charcoal sm:text-[2.375rem]">
                    {product.title}
                  </h3>

                  <p className="mt-2 font-accent text-[13px] font-medium uppercase tracking-[0.12em] text-muted-text">
                    {product.brand}
                  </p>

                  <p className="mt-5 max-w-lg text-[15.5px] leading-[1.78] text-body-text">
                    {product.shortDescription}
                  </p>

                  <ul className="mt-7 divide-y divide-border-grey border-t border-b border-border-grey max-w-md">
                    {product.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="py-2.5 text-[13.5px] text-charcoal/85"
                      >
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <Link
                      href={product.href}
                      className="group inline-flex items-center gap-2.5 font-accent text-[15px] font-semibold uppercase tracking-[0.06em] text-navy transition-colors hover:text-navy-dark"
                    >
                      <span className="border-b border-navy/40 pb-0.5 transition-colors group-hover:border-navy-dark">
                        View {product.title}
                      </span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        strokeWidth={1.75}
                      />
                    </Link>
                  </div>
                </Reveal>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
