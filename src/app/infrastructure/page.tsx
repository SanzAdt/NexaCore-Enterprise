import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/container";
import { FinalCta } from "@/components/final-cta";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { TechnologyEcosystem } from "@/components/technology-ecosystem";
import { imageAssets } from "@/data/site";

export const metadata: Metadata = { title: "Infrastructure | NexaCore" };

const environments = [
  ["Data Center", "Professional data center server racks with secure operational discipline.", imageAssets.hero],
  ["Network Operation Center", "Monitoring environment for infrastructure visibility and incident readiness.", imageAssets.security],
  ["Server Environment", "Linux, Windows Server, Docker, and Kubernetes operations for modern workloads.", imageAssets.cloud],
];

export default function InfrastructurePage() {
  return (
    <main>
      <PageHero eyebrow="Infrastructure" title="Technical capability for enterprise operations" copy="NexaCore combines data center practices, network operations, and server engineering into a dependable technology environment." image={imageAssets.hero} />
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Environment" title="Our technology environment" />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {environments.map(([title, copy, image]) => (
              <article className="panel overflow-hidden" key={title}>
                <div className="relative h-56"><Image src={image} alt={title} fill className="object-cover" /></div>
                <div className="p-6"><h2 className="font-display text-xl font-bold text-navy">{title}</h2><p className="mt-3 text-sm leading-6 text-slate-500">{copy}</p></div>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <TechnologyEcosystem />
      <FinalCta />
    </main>
  );
}
