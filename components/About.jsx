"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";
import { STATS, TRACKS } from "@/lib/constants";
import {
  HiTrophy,
  HiUsers,
  HiClock,
  HiSquare2Stack,
  HiBriefcase,
  HiCpuChip,
  HiGlobeAlt,
  HiRocketLaunch,
  HiHeart,
} from "react-icons/hi2";

const STAT_ICONS = {
  Trophy: HiTrophy,
  Users: HiUsers,
  Clock: HiClock,
  Layers: HiSquare2Stack,
  Briefcase: HiBriefcase,
};

const TRACK_ICONS = {
  Brain: HiCpuChip,
  Coins: HiGlobeAlt,
  Rocket: HiRocketLaunch,
  HeartPulse: HiHeart,
};

export default function About() {
  return (
    <AnimatedSection id="about" className="py-24 bg-slate-50/50 dark:bg-slate-950/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="ABOUT HACKVERSE"
          title="Where Code Meets Visionary Innovation"
          subtitle="HackVerse brings together the brightest engineers, creators, and problem solvers to build groundbreaking projects in AI, Web3, HealthTech, and Open Innovation."
        />

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 sm:gap-6 mb-20">
          {STATS.map((stat, idx) => {
            const IconComponent = STAT_ICONS[stat.icon] || HiTrophy;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="glass-card p-6 rounded-2xl text-center flex flex-col items-center justify-center group"
              >
                <div className="p-3 rounded-2xl bg-indigo-500/10 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 mb-3 group-hover:scale-110 transition-transform">
                  <IconComponent className="w-6 h-6" />
                </div>
                <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {stat.value}
                </span>
                <span className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
                  {stat.label}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Tracks Title */}
        <div id="tracks" className="pt-8">
          <SectionHeading
            badge="EXPLORE TRACKS"
            title="Choose Your Challenge & Win Big"
            subtitle="Compete in tailored tracks designed for specific tech stacks and domain problems."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TRACKS.map((track, idx) => {
              const TrackIcon = TRACK_ICONS[track.icon] || HiCpuChip;
              return (
                <motion.div
                  key={track.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass-card p-8 rounded-3xl relative overflow-hidden flex flex-col justify-between group"
                >
                  {/* Decorative Glow Blob */}
                  <div
                    className="absolute -top-12 -right-12 w-40 h-40 rounded-full blur-3xl pointer-events-none group-hover:scale-150 transition-transform duration-500"
                    style={{ background: track.glowColor }}
                  />

                  <div>
                    {/* Header */}
                    <div className="flex items-center gap-4 mb-5">
                      <div className={`p-3.5 rounded-2xl bg-gradient-to-tr ${track.color} text-white shadow-lg shadow-indigo-500/20`}>
                        <TrackIcon className="w-7 h-7" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                          {track.title}
                        </h3>
                        <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                          {track.prizes}
                        </span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                      {track.description}
                    </p>
                  </div>

                  {/* Tech Tags */}
                  <div className="pt-4 border-t border-slate-200/60 dark:border-slate-800/60 flex flex-wrap gap-2">
                    {track.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-200/60 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-300/40 dark:border-slate-700/40"
                      >
                        {tag}
                      </span>
                    ))}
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
