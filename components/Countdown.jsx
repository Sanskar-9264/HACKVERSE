"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { HiClock } from "react-icons/hi2";

export default function Countdown({ targetDate }) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isExpired: false,
  });

  useEffect(() => {
    const calculateTime = () => {
      const target = new Date(targetDate).getTime();
      const now = new Date().getTime();
      const difference = target - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds, isExpired: false });
    };

    calculateTime();
    const timer = setInterval(calculateTime, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <div className="glass-card p-6 sm:p-8 rounded-3xl border border-indigo-500/20 shadow-2xl relative overflow-hidden">
      {/* Background Accent Lines */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-pink-500/10 rounded-full blur-2xl pointer-events-none" />

      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
            <HiClock className="w-6 h-6 animate-spin-slow" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 justify-center md:justify-start">
              Hacking Begins In
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Count down to opening ceremony
            </p>
          </div>
        </div>

        {/* Ticker Cards */}
        <div className="grid grid-cols-4 gap-2 sm:gap-4 w-full md:w-auto">
          {units.map((unit, idx) => (
            <div key={unit.label} className="flex flex-col items-center">
              <motion.div
                key={unit.value}
                initial={{ scale: 0.9, opacity: 0.8 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="w-16 sm:w-20 h-16 sm:h-20 flex items-center justify-center rounded-2xl bg-white/80 dark:bg-slate-900/90 border border-indigo-500/20 dark:border-indigo-500/30 shadow-inner"
              >
                <span className="text-2xl sm:text-4xl font-extrabold tracking-tight glow-text font-mono">
                  {String(unit.value).padStart(2, "0")}
                </span>
              </motion.div>
              <span className="mt-2 text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
