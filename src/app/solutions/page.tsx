import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/container";
import { FinalCta } from "@/components/final-cta";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { imageAssets, solutionPages } from "@/data/site";

export const metadata: Metadata = { title: "Solutions | NexaCore" };

export default function SolutionsPage() {
  return (
    <main>
      <PageHero eyebrow="Solutions" title="Integrated enterprise technology solutions" copy="Explore cloud, network, security, web development, server management, and managed IT services built for enterprise operations." image={imageAssets.cloud} />
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="All services" title="Six core capabilities, one accountable engineering partner" />
          <div className="mt-12 grid gap-6">
            {solutionPages.map((item, index) => (
              <article className="grid overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 lg:grid-cols-2" key={item.href}>
                <div className={`relative min-h-[320px] ${index % 2 ? "lg:order-2" : ""}`}><Image src={item.image} alt={item.title} fill className="object-cover" /></div>
                <div className="p-8 lg:p-10">
                  <p className="eyebrow">Solution</p>
                  <h2 className="mt-4 font-display text-3xl font-bold text-navy">{item.title}</h2>
                  <p className="mt-4 leading-7 text-slate-500">{item.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">{item.benefits.map((benefit) => <span className="rounded-full bg-blue-50 px-3 py-2 text-xs font-bold text-tech" key={benefit}>{benefit}</span>)}</div>
                  <Link href={item.href} className="mt-7 inline-flex items-center gap-2 rounded-lg bg-tech px-5 py-3 text-sm font-bold text-white">View detail <ArrowRight size={16} /></Link>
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
