"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";
import { SPONSORS } from "@/lib/constants";
import { HiEnvelope, HiSparkles } from "react-icons/hi2";

export default function Sponsors() {
  return (
    <AnimatedSection id="sponsors" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="OUR SPONSORS"
          title="Backed by Global Tech Pioneers"
          subtitle="Empowered by industry leading organizations providing API credits, dev tooling, and recruitment fast-tracks."
        />

        <div className="space-y-16">
          {SPONSORS.map((tierGroup, tIdx) => (
            <div key={tierGroup.tier} className="text-center">
              <h3 className="text-sm font-extrabold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-8">
                — {tierGroup.tier} —
              </h3>

              <div
                className={`grid gap-6 ${
                  tierGroup.tier.includes("Title")
                    ? "grid-cols-1 sm:grid-cols-2 max-w-4xl mx-auto"
                    : tierGroup.tier.includes("Platinum")
                    ? "grid-cols-1 sm:grid-cols-3 max-w-5xl mx-auto"
                    : "grid-cols-2 sm:grid-cols-3 md:grid-cols-6 max-w-6xl mx-auto"
                }`}
              >
                {tierGroup.items.map((sponsor, sIdx) => (
                  <motion.div
                    key={sponsor.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: sIdx * 0.08 }}
                    className={`glass-card p-6 rounded-2xl flex flex-col items-center justify-center text-center group ${
                      tierGroup.tier.includes("Title") ? "py-10" : "py-6"
                    }`}
                  >
                    <span className="text-2xl sm:text-3xl font-black tracking-wider text-slate-800 dark:text-white group-hover:scale-105 transition-transform">
                      {sponsor.logoText}
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium mt-1">
                      {sponsor.logoSub}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Sponsor Call to Action */}
        <div className="mt-20 glass-card p-8 sm:p-10 rounded-3xl text-center max-w-3xl mx-auto relative overflow-hidden border border-indigo-500/30">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center justify-center gap-2">
            <HiSparkles className="w-6 h-6 text-amber-400" />
            Want to Sponsor HackVerse 2026?
          </h3>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 max-w-xl mx-auto">
            Connect with 500+ top engineering talent, host tech workshops, and mentor ambitious builders.
          </p>
          <a
            href="mailto:sponsors@hackverse.io"
            className="mt-6 inline-flex items-center gap-2 glow-btn px-6 py-3 rounded-full text-white font-semibold text-sm"
          >
            <HiEnvelope className="w-4 h-4" />
            <span>Become a Sponsor</span>
          </a>
        </div>
      </div>
    </AnimatedSection>
  );
}
