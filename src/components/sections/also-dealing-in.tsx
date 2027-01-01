import Image from "next/image";
import { ALSO_DEALING_IN } from "@/data/site-content";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ImageCornerFrame } from "@/components/ui/image-corner-frame";
import { InViewImageReveal, Reveal } from "@/components/ui/motion-primitives";

export function AlsoDealingInSection() {
  return (
    <section
      aria-label="Also Dealing In"
      className="border-t border-border-grey bg-off-white py-20 lg:py-28"
    >
      <Container size="wide">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-12 md:gap-10 lg:gap-16">
          {/* LEFT SIDE — Main Architectural Image */}
          <InViewImageReveal className="md:col-span-6 lg:col-span-5">
            <ImageCornerFrame>
              <div className="relative w-full overflow-hidden rounded-[4px] bg-white">
                <Image
                  src={ALSO_DEALING_IN.image}
                  alt={ALSO_DEALING_IN.imageAlt}
                  width={ALSO_DEALING_IN.width}
                  height={ALSO_DEALING_IN.height}
                  sizes="(max-width: 768px) 100vw, 42vw"
                  className="block h-auto w-full object-contain"
                />
              </div>
            </ImageCornerFrame>
          </InViewImageReveal>

          {/* RIGHT SIDE — Categories, Product Information & Grades */}
          <div className="md:col-span-6 lg:col-span-7 lg:pl-4">
            <SectionHeading
              label={ALSO_DEALING_IN.label}
              heading={ALSO_DEALING_IN.heading}
            />

            {/* Three Product Categories */}
            <Reveal delay={0.1}>
              <ul className="mt-10 divide-y divide-border-grey border-t border-b border-border-grey">
                {ALSO_DEALING_IN.categories.map((category) => (
                  <li
                    key={category.number}
                    className="flex items-baseline gap-4 py-4 sm:py-5"
                  >
                    <span className="font-accent text-[13px] font-semibold tracking-[0.14em] text-navy">
                      {category.number}
                    </span>
                    <span className="font-heading text-xl font-medium text-charcoal sm:text-[1.4rem]">
                      {category.name}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Product Information Grid */}
            <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
              {ALSO_DEALING_IN.details.map((item, idx) => (
                <Reveal
                  key={item.title}
                  delay={0.12 + idx * 0.05}
                  className="border-t border-border-grey pt-4"
                >
                  <h3 className="font-heading text-xs font-medium uppercase tracking-[0.1em] text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.72] text-body-text">
                    {item.text}
                  </p>
                </Reveal>
              ))}
            </div>

            {/* Available Grades */}
            <Reveal
              delay={0.28}
              className="mt-10 flex flex-wrap items-center gap-3 border-t border-border-grey pt-7"
            >
              <span className="mr-2 font-accent text-[13px] font-semibold uppercase tracking-[0.14em] text-muted-text">
                Grades
              </span>
              <div className="flex flex-wrap items-center gap-2.5">
                {ALSO_DEALING_IN.grades.map((grade, idx) => (
                  <div key={grade} className="flex items-center gap-2.5">
                    <span className="border border-navy/35 bg-white px-3.5 py-1.5 font-accent text-[13px] font-semibold tracking-[0.12em] text-navy-dark">
                      {grade}
                    </span>
                    {idx < ALSO_DEALING_IN.grades.length - 1 ? (
                      <span
                        aria-hidden="true"
                        className="text-border-grey select-none"
                      >
                        |
                      </span>
                    ) : null}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
