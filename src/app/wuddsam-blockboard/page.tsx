import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BLOCKBOARD_PAGE } from "@/data/site-content";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/motion-primitives";
import { ProductHero } from "@/components/sections/product-hero";
import { FeatureLedger } from "@/components/sections/feature-ledger";
import { ContactCTA } from "@/components/sections/contact-cta";

export const metadata: Metadata = {
  title: "Wuddsam Blockboard",
  description:
    "WUDDSAM Premium Blockboard made from handpicked seasoned pinewood timber with double core technology and chemical treatment for enduring durability.",
};

export default function WuddsamBlockboardPage() {
  return (
    <>
      <ProductHero
        tagline={BLOCKBOARD_PAGE.tagline}
        brand={BLOCKBOARD_PAGE.brand}
        title={BLOCKBOARD_PAGE.title}
        subtext={BLOCKBOARD_PAGE.subtext}
        image={BLOCKBOARD_PAGE.image}
        imageAlt={BLOCKBOARD_PAGE.imageAlt}
        imageAspect="landscape"
        imageFit="contain"
        imageWidth={1080}
        imageHeight={639}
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
                heading={BLOCKBOARD_PAGE.overviewHeading}
              />
            </div>

            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="space-y-6 text-[16px] leading-[1.82] text-body-text">
                {BLOCKBOARD_PAGE.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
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
        heading={BLOCKBOARD_PAGE.featuresHeading}
        description={BLOCKBOARD_PAGE.featuresSubtitle}
        items={BLOCKBOARD_PAGE.features}
        columns={3}
        surface="off-white"
      />

      <ContactCTA
        label="Wuddsam Blockboard"
        heading="Request specifications or project availability."
        description="Get in touch with UNN Timbertech Pvt. Ltd. for Wuddsam Blockboard enquiries."
        primaryLabel="Contact Us"
        primaryHref="/contact"
        secondaryLabel="Explore Wuddsam Plywood"
        secondaryHref="/wuddsam-plywood"
      />
    </>
  );
}
