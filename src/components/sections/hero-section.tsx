import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HOME_CONTENT } from "@/data/site-content";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { HeroEntrance, ImageReveal } from "@/components/ui/motion-primitives";
import { ImageCornerFrame } from "@/components/ui/image-corner-frame";

export function HeroSection() {
  const { hero } = HOME_CONTENT;

  return (
    <section className="relative overflow-hidden bg-white">
      {/* Subtle right-edge deep navy architectural band inspired by international corporate framing */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[24%] bg-navy-dark lg:block xl:w-[22%]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[1.25%] bg-navy lg:block"
      />

      <Container size="wide" className="relative py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8 xl:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-5 lg:pr-4">
            <HeroEntrance delay={0}>
              <p className="inline-flex items-center gap-3 font-accent text-[13px] font-semibold uppercase tracking-[0.14em] text-navy">
                <span
                  aria-hidden="true"
                  className="inline-block h-[1px] w-8 bg-navy/50"
                />
                <span>{hero.label}</span>
              </p>
            </HeroEntrance>

            <HeroEntrance delay={0.06}>
              <h1 className="mt-5 font-heading text-[2.75rem] font-bold leading-[1.06] tracking-[0.005em] text-charcoal sm:text-[3.5rem] xl:text-[4.25rem]">
                {hero.headline}
              </h1>
            </HeroEntrance>

            <HeroEntrance delay={0.12}>
              <p className="mt-5 max-w-lg text-[15px] leading-[1.78] text-body-text sm:text-[15.5px]">
                {hero.description}
              </p>
            </HeroEntrance>

            <HeroEntrance delay={0.18}>
              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-6">
                <Button asChild size="lg">
                  <Link href={hero.primaryCta.href}>
                    <span>{hero.primaryCta.label}</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </Link>
                </Button>
                <Link
                  href={hero.secondaryCta.href}
                  className="inline-flex items-center justify-center gap-2 border-b border-navy/35 py-1.5 font-accent text-[15px] font-semibold uppercase tracking-[0.06em] text-navy-dark transition-colors hover:border-navy hover:text-navy sm:justify-start"
                >
                  <span>{hero.secondaryCta.label}</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </Link>
              </div>
            </HeroEntrance>

            <HeroEntrance delay={0.24}>
              <div className="mt-9 flex max-w-md items-center gap-5 border-t border-border-grey pt-6 sm:gap-8">
                <Link
                  href="/wuddsam-plywood"
                  aria-label="WUDDSAM – Premium Plywood & Board"
                  className="flex min-w-0 flex-1 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/40 focus-visible:ring-offset-4"
                >
                  <Image
                    src="/images/wuddsam-logo.png"
                    alt="WUDDSAM – Premium Plywood & Board"
                    width={902}
                    height={384}
                    priority
                    className="block h-[42px] w-auto max-w-full object-contain object-left sm:h-[50px] lg:h-[54px]"
                  />
                </Link>

                <span
                  aria-hidden="true"
                  className="h-10 w-[1px] shrink-0 bg-border-grey sm:h-11"
                />

                <Link
                  href="/unn-doors"
                  aria-label="UNN DORS®"
                  className="flex min-w-0 flex-1 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/40 focus-visible:ring-offset-4"
                >
                  <Image
                    src="/images/unn-dors-logo.png"
                    alt="UNN DORS®"
                    width={524}
                    height={118}
                    priority
                    className="block h-[25px] w-auto max-w-full object-contain object-left sm:h-[30px] lg:h-[34px]"
                  />
                </Link>
              </div>
            </HeroEntrance>
          </div>

          {/* Right Column — Single Primary Architectural Hero Image */}
          <div className="relative lg:col-span-7">
            <div className="relative w-full lg:pl-2">
              {/* Minimal architectural dot pattern */}
              <div
                aria-hidden="true"
                className="architectural-dots pointer-events-none absolute -bottom-6 -left-5 h-32 w-32 sm:-bottom-8 sm:-left-6 lg:left-0"
              />

              <ImageReveal delay={0.1} className="relative">
                <ImageCornerFrame topRightTone="white">
                  <div className="relative w-full overflow-hidden rounded-t-[16px] rounded-b-[4px] bg-white">
                    <Image
                      src={hero.image}
                      alt={hero.imageAlt}
                      width={1920}
                      height={892}
                      priority
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="block h-auto w-full object-contain"
                    />
                  </div>
                </ImageCornerFrame>
              </ImageReveal>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
