import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/motion-primitives";

interface ContactCTAProps {
  label?: string;
  heading?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function ContactCTA({
  label = "Enquiries",
  heading = "Any questions about our timber solutions? We will answer them.",
  description = "Speak with our team in Surat for product specifications, door configurations, and project supply enquiries.",
  primaryLabel = "Contact Us",
  primaryHref = "/contact",
  secondaryLabel = "Explore Products",
  secondaryHref = "/#products",
}: ContactCTAProps) {
  return (
    <section className="relative overflow-hidden bg-navy py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="architectural-dots-light pointer-events-none absolute -right-12 -top-12 h-64 w-64 opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[1px] w-full bg-white/15"
      />

      <Container size="wide" className="relative">
        <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          <SectionHeading
            label={label}
            heading={heading}
            description={description}
            tone="light"
            className="max-w-2xl"
          />

          <Reveal
            delay={0.18}
            className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center"
          >
            <Button asChild variant="secondary" size="lg">
              <Link href={primaryHref}>
                <span>{primaryLabel}</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </Button>
            <Button asChild variant="outlineLight" size="lg">
              <Link href={secondaryHref}>{secondaryLabel}</Link>
            </Button>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
