import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { CONTACT_PAGE, SITE_INFO } from "@/data/site-content";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { HeroEntrance, Reveal } from "@/components/ui/motion-primitives";
import { ContactForm } from "@/components/sections/contact-form";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact UNN Timbertech Pvt. Ltd. in Surat, Gujarat, India for Wuddsam Blockboard, Wuddsam Plywood, and UNN Doors enquiries.",
};

export default function ContactPage() {
  return (
    <section
      className="relative py-16 lg:py-24"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 75% 70% at 10% 16%, rgba(21, 36, 90, 0.52) 0%, transparent 64%), radial-gradient(ellipse 65% 58% at 90% 88%, rgba(255, 255, 255, 0.9) 0%, rgba(220, 227, 248, 0.48) 46%, transparent 74%), linear-gradient(135deg, #15245A 0%, #28377F 34%, #6676C5 68%, #DCE3F8 88%, #FFFFFF 100%)",
      }}
    >
      <Container size="wide" className="relative">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Info Column */}
          <div className="lg:col-span-5">
            <SectionHeading
              label={CONTACT_PAGE.tagline}
              heading={CONTACT_PAGE.heading}
              description={CONTACT_PAGE.subtext}
              tone="light"
              headingAs="h1"
            />

            <Reveal
              delay={0.1}
              className="mt-12 space-y-8 border-t border-white/20 pt-10"
            >
              <div className="flex items-start gap-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-white/25 bg-white/10 text-white">
                  <MapPin className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <div>
                  <p className="font-accent text-[13px] font-semibold uppercase tracking-[0.14em] text-white/70">
                    Our Address
                  </p>
                  <p className="mt-2 max-w-sm text-[15px] leading-[1.7] text-white/95">
                    {SITE_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-white/25 bg-white/10 text-white">
                  <Phone className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <div>
                  <p className="font-accent text-[13px] font-semibold uppercase tracking-[0.14em] text-white/70">
                    Phone
                  </p>
                  <a
                    href={SITE_INFO.phoneHref}
                    className="mt-2 inline-block font-sans text-base font-medium text-white transition-colors hover:text-white/80"
                  >
                    {SITE_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-white/25 bg-white/10 text-white">
                  <Mail className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <div>
                  <p className="font-accent text-[13px] font-semibold uppercase tracking-[0.14em] text-white/70">
                    Email
                  </p>
                  <a
                    href={SITE_INFO.emailHref}
                    className="mt-2 inline-block break-all font-sans text-base font-medium text-white transition-colors hover:text-white/80"
                  >
                    {SITE_INFO.email}
                  </a>
                </div>
              </div>

              <div className="border-t border-white/20 pt-8">
                <p className="font-accent text-xs font-medium uppercase tracking-[0.12em] text-white">
                  {SITE_INFO.certification}
                </p>
                <p className="mt-1.5 text-sm text-white/75">
                  {SITE_INFO.brandUpper}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <HeroEntrance delay={0.12}>
              <ContactForm />
            </HeroEntrance>
          </div>
        </div>
      </Container>
    </section>
  );
}
