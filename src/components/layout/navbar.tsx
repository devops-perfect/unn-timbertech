"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { ARCHITECTURAL_EASE } from "@/components/ui/motion-primitives";
import { NAV_ITEMS, SITE_INFO } from "@/data/site-content";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/ui/brand-logo";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: ARCHITECTURAL_EASE }}
      className={cn(
        "sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm transition-colors duration-300",
        scrolled
          ? "border-b border-border-grey"
          : "border-b border-border-grey/60"
      )}
    >
      <Container size="wide">
        <div className="flex h-[76px] items-center justify-between gap-6">
          <BrandLogo variant="header" priority />

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex xl:gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative py-1 font-accent text-[15.5px] font-medium uppercase tracking-[0.05em] transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-[2px] after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-navy/45 after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:after:scale-x-100",
                    isActive
                      ? "text-navy-dark after:hidden"
                      : "text-charcoal/75 hover:text-navy"
                  )}
                >
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-x-0 -bottom-[2px] h-[1.5px] bg-navy"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center lg:flex">
            <Button asChild variant="outline" size="sm" className="h-10 px-5">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>

          <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center border border-border-grey text-charcoal transition-colors hover:border-navy hover:text-navy lg:hidden"
              >
                <Menu className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </Dialog.Trigger>

            <AnimatePresence>
              {mobileOpen ? (
                <Dialog.Portal forceMount>
                  <Dialog.Overlay asChild>
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="fixed inset-0 z-50 bg-navy-deep/45"
                    />
                  </Dialog.Overlay>
                  <Dialog.Content asChild>
                    <motion.div
                      initial={{ x: "100%" }}
                      animate={{ x: 0 }}
                      exit={{ x: "100%" }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="fixed inset-y-0 right-0 z-50 flex w-full max-w-[340px] flex-col bg-white p-6"
                    >
                      <div className="flex items-center justify-between border-b border-border-grey pb-5">
                        <Dialog.Title className="sr-only">
                          Navigation Menu
                        </Dialog.Title>
                        <BrandLogo
                          variant="drawer"
                          onClick={() => setMobileOpen(false)}
                        />
                        <Dialog.Close asChild>
                          <button
                            type="button"
                            aria-label="Close navigation menu"
                            className="inline-flex h-9 w-9 items-center justify-center border border-border-grey text-charcoal transition-colors hover:border-navy hover:text-navy"
                          >
                            <X className="h-4 w-4" strokeWidth={1.75} />
                          </button>
                        </Dialog.Close>
                      </div>

                      <nav
                        aria-label="Mobile navigation"
                        className="mt-6 flex flex-col divide-y divide-border-grey"
                      >
                        {NAV_ITEMS.map((item) => {
                          const isActive =
                            item.href === "/"
                              ? pathname === "/"
                              : pathname.startsWith(item.href);

                          return (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setMobileOpen(false)}
                              className={cn(
                                "py-4 font-accent text-lg font-medium uppercase tracking-[0.05em] transition-colors",
                                isActive
                                  ? "text-navy"
                                  : "text-charcoal hover:text-navy"
                              )}
                            >
                              {item.label}
                            </Link>
                          );
                        })}
                      </nav>

                      <div className="mt-auto border-t border-border-grey pt-6">
                        <Button asChild size="lg" className="w-full">
                          <Link
                            href="/contact"
                            onClick={() => setMobileOpen(false)}
                          >
                            Contact Us
                          </Link>
                        </Button>
                        <div className="mt-5 space-y-1.5 text-xs text-body-text">
                          <p>{SITE_INFO.phone}</p>
                          <p>{SITE_INFO.email}</p>
                        </div>
                      </div>
                    </motion.div>
                  </Dialog.Content>
                </Dialog.Portal>
              ) : null}
            </AnimatePresence>
          </Dialog.Root>
        </div>
      </Container>
    </motion.header>
  );
}
