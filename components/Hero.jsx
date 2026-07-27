"use client";

import { motion } from "framer-motion";
import { HiSparkles, HiCalendar, HiMapPin, HiTrophy, HiArrowRight, HiPlay } from "react-icons/hi2";
import { HACKATHON_DETAILS } from "@/lib/constants";
import Countdown from "./Countdown";

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden bg-grid-pattern min-h-screen flex items-center">
      {/* Background Glowing Blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-indigo-500/20 via-purple-500/20 to-pink-500/20 rounded-full blur-3xl pointer-events-none animate-blob" />
      <div className="absolute top-1/3 left-1/4 w-[350px] h-[350px] bg-cyan-500/15 rounded-full blur-3xl pointer-events-none animate-blob animation-delay-2000" />
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-purple-500/15 rounded-full blur-3xl pointer-events-none animate-blob animation-delay-4000" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center">
        {/* Live Pill */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/10 dark:bg-white/10 border border-slate-300/50 dark:border-white/15 backdrop-blur-md mb-8 text-xs sm:text-sm font-semibold"
        >
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="text-slate-800 dark:text-slate-200">
            {HACKATHON_DETAILS.status} • {HACKATHON_DETAILS.displayDate}
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.1] text-slate-900 dark:text-white max-w-5xl mx-auto"
        >
          Build the Next Era of{" "}
          <span className="glow-text">Intelligent Tech</span>
        </motion.h1>

        {/* Tagline / Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed"
        >
          {HACKATHON_DETAILS.description}
        </motion.p>

        {/* Quick Info Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-sm font-medium text-slate-700 dark:text-slate-300"
        >
          <div className="flex items-center gap-2 glass px-4 py-2 rounded-xl">
            <HiTrophy className="w-5 h-5 text-amber-500" />
            <span>Prize Pool: <strong className="text-indigo-600 dark:text-indigo-400 font-bold">{HACKATHON_DETAILS.prizePool}</strong></span>
          </div>
          <div className="flex items-center gap-2 glass px-4 py-2 rounded-xl">
            <HiCalendar className="w-5 h-5 text-indigo-500" />
            <span>{HACKATHON_DETAILS.duration} Non-Stop</span>
          </div>
          <div className="flex items-center gap-2 glass px-4 py-2 rounded-xl">
            <HiMapPin className="w-5 h-5 text-pink-500" />
            <span>{HACKATHON_DETAILS.location}</span>
          </div>
        </motion.div>

        {/* Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          <button
            onClick={() => scrollTo("#register")}
            className="w-full sm:w-auto glow-btn px-8 py-4 rounded-full text-white font-bold text-base flex items-center justify-center gap-3 group shadow-xl"
          >
            <HiSparkles className="w-5 h-5" />
            <span>Register Your Team</span>
            <HiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => scrollTo("#schedule")}
            className="w-full sm:w-auto glass px-8 py-4 rounded-full text-slate-800 dark:text-white font-bold text-base flex items-center justify-center gap-3 hover:bg-indigo-500/10 hover:border-indigo-500/40 transition-all"
          >
            <HiPlay className="w-4 h-4 text-indigo-500" />
            <span>View Hackathon Schedule</span>
          </button>
        </motion.div>

        {/* Embedded Countdown Widget */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-16 max-w-4xl mx-auto"
        >
          <Countdown targetDate={HACKATHON_DETAILS.startDate} />
        </motion.div>
      </div>
    </section>
  );
}
