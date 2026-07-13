import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/container";
import { FinalCta } from "@/components/final-cta";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { imageAssets, industrySolutions } from "@/data/site";

export const metadata: Metadata = { title: "Industries | NexaCore" };

export default function IndustriesPage() {
  return (
    <main>
      <PageHero eyebrow="Industries" title="Digital infrastructure for demanding sectors" copy="Every industry has different operational risk, compliance needs, and growth pressure. NexaCore adapts infrastructure to those realities." image={imageAssets.meeting} />
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Industry solutions" title="Secure, reliable, and scalable by sector" />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {industrySolutions.map(([title, copy, image]) => (
              <article className="panel overflow-hidden" key={title}>
                <div className="relative h-56"><Image src={image} alt={`${title} technology infrastructure`} fill className="object-cover" /></div>
                <div className="p-6"><h2 className="font-display text-xl font-bold text-navy">{title}</h2><p className="mt-3 text-sm leading-6 text-slate-500">{copy}</p></div>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <FinalCta />
    </main>
  );
}
