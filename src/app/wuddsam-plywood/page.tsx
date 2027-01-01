import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PLYWOOD_PAGE } from "@/data/site-content";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/motion-primitives";
import { ProductHero } from "@/components/sections/product-hero";
import { FeatureLedger } from "@/components/sections/feature-ledger";
import { ContactCTA } from "@/components/sections/contact-cta";

export const metadata: Metadata = {
  title: "Wuddsam Plywood",
  description:
    "WUDDSAM Premium Plywood including IS 303 Alternate Plywood (BWR Grade) and IS 710 Gurjan Plywood (Marine Grade) manufactured with Glue Core technology.",
};

export default function WuddsamPlywoodPage() {
  return (
    <>
      <ProductHero
        tagline={PLYWOOD_PAGE.tagline}
        brand={PLYWOOD_PAGE.brand}
        title={PLYWOOD_PAGE.title}
        subtext={PLYWOOD_PAGE.subtext}
        image={PLYWOOD_PAGE.image}
        imageAlt={PLYWOOD_PAGE.imageAlt}
        imageAspect="landscape"
        imageFit="contain"
        imageWidth={1080}
        imageHeight={656}
        signatureLogo={{
          src: "/images/wuddsam-signature.png",
          alt: "WUDDSAM – Premium Plywood & Board",
          width: 902,
          height: 384,
        }}
      />

      <section id="overview" className="scroll-mt-20 bg-white py-20 lg:py-28">
        <Container size="wide">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeading
                label="Product Overview"
                heading={PLYWOOD_PAGE.overviewHeading}
              />
            </div>

            <Reveal delay={0.08} className="lg:col-span-7">
              <p className="text-[16px] leading-[1.82] text-body-text">
                {PLYWOOD_PAGE.description}
              </p>

              {/* Specifications / Grades */}
              <div className="mt-12">
                <p className="font-accent text-[13px] font-semibold uppercase tracking-[0.14em] text-navy">
                  Specifications & Grades
                </p>
                <div className="mt-5 grid grid-cols-1 gap-6 border-t border-border-grey pt-7 sm:grid-cols-2">
                  {PLYWOOD_PAGE.specifications.map((spec) => (
                    <div
                      key={spec.code}
                      className="border-t-2 border-navy bg-off-white px-6 py-5"
                    >
                      <p className="font-accent text-[13px] font-semibold uppercase tracking-[0.12em] text-navy">
                        {spec.code} · {spec.grade}
                      </p>
                      <h3 className="mt-2 font-heading text-xl font-medium text-charcoal">
                        {spec.name}
                      </h3>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-10 border-t border-border-grey pt-8">
                <Button asChild variant="outline" size="lg">
                  <Link href="/contact">
                    <span>Contact Us</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <FeatureLedger
        label="Premium Features"
        heading={PLYWOOD_PAGE.featuresHeading}
        description={PLYWOOD_PAGE.featuresSubtitle}
        items={PLYWOOD_PAGE.features}
        columns={3}
        surface="off-white"
      />

      <ContactCTA
        label="Wuddsam Plywood"
        heading="Need IS 303 BWR or IS 710 Marine grade supply details?"
        description="Speak with our team in Surat for architectural and home decor plywood enquiries."
        primaryLabel="Contact Us"
        primaryHref="/contact"
        secondaryLabel="Explore UNN Doors"
        secondaryHref="/unn-doors"
      />
    </>
  );
}
