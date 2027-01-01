import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import {
  FOOTER_COMPANY_LINKS,
  FOOTER_PRODUCT_LINKS,
  SITE_INFO,
} from "@/data/site-content";
import { BrandLogo } from "@/components/ui/brand-logo";
import { Reveal } from "@/components/ui/motion-primitives";
import { Container } from "@/components/ui/container";

export function Footer() {
  return (
    <footer className="bg-navy-dark text-white">
      <Container size="wide" className="pt-16 pb-7 lg:pt-20 lg:pb-8">
        <Reveal y={14} duration={0.65}>
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <BrandLogo variant="footer" />
            <p className="mt-6 max-w-sm text-sm leading-[1.75] text-white/70">
              {SITE_INFO.certification}. Manufacturing premium plywood,
              blockboard, and engineered flush doors in Surat, Gujarat, India.
            </p>
            <div className="mt-6 flex items-center gap-5 font-accent text-xs font-medium uppercase tracking-[0.12em] text-white/65">
              {SITE_INFO.social.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b border-white/25 pb-0.5 transition-colors hover:border-white hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="font-heading text-xs font-medium uppercase tracking-[0.14em] text-white/60">
              Products
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-white/80">
              {FOOTER_PRODUCT_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs font-medium uppercase tracking-[0.14em] text-white/60">
              Company
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-white/80">
              {FOOTER_COMPANY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-medium uppercase tracking-[0.14em] text-white/60">
              Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-white/55"
                  strokeWidth={1.6}
                />
                <span className="leading-[1.6]">{SITE_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone
                  className="h-4 w-4 shrink-0 text-white/55"
                  strokeWidth={1.6}
                />
                <a
                  href={SITE_INFO.phoneHref}
                  className="transition-colors hover:text-white"
                >
                  {SITE_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail
                  className="h-4 w-4 shrink-0 text-white/55"
                  strokeWidth={1.6}
                />
                <a
                  href={SITE_INFO.emailHref}
                  className="break-all transition-colors hover:text-white"
                >
                  {SITE_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/15 pt-7">
          <div className="space-y-1 text-xs text-white/60 sm:flex sm:flex-wrap sm:items-center sm:gap-2 sm:space-y-0">
            <p>{SITE_INFO.copyright}</p>
            <span className="hidden text-white/30 sm:inline" aria-hidden="true">
              |
            </span>
            <p className="font-sans">
              Designed &amp; Developed by{" "}
              <a
                href={SITE_INFO.poweredByUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/75 no-underline transition-colors duration-200 hover:text-white hover:no-underline focus:no-underline visited:no-underline"
              >
                {SITE_INFO.poweredBy}
              </a>
            </p>
          </div>
        </div>
        </Reveal>
      </Container>
    </footer>
  );
}
