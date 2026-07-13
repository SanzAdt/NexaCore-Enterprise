import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/container";
import { FinalCta } from "@/components/final-cta";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { careers } from "@/data/careers";
import { imageAssets } from "@/data/site";

export const metadata: Metadata = { title: "Career | NexaCore" };

const benefits = ["Modern workplace", "Learning environment", "Certification support", "Technology exposure"];

export default function CareerPage() {
  return (
    <main>
      <PageHero eyebrow="Career" title="Engineer the future with us" copy="Join a team building secure cloud, network, security, and web infrastructure for serious organizations." image={imageAssets.career} />
      <section className="py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Culture" title="A workplace for people who care about reliable engineering" copy="We value clarity, ownership, learning, and practical delivery. Our teams work with real infrastructure, real client needs, and meaningful technology challenges." />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">{benefits.map((item) => <div className="panel p-5 text-sm font-bold text-navy" key={item}>{item}</div>)}</div>
          </div>
          <div className="relative min-h-[420px] overflow-hidden rounded-2xl"><Image src={imageAssets.about} alt="Technology team culture" fill className="object-cover" /></div>
        </Container>
      </section>
      <section className="bg-white py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Open positions" title="Available roles" />
          <div className="mt-10 grid gap-3 md:grid-cols-2">{careers.map((career) => <div className="panel flex items-center justify-between p-5" key={career}><span className="font-bold text-navy">{career}</span><a href="/contact" className="text-xs font-bold text-tech">Apply</a></div>)}</div>
        </Container>
      </section>
      <FinalCta title="Ready to build serious infrastructure with us?" />
    </main>
  );
}
