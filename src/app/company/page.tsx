import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/container";
import { FinalCta } from "@/components/final-cta";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { imageAssets, leadership } from "@/data/site";

export const metadata: Metadata = { title: "Company | NexaCore" };

const values = ["Reliability", "Innovation", "Security", "Excellence", "Partnership"];
const milestones = [
  ["2018", "Company founded with a focus on web and infrastructure engineering."],
  ["2020", "Cloud service expansion for VPS, dedicated server, and managed hosting."],
  ["2023", "Enterprise infrastructure projects across cloud, network, and security."],
  ["2026", "Digital infrastructure provider for national enterprise organizations."],
];

export default function CompanyPage() {
  return (
    <main>
      <PageHero eyebrow="Company" title="Your Strategic Digital Infrastructure Partner" copy="We build trust through disciplined engineering, secure architecture, and long-term operational partnership." image={imageAssets.meeting} />
      <section className="py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div className="relative min-h-[420px] overflow-hidden rounded-2xl"><Image src={imageAssets.about} alt="Technology executives discussing digital strategy" fill className="object-cover" sizes="(max-width:768px) 100vw, 50vw" /></div>
          <div>
            <SectionHeading eyebrow="About company" title="Built for organizations where technology must work every day" copy="NexaCore helps enterprises, government, universities, healthcare, finance, and manufacturing teams design and operate reliable digital infrastructure." />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="panel p-5"><h3 className="font-display font-bold text-navy">Vision</h3><p className="mt-2 text-sm leading-6 text-slate-500">To become a trusted national digital infrastructure partner for modern enterprises.</p></div>
              <div className="panel p-5"><h3 className="font-display font-bold text-navy">Mission</h3><p className="mt-2 text-sm leading-6 text-slate-500">Deliver secure, scalable, and well-managed technology systems with engineering excellence.</p></div>
            </div>
          </div>
        </Container>
      </section>
      <section className="bg-white py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Leadership" title="Meet Our Technology Experts" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {leadership.map((person) => (
              <article className="panel overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-xl" key={person.position}>
                <div className="relative h-[420px] overflow-hidden bg-gradient-to-b from-slate-950 via-navy to-slate-900 p-3">
                  <Image
                    src={person.image}
                    alt={`${person.name}, ${person.position} professional portrait`}
                    fill
                    className="object-contain object-top p-3"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-navy/50 to-transparent" />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold text-navy">{person.name}</h3>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[.16em] text-tech">{person.position}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-500">{person.expertise}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Values" title="The principles behind every engagement" />
          <div className="mt-10 grid gap-3 md:grid-cols-5">{values.map((value) => <div className="panel p-5 text-center font-display font-bold text-navy" key={value}>{value}</div>)}</div>
        </Container>
      </section>
      <section className="bg-white py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div><SectionHeading eyebrow="Milestone" title="A focused journey toward enterprise infrastructure delivery" /><div className="mt-8 space-y-4">{milestones.map(([year, text]) => <div className="panel p-5" key={year}><strong className="font-display text-2xl text-tech">{year}</strong><p className="mt-2 text-sm text-slate-500">{text}</p></div>)}</div></div>
          <div><SectionHeading eyebrow="Certifications" title="Standards and partner readiness" copy="Technology certifications, security standards, cloud readiness, and infrastructure partner practices are part of our delivery model." /><div className="mt-8 grid gap-3 sm:grid-cols-2">{["Cloud Architecture", "Security Operations", "Network Engineering", "Managed Services"].map((item) => <div className="panel p-5 text-sm font-bold text-navy" key={item}>{item}</div>)}</div></div>
        </Container>
      </section>
      <FinalCta />
    </main>
  );
}
