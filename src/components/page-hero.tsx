import Image from "next/image";
import { Container } from "./container";
import { Breadcrumb } from "./breadcrumb";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  copy: string;
  image: string;
  current?: string;
};

export function PageHero({ eyebrow, title, copy, image, current }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-navy pb-16 pt-32 text-white sm:pt-40">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_15%,rgba(0,184,255,.25),transparent_36%)]" />
      <Container className="relative grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <Breadcrumb current={current ?? title} light />
          <p className="eyebrow !mt-8 !text-cyan">{eyebrow}</p>
          <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300">{copy}</p>
        </div>
        <div className="relative min-h-[360px] overflow-hidden rounded-2xl border border-white/10">
          <Image src={image} alt={title} fill priority className="object-cover" sizes="(max-width: 768px) 100vw, 55vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/65 via-transparent to-transparent" />
        </div>
      </Container>
    </section>
  );
}
