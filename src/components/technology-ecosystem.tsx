"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { technologyCategories } from "@/data/site";
import { Container } from "./container";
import { SectionHeading } from "./section-heading";
import { TechnologyLogoWall } from "./technology-logo-wall";

export function TechnologyEcosystem() {
  const [active, setActive] = useState(technologyCategories[0].key);
  const current = technologyCategories.find((category) => category.key === active) ?? technologyCategories[0];

  return (
    <section className="bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Technology ecosystem"
          title="Powered By Industry-Leading Technologies"
          copy="We leverage proven technologies and enterprise platforms to build secure, scalable, and reliable digital infrastructure."
        />
        <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
          {technologyCategories.map((category) => (
            <button
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${
                active === category.key ? "bg-tech text-white shadow-lg shadow-blue-500/20" : "border border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:text-tech"
              }`}
              key={category.key}
              onClick={() => setActive(category.key)}
            >
              {category.label}
            </button>
          ))}
        </div>
        <motion.div
          key={current.key}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-10"
        >
          <TechnologyLogoWall items={current.items} />
        </motion.div>
      </Container>
    </section>
  );
}
