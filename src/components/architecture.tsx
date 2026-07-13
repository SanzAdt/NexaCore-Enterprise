"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { imageAssets } from "@/data/site";

export function Architecture({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl border border-cyan/20 bg-navy pt-6 shadow-glow ${compact ? "min-h-[300px]" : "min-h-[480px]"}`}>
      <Image
        src={imageAssets.architecture}
        alt="Realistic enterprise cloud infrastructure architecture visualization with data center, secure gateway, server clusters, and global network data flow"
        fill
        className="object-cover"
        style={{ objectPosition: "center 58%" }}
        sizes={compact ? "(max-width: 768px) 100vw, 40vw" : "(max-width: 768px) 100vw, 50vw"}
      />
      <div className="absolute inset-x-0 top-0 z-10 h-12 bg-gradient-to-b from-navy via-navy/75 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent" />
      <div className="absolute inset-0 data-flow-overlay opacity-80" />
      <motion.div
        className="absolute left-[14%] top-[62%] h-3 w-3 rounded-full bg-cyan shadow-[0_0_24px_rgba(0,184,255,.95)]"
        animate={{ scale: [1, 1.7, 1], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 2.2, repeat: Infinity }}
      />
      <motion.div
        className="absolute right-[28%] top-[28%] h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_22px_rgba(255,255,255,.9)]"
        animate={{ scale: [1, 1.9, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2.6, repeat: Infinity, delay: 0.35 }}
      />
      <motion.div
        className="absolute bottom-[22%] right-[15%] h-3 w-3 rounded-full bg-tech shadow-[0_0_24px_rgba(0,102,255,.95)]"
        animate={{ scale: [1, 1.65, 1], opacity: [0.75, 1, 0.75] }}
        transition={{ duration: 2.4, repeat: Infinity, delay: 0.7 }}
      />
      <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7">
        <p className="text-[10px] font-bold uppercase tracking-[.22em] text-cyan">Enterprise architecture visualization</p>
        <h3 className={`${compact ? "mt-2 text-lg" : "mt-3 text-2xl"} max-w-xl font-display font-extrabold text-white`}>
          Secure cloud core, data center backbone, and real-time network data flow.
        </h3>
      </div>
    </div>
  );
}
