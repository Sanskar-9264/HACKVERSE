"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";
import { PRIZES } from "@/lib/constants";
import { HiTrophy, HiCheck, HiUser, HiSparkles, HiHeart, HiPaintBrush } from "react-icons/hi2";

const SPECIAL_ICONS = {
  User: HiUser,
  Sparkles: HiSparkles,
  Heart: HiHeart,
  Palette: HiPaintBrush,
};

export default function Prizes() {
  // Order for podium layout: 2nd Place (Left), 1st Place (Center - Elevated), 3rd Place (Right)
  const podiumOrder = [
    PRIZES.grand.find((p) => p.rank === 2),
    PRIZES.grand.find((p) => p.rank === 1),
    PRIZES.grand.find((p) => p.rank === 3),
  ];

  return (
    <AnimatedSection id="prizes" className="py-24 bg-slate-50/50 dark:bg-slate-950/40 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="REWARDS & PRIZES"
          title="$15,000+ Total Prize Pool"
          subtitle="Compete for cash rewards, Cloud credits, VC incubator access, and high-tech swag bags."
        />

        {/* Podium Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end mb-20">
          {podiumOrder.map((prize, idx) => {
            const isFirst = prize.rank === 1;
            return (
              <motion.div
                key={prize.place}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className={`glass-card p-8 rounded-3xl relative flex flex-col justify-between ${
                  isFirst
                    ? "md:-translate-y-6 border-amber-500/50 shadow-2xl shadow-amber-500/20 bg-gradient-to-b from-amber-500/10 via-transparent to-transparent"
                    : "border-slate-300/40 dark:border-slate-800"
                }`}
              >
                {/* Badge */}
                <div className="flex items-center justify-between mb-6">
                  <span className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r ${prize.color} shadow-md`}>
                    {prize.badge}
                  </span>
                  <div className={`p-3 rounded-2xl ${isFirst ? "bg-amber-500/20 text-amber-500" : "bg-indigo-500/10 text-indigo-500"}`}>
                    <HiTrophy className="w-6 h-6" />
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {prize.title}
                  </h3>
                  <div className="my-4">
                    <span className="text-4xl sm:text-5xl font-black glow-text tracking-tight">
                      {prize.reward}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 block mt-1">
                      Cash + Perks Bundle
                    </span>
                  </div>

                  {/* Perks List */}
                  <ul className="space-y-3 my-6 pt-6 border-t border-slate-200/60 dark:border-slate-800">
                    {prize.perks.map((perk, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                        <HiCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Special Category Track Prizes */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white text-center mb-8">
            Special Category Awards
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRIZES.special.map((item, idx) => {
              const IconComp = SPECIAL_ICONS[item.icon] || HiSparkles;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="glass-card p-6 rounded-2xl flex flex-col justify-between"
                >
                  <div>
                    <div className="p-3 w-fit rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 text-white mb-4 shadow-md">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-200/60 dark:border-slate-800">
                    <span className="text-lg font-extrabold text-indigo-600 dark:text-indigo-400">
                      {item.reward}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
