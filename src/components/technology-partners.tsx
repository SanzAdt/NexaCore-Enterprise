import { partnerLogos } from "@/data/site";
import { Container } from "./container";
import { SectionHeading } from "./section-heading";
import { TechnologyLogoWall } from "./technology-logo-wall";

export function TechnologyPartners() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <SectionHeading
            eyebrow="Technology partners"
            title="Enterprise platforms behind reliable delivery"
            copy="Our engineering ecosystem aligns with proven cloud, network, edge, and security platforms used by modern enterprises."
          />
          <div className="mt-10">
            <TechnologyLogoWall items={partnerLogos} compact />
          </div>
        </div>
      </Container>
    </section>
  );
}
