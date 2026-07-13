import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/container";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { company } from "@/config/company";
import { imageAssets } from "@/data/site";

export const metadata: Metadata = { title: "Contact | NexaCore" };

export default function ContactPage() {
  return (
    <main>
      <PageHero eyebrow="Contact" title="Talk With Technology Experts" copy="Tell us about your cloud, network, security, web, or managed IT requirement. Our team will help plan the right next step." image={imageAssets.meeting} />
      <section className="py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <div className="relative min-h-[320px] overflow-hidden rounded-2xl"><Image src={imageAssets.career} alt="Modern enterprise technology office reception" fill className="object-cover" /></div>
            <div className="mt-8 grid gap-3">
              <div className="panel p-5"><h2 className="font-display font-bold text-navy">Office</h2><p className="mt-2 text-sm text-slate-500">{company.office}</p></div>
              <div className="panel p-5"><h2 className="font-display font-bold text-navy">Email</h2><a className="mt-2 block text-sm font-bold text-tech" href={`mailto:${company.email}`}>{company.email}</a></div>
              <div className="panel p-5"><h2 className="font-display font-bold text-navy">Google Maps</h2><div className="mt-3 grid h-48 place-items-center rounded-xl bg-slate-100 text-sm font-bold text-slate-400">Jakarta Technology Center Map Placeholder</div></div>
            </div>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
            <ContactForm />
          </div>
        </Container>
      </section>
    </main>
  );
}
