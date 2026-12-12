import { links, serviceHref, services } from "@/content/site";
import { Accent, ButtonLink, Container, SectionHeading } from "@/components/ui/primitives";
import { ServiceTabs } from "./service-tabs";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="on-light bg-sand-100 py-28 text-ink sm:py-36">
      <Container>
        <SectionHeading
          id="services-title"
          eyebrow={services.eyebrow}
          title={
            <>
              Our <Accent>Services.</Accent>
            </>
          }
          description={services.description}
          actionEnd
          action={
            <ButtonLink href={links.services} variant="secondary">
              View All Services
            </ButtonLink>
          }
        />
        <ServiceTabs items={services.items.map((s) => ({ ...s, href: serviceHref(s.slug) }))} />
      </Container>
    </section>
  );
}
