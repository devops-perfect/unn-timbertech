import { HOME_CONTENT } from "@/data/site-content";
import { HeroSection } from "@/components/sections/hero-section";
import { ProductsEditorial } from "@/components/sections/products-editorial";
import { FeatureLedger } from "@/components/sections/feature-ledger";
import { ClientsDirectory } from "@/components/sections/clients-directory";
import { ContactCTA } from "@/components/sections/contact-cta";

export default function HomePage() {
  const { strengths, cta } = HOME_CONTENT;

  return (
    <>
      <HeroSection />

      <ProductsEditorial />

      <FeatureLedger
        label={strengths.label}
        heading={strengths.heading}
        description={strengths.description}
        items={strengths.items}
        columns={2}
        surface="off-white"
      />

      <ClientsDirectory />

      <ContactCTA
        label={cta.label}
        heading={cta.heading}
        description={cta.description}
        primaryLabel={cta.primaryCta.label}
        primaryHref={cta.primaryCta.href}
        secondaryLabel={cta.secondaryCta.label}
        secondaryHref={cta.secondaryCta.href}
      />
    </>
  );
}
