import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { HeroEntrance, ImageReveal } from "@/components/ui/motion-primitives";
import { ImageCornerFrame } from "@/components/ui/image-corner-frame";
import {
  HeroSignatureBadge,
  type SignatureLogoProps,
} from "@/components/ui/hero-signature-badge";
import { cn } from "@/lib/utils";

interface ProductHeroProps {
  tagline: string;
  brand: string;
  title: string;
  subtext: string;
  image: string;
  imageAlt: string;
  imageAspect?: "landscape" | "portrait";
  imageFit?: "cover" | "contain";
  imageWidth?: number;
  imageHeight?: number;
  signatureLogo?: SignatureLogoProps;
}

export function ProductHero({
  tagline,
  brand,
  title,
  subtext,
  image,
  imageAlt,
  imageAspect = "landscape",
  imageFit = "cover",
  imageWidth,
  imageHeight,
  signatureLogo,
}: ProductHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-border-grey bg-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[16%] bg-navy-dark lg:block"
      />
      <Container size="wide" className="relative py-14 sm:py-16 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6 lg:pr-6">
            <HeroEntrance delay={0}>
              <p className="inline-flex items-center gap-3 font-accent text-[13px] font-semibold uppercase tracking-[0.14em] text-navy">
                <span
                  aria-hidden="true"
                  className="inline-block h-[1px] w-8 bg-navy/45"
                />
                <span>{tagline}</span>
              </p>
            </HeroEntrance>

            <HeroEntrance delay={0.06}>
              <h1 className="mt-5 font-heading text-4xl font-bold leading-[1.08] tracking-[0.005em] text-charcoal sm:text-5xl lg:text-[3.75rem]">
                {title}
              </h1>
            </HeroEntrance>

            <HeroEntrance delay={0.1}>
              <p className="mt-4 font-accent text-[13px] font-semibold uppercase tracking-[0.14em] text-navy-dark/75">
                {brand}
              </p>
            </HeroEntrance>

            <HeroEntrance delay={0.14}>
              <p className="mt-5 max-w-lg text-base leading-[1.78] text-body-text">
                {subtext}
              </p>
            </HeroEntrance>

            <HeroEntrance delay={0.2}>
              <div className="mt-9 flex flex-wrap items-center gap-5">
                <Button asChild size="lg">
                  <Link href="/contact">
                    <span>Contact Us</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </Link>
                </Button>
                <Link
                  href="#overview"
                  className="border-b border-navy/35 pb-1 font-accent text-[15px] font-semibold uppercase tracking-[0.06em] text-navy-dark transition-colors hover:border-navy hover:text-navy"
                >
                  Overview & Specifications
                </Link>
              </div>
            </HeroEntrance>
          </div>

          <div className="relative lg:col-span-6 lg:flex lg:justify-end">
            <div
              className={cn(
                "relative w-full",
                imageFit === "contain"
                  ? "w-full"
                  : imageAspect === "portrait"
                    ? "max-w-[460px]"
                    : "max-w-[600px]"
              )}
            >
              <div
                aria-hidden="true"
                className="architectural-dots pointer-events-none absolute -bottom-5 -left-5 h-32 w-32"
              />
              <ImageReveal delay={0.1} className="relative">
                <ImageCornerFrame topRightTone="white">
                  {imageFit === "contain" && imageWidth && imageHeight ? (
                    <div className="relative w-full overflow-hidden rounded-[4px] bg-white">
                      <Image
                        src={image}
                        alt={imageAlt}
                        width={imageWidth}
                        height={imageHeight}
                        priority
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="block h-auto w-full object-contain"
                      />
                      {signatureLogo ? (
                        <HeroSignatureBadge {...signatureLogo} />
                      ) : null}
                    </div>
                  ) : (
                    <div
                      className={cn(
                        "relative w-full overflow-hidden",
                        imageFit === "contain" ? "bg-white" : "bg-light-grey",
                        imageAspect === "portrait"
                          ? "aspect-[3/4] rounded-t-[160px] rounded-b-[4px]"
                          : "aspect-[4/3] rounded-[4px]"
                      )}
                    >
                      <Image
                        src={image}
                        alt={imageAlt}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className={
                          imageFit === "contain"
                            ? "object-contain object-center"
                            : "object-cover object-center"
                        }
                      />
                      {signatureLogo ? (
                        <HeroSignatureBadge {...signatureLogo} />
                      ) : null}
                    </div>
                  )}
                </ImageCornerFrame>
              </ImageReveal>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
