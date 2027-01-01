import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DOORS_PAGE } from "@/data/site-content";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/motion-primitives";
import { ProductHero } from "@/components/sections/product-hero";
import { DoorLayerDiagram } from "@/components/sections/door-layer-diagram";
import { DoorCollectionShowcase } from "@/components/sections/door-collection-showcase";
import { AlsoDealingInSection } from "@/components/sections/also-dealing-in";
import { FeatureLedger } from "@/components/sections/feature-ledger";
import { ContactCTA } from "@/components/sections/contact-cta";

export const metadata: Metadata = {
  title: "UNN Doors",
  description:
    "UNN DORS® Premium Flush Doors, Laminated Doors, Veneer Doors, and Lamination Doors available in 7-layer construction across WWR, BWR, and Marine grades.",
};

export default function UnnDoorsPage() {
  return (
    <>
      {/* 1. Premium Doors – Introduction */}
      <ProductHero
        tagline={DOORS_PAGE.tagline}
        brand={DOORS_PAGE.brand}
        title={DOORS_PAGE.title}
        subtext={DOORS_PAGE.subtext}
        image={DOORS_PAGE.image}
        imageAlt={DOORS_PAGE.imageAlt}
        imageAspect="landscape"
        imageFit="contain"
        imageWidth={1080}
        imageHeight={639}
        signatureLogo={{
          src: "/images/unn-dors-signature.png",
          alt: "UNN DORS®",
          width: 524,
          height: 118,
          imageClassName: "h-[20px] sm:h-[26px] lg:h-[30px]",
        }}
      />

      <section id="overview" className="scroll-mt-20 bg-white py-20 lg:py-24">
        <Container size="wide">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeading
                label="Overview"
                heading={DOORS_PAGE.overviewHeading}
              />
            </div>

            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="space-y-6 text-[16px] leading-[1.82] text-body-text">
                {DOORS_PAGE.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <DoorLayerDiagram />

      {/* 2. Individual Door Categories */}
      <DoorCollectionShowcase />

      {/* 3. Extended Range – Also Dealing In (includes WWR | BWR | MARINE grades) */}
      <AlsoDealingInSection />

      {/* 4. Door Specifications */}
      <section
        aria-label="Door Specifications"
        className="border-t border-border-grey bg-white py-20 lg:py-24"
      >
        <Container size="wide">
          <SectionHeading
            label="Door Specifications"
            heading="Bonding, strength, and insulation performance."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            {DOORS_PAGE.callouts.map((callout, idx) => (
              <Reveal
                key={callout.title}
                delay={idx * 0.08}
                className="border-t-2 border-navy bg-off-white p-8"
              >
                <h3 className="font-heading text-xl font-medium text-charcoal">
                  {callout.title}
                </h3>
                <p className="mt-3.5 text-[15px] leading-[1.78] text-body-text">
                  {callout.text}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="mt-12">
            <Button asChild size="lg">
              <Link href="/contact">
                <span>Enquire About UNN Doors</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </Button>
          </div>
        </Container>
      </section>

      {/* 5. Premium UNN Doors Features */}
      <FeatureLedger
        label="Key Features"
        heading={DOORS_PAGE.featuresHeading}
        items={DOORS_PAGE.features}
        columns={3}
        surface="off-white"
      />

      <ContactCTA
        label="UNN DORS®"
        heading="Discuss custom sizes, thicknesses, and door finishes."
        description="Contact UNN Timbertech Pvt. Ltd. for architectural door enquiries and project requirements."
        primaryLabel="Contact Us"
        primaryHref="/contact"
        secondaryLabel="Explore Wuddsam Blockboard"
        secondaryHref="/wuddsam-blockboard"
      />
    </>
  );
}
