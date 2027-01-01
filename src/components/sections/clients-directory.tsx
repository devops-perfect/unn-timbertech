import { CLIENT_GROUPS } from "@/data/site-content";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/motion-primitives";

export function ClientsDirectory() {
  return (
    <section className="border-t border-border-grey bg-white py-20 lg:py-28">
      <Container size="wide">
        <SectionHeading
          label="Selected Clients"
          heading="Trusted across leading developers, engineers, and enterprises."
          description="A selection of organizations served across Mumbai, Pune, Surat, and surrounding regions."
        />

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          {CLIENT_GROUPS.map((group, groupIndex) => (
            <Reveal key={group.region} delay={groupIndex * 0.08}>
              <div className="border-t-2 border-navy pt-6">
                <h3 className="font-heading text-xl font-medium tracking-[0.02em] text-charcoal">
                  {group.region}
                </h3>
                <ul className="mt-6 grid grid-cols-1 border-t border-border-grey sm:grid-cols-2">
                  {group.clients.map((client) => (
                    <li
                      key={client}
                      className="border-b border-border-grey py-3.5 pr-4 text-[12.5px] font-medium tracking-[0.06em] text-charcoal/85"
                    >
                      {client}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
