import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/container";
import { FinalCta } from "@/components/final-cta";
import { SectionHeading } from "@/components/section-heading";
import { Architecture } from "@/components/architecture";
import { TechnologyEcosystem } from "@/components/technology-ecosystem";
import { TechnologyPartners } from "@/components/technology-partners";
import { company } from "@/config/company";
import { articles } from "@/data/articles";
import { projects } from "@/data/projects";
import { imageAssets, solutionPages } from "@/data/site";

const clients = ["Nusantara Finance Group", "Artha Manufacturing", "Prima Healthcare", "Vertex Retail", "Digital Education Network"];

export default function Home() {
  return (
    <main>
      <section className="relative overflow-hidden bg-navy pb-16 pt-32 text-white sm:pb-24 sm:pt-40">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(0,184,255,.28),transparent_34%)]" />
        <Container className="relative grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <p className="eyebrow !text-cyan">Enterprise Digital Infrastructure Partner</p>
            <h1 className="mt-5 max-w-4xl font-display text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-6xl">
              Building Secure Digital Infrastructure For Modern Enterprises
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300">{company.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-tech px-5 py-3 text-sm font-bold shadow-lg shadow-blue-500/30">
                Request Consultation <ArrowRight size={16} />
              </Link>
              <Link href="/solutions" className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-3 text-sm font-bold hover:bg-white/10">
                Explore Solutions <ArrowRight size={16} />
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold text-slate-300">
              {["99.9% Infrastructure Reliability", "24/7 Monitoring Support", company.tagline].map((item) => (
                <span key={item} className="flex items-center gap-2"><CheckCircle2 size={15} className="text-security" />{item}</span>
              ))}
            </div>
          </div>
          <div className="relative min-h-[430px] overflow-hidden rounded-2xl border border-white/10">
            <Image src={imageAssets.hero} alt="Enterprise data center with IT engineer monitoring server infrastructure" fill priority className="object-cover" sizes="(max-width: 768px) 100vw, 55vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
          </div>
        </Container>
      </section>

      <section className="border-b border-slate-200 bg-white py-8">
        <Container>
          <p className="mb-5 text-center text-[10px] font-bold uppercase tracking-[.2em] text-slate-400">Trusted Technology Partner</p>
          <div className="grid grid-cols-2 gap-y-5 text-center text-xs font-bold text-slate-400 sm:grid-cols-5">
            {clients.map((client) => <span className="transition hover:text-tech" key={client}>{client}</span>)}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-[.95fr_1.05fr]">
          <div className="relative min-h-[420px] overflow-hidden rounded-2xl">
            <Image src={imageAssets.about} alt="Professional IT engineers discussing cloud architecture" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
          </div>
          <div>
            <SectionHeading eyebrow="Company introduction" title="A strategic infrastructure partner for enterprise teams" copy="NexaCore helps organizations plan, deploy, and operate secure digital infrastructure across applications, cloud, network, and cybersecurity." />
            <Link href="/company" className="mt-7 inline-flex items-center gap-2 rounded-lg bg-tech px-5 py-3 text-sm font-bold text-white">
              Learn More About Us <ArrowRight size={16} />
            </Link>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Main solutions" title="Enterprise capabilities for real operational needs" />
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {solutionPages.slice(0, 5).map((item) => (
              <Link href={item.href} key={item.href} className="panel group overflow-hidden transition hover:-translate-y-1 hover:shadow-lg">
                <div className="relative h-44"><Image src={item.image} alt={item.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" /></div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-bold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">{item.description}</p>
                  <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-tech">View detail <ArrowRight size={14} /></span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Technology capability" title="Cloud, server, network, security, and development under one engineering practice" copy="Our teams work with proven enterprise platforms, not generic tooling, to build systems that can be operated with confidence." />
          </div>
          <Architecture />
        </Container>
      </section>

      <TechnologyEcosystem />

      <TechnologyPartners />

      <section className="bg-white py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Case study preview" title="Technology outcomes that move business forward" />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {projects.slice(0, 3).map((project) => (
              <Link href="/projects" className="panel overflow-hidden" key={project.title}>
                <div className="relative h-44"><Image src={project.image} alt={project.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" /></div>
                <div className="p-6">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-tech">{project.category}</p>
                  <h3 className="mt-3 font-display text-lg font-bold text-navy">{project.title}</h3>
                  <strong className="mt-4 block font-display text-2xl text-security">{project.result}</strong>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Latest insights" title="Practical perspectives for technology leaders" />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {articles.map((article) => (
              <Link href="/insights" className="panel overflow-hidden" key={article.title}>
                <div className="relative h-40"><Image src={article.image} alt={article.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" /></div>
                <div className="p-6">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-tech">{article.category}</p>
                  <h3 className="mt-3 font-display text-lg font-bold text-navy">{article.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">{article.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <FinalCta />
    </main>
  );
}
