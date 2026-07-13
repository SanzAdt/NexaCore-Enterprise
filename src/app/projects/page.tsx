import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/container";
import { FinalCta } from "@/components/final-cta";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { projects } from "@/data/projects";
import { imageAssets } from "@/data/site";

export const metadata: Metadata = { title: "Projects | NexaCore" };

export default function ProjectsPage() {
  return (
    <main>
      <PageHero eyebrow="Projects" title="Enterprise case studies and delivery outcomes" copy="Selected implementations across cloud migration, network rollout, cybersecurity modernization, enterprise web, and managed IT operations." image={imageAssets.cloud} />
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Case studies" title="Challenge, solution, technology, and result" />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {projects.map((project) => (
              <article className="panel overflow-hidden" key={project.title}>
                <div className="relative h-64"><Image src={project.image} alt={project.title} fill className="object-cover" /></div>
                <div className="p-7">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-tech">{project.client} - {project.category}</p>
                  <h2 className="mt-3 font-display text-2xl font-bold text-navy">{project.title}</h2>
                  <div className="mt-5 grid gap-4 text-sm leading-6 text-slate-500">
                    <p><strong className="text-navy">Challenge:</strong> {project.challenge}</p>
                    <p><strong className="text-navy">Solution:</strong> {project.solution}</p>
                    <p><strong className="text-navy">Technology:</strong> Cloud, network, security, monitoring, and managed operations.</p>
                  </div>
                  <div className="mt-6 border-t border-slate-100 pt-5"><strong className="font-display text-3xl text-security">{project.result}</strong><span className="ml-2 text-xs font-bold text-slate-500">{project.metric}</span></div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <FinalCta />
    </main>
  );
}
