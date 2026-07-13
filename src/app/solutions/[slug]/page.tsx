import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { FinalCta } from "@/components/final-cta";
import { PageHero } from "@/components/page-hero";
import { Architecture } from "@/components/architecture";
import { SectionHeading } from "@/components/section-heading";
import { TechnologyLogoWall } from "@/components/technology-logo-wall";
import { solutionPages, technologyByKey } from "@/data/site";

const detail: Record<string, { title: string; services: string[]; framework?: string[]; cta: string }> = {
  cloud: { title: "Cloud Infrastructure", services: ["Cloud VPS", "Dedicated Server", "Managed Cloud", "Backup Solution", "Disaster Recovery"], cta: "Deploy Your Cloud Infrastructure" },
  network: { title: "Network Solutions", services: ["LAN", "WAN", "VPN", "Firewall", "WiFi Enterprise", "Network Monitoring"], cta: "Design Your Enterprise Network" },
  security: { title: "Cyber Security", services: ["Security Audit", "Vulnerability Assessment", "Firewall", "Endpoint Security", "Monitoring"], framework: ["Identify", "Protect", "Detect", "Respond", "Recover"], cta: "Secure Your Digital Infrastructure" },
  web: { title: "Web Development", services: ["Corporate Website", "Web Application", "CMS", "API Integration", "SEO", "Performance Optimization"], cta: "Build Your Enterprise Website" },
  server: { title: "Server Management", services: ["Linux Server", "Windows Server", "Database Optimization", "Security Patch", "Backup Recovery"], cta: "Optimize Your Server Operations" },
  "managed-services": { title: "Managed IT Services", services: ["Monitoring", "Maintenance", "Helpdesk", "Server Support", "SLA Support"], cta: "Start Managed IT Support" },
};

export function generateStaticParams() {
  return Object.keys(detail).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: `${detail[slug]?.title ?? "Solution"} | NexaCore` };
}

export default async function SolutionDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = detail[slug];
  const overview = solutionPages.find((item) => item.href.endsWith(slug));
  if (!page || !overview) notFound();

  return (
    <main>
      <PageHero eyebrow="Solution detail" title={page.title} copy={overview.description} image={overview.image} current={page.title} />
      <section className="py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Services" title={`What we deliver for ${page.title}`} />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">{page.services.map((item) => <div className="panel p-5 text-sm font-bold text-navy" key={item}>{item}</div>)}</div>
            <div className="mt-10 grid grid-cols-2 gap-3">
              {["High Availability", "Scalability", "Security", "Performance"].map((item) => <div className="panel p-5 text-sm font-bold text-navy" key={item}>{item}</div>)}
            </div>
          </div>
          <div className="relative min-h-[420px] overflow-hidden rounded-2xl"><Image src={overview.image} alt={page.title} fill className="object-cover" sizes="(max-width:768px) 100vw, 50vw" /></div>
        </Container>
      </section>
      <section className="bg-white py-20 sm:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <Architecture />
          <div>
            <SectionHeading eyebrow="Architecture" title={slug === "network" ? "Enterprise network architecture" : "Reliable layered infrastructure"} copy="Every implementation is designed with controlled access, resilient layers, observability, and backup readiness." />
            <div className="mt-8 grid gap-4">
              {(page.framework ?? ["Secure access control", "Resilient application delivery", "Managed server and database layer", "Backup and recovery readiness"]).map((item) => (
                <div className="border-l-2 border-cyan bg-gradient-to-r from-blue-50 to-transparent py-3 pl-4 text-sm font-bold text-navy" key={item}>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
      {slug === "network" && <section className="py-20 sm:py-28"><Container><SectionHeading eyebrow="Equipment showcase" title="Enterprise network platforms" copy="Professional network infrastructure depends on proven vendors and mature operating practices." /><div className="mt-8"><TechnologyLogoWall items={technologyByKey.network} /></div></Container></section>}
      {slug === "web" && <section className="py-20 sm:py-28"><Container><SectionHeading eyebrow="Technology stack" title="Modern web engineering stack" copy="We build web platforms with established frameworks, typed engineering, and reliable data platforms." /><div className="mt-8"><TechnologyLogoWall items={technologyByKey.web} /></div></Container></section>}
      {slug === "security" && <section className="py-20 sm:py-28"><Container><SectionHeading eyebrow="Security ecosystem" title="Enterprise security platforms" copy="Security programs are strengthened with proven firewall, edge security, endpoint, and network protection technologies." /><div className="mt-8"><TechnologyLogoWall items={technologyByKey.security} /></div></Container></section>}
      {slug === "cloud" && <section className="bg-white py-20 sm:py-28"><Container><SectionHeading eyebrow="Cloud platform ecosystem" title="Cloud platforms we engineer with" copy="We design cloud environments around enterprise-grade platforms for scale, security, and operational resilience." /><div className="mt-8"><TechnologyLogoWall items={technologyByKey.cloud} /></div></Container></section>}
      {slug === "cloud" && <section className="py-20 sm:py-28"><Container><div className="panel p-8 text-center"><p className="eyebrow">SLA</p><strong className="mt-3 block font-display text-5xl text-security">99.9%</strong><p className="mt-2 text-sm font-semibold text-slate-500">Infrastructure uptime target</p></div></Container></section>}
      <FinalCta title={page.cta} />
    </main>
  );
}
