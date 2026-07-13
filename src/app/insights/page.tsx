import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/container";
import { FinalCta } from "@/components/final-cta";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { articles } from "@/data/articles";
import { imageAssets } from "@/data/site";

export const metadata: Metadata = { title: "Insights | NexaCore" };

const categories = ["Cloud", "Network", "Security", "Web Technology"];

export default function InsightsPage() {
  return (
    <main>
      <PageHero eyebrow="Insights" title="Enterprise technology insights for decision makers" copy="Articles and perspectives for cloud, network, security, web technology, and digital transformation planning." image={imageAssets.development} />
      <section className="py-20 sm:py-28">
        <Container>
          <div className="mb-10 flex flex-wrap gap-2">{categories.map((category) => <span className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold text-tech" key={category}>{category}</span>)}</div>
          <SectionHeading eyebrow="Articles" title="Latest technology perspectives" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {articles.map((article, index) => (
              <article className="panel overflow-hidden" key={article.title}>
                <div className="relative h-52"><Image src={article.image} alt={article.title} fill className="object-cover" /></div>
                <div className="p-6"><p className="text-[10px] font-bold uppercase tracking-wider text-tech">{article.category} - July {10 + index}, 2026</p><h2 className="mt-3 font-display text-xl font-bold text-navy">{article.title}</h2><p className="mt-3 text-sm leading-6 text-slate-500">{article.excerpt}</p></div>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <FinalCta />
    </main>
  );
}
