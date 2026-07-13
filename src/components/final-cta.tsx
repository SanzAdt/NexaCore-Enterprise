import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "./container";

export function FinalCta({ title = "Ready To Build Your Digital Infrastructure?", copy = "Talk with our technology experts and plan your next secure infrastructure move." }) {
  return (
    <section className="bg-navy py-16 text-white">
      <Container className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div>
          <p className="eyebrow !text-cyan">Consultation</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold">{title}</h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">{copy}</p>
        </div>
        <Link href="/contact" className="inline-flex w-fit items-center gap-2 rounded-lg bg-tech px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/25">
          Request Consultation <ArrowRight size={16} />
        </Link>
      </Container>
    </section>
  );
}
