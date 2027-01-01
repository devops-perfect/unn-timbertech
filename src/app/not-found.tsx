import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center bg-white py-24">
      <Container size="narrow" className="text-center">
        <p className="font-accent text-[11px] font-semibold uppercase tracking-[0.16em] text-navy">
          Error 404
        </p>
        <h1 className="mt-5 font-heading text-4xl font-bold text-charcoal sm:text-5xl">
          Page not found
        </h1>
        <p className="mx-auto mt-5 max-w-md text-[15.5px] leading-[1.75] text-body-text">
          The page you are looking for may have moved or does not exist. Return
          to the homepage to explore UNN Timbertech products.
        </p>
        <div className="mt-9 flex justify-center">
          <Button asChild size="lg">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
              <span>Return Home</span>
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
