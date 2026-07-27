"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";
import { SCHEDULE_DAYS, SCHEDULE_EVENTS } from "@/lib/constants";
import { HiClock, HiMapPin, HiTag } from "react-icons/hi2";

const CATEGORY_COLORS = {
  General: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  Keynote: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
  Networking: "bg-pink-500/10 text-pink-600 dark:text-pink-400 border-pink-500/20",
  Hacking: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  Workshop: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  Mentorship: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20",
  Social: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20",
  Judging: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
  Ceremony: "bg-amber-500/15 text-amber-500 border-amber-500/40 font-bold",
};

export default function Schedule() {
  const [activeDay, setActiveDay] = useState("day1");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const currentEvents = SCHEDULE_EVENTS[activeDay] || [];
  const categories = ["All", "Keynote", "Workshop", "Hacking", "Mentorship", "Judging", "Social"];

  const filteredEvents = selectedCategory === "All"
    ? currentEvents
    : currentEvents.filter((ev) => ev.category === selectedCategory);

  return (
    <AnimatedSection id="schedule" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="EVENT SCHEDULE"
          title="3 Days of High-Octane Action"
          subtitle="Explore keynotes, hands-on workshops, coding sprints, and mentorship office hours."
        />

        {/* Day Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          {SCHEDULE_DAYS.map((day) => {
            const isActive = activeDay === day.id;
            return (
              <button
                key={day.id}
                onClick={() => setActiveDay(day.id)}
                className={`relative px-6 py-3 rounded-2xl font-bold text-sm sm:text-base transition-all duration-200 focus:outline-none ${
                  isActive
                    ? "text-white shadow-lg shadow-indigo-500/30"
                    : "glass text-slate-700 dark:text-slate-300 hover:bg-indigo-500/10"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeDayTab"
                    className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{day.label}</span>
              </button>
            );
          })}
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  isSelected
                    ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-md"
                    : "bg-slate-200/60 dark:bg-slate-800/60 text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Timeline Events List */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeDay}-${selectedCategory}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="space-y-6 relative before:absolute before:inset-0 before:left-4 sm:before:left-1/2 before:-ml-px before:w-0.5 before:bg-gradient-to-b before:from-indigo-500 before:via-purple-500 before:to-pink-500"
          >
            {filteredEvents.length === 0 ? (
              <div className="text-center py-12 glass-card rounded-2xl">
                <p className="text-slate-500 dark:text-slate-400 font-medium">
                  No events found for category "{selectedCategory}" on this day.
                </p>
              </div>
            ) : (
              filteredEvents.map((event, idx) => (
                <div
                  key={idx}
                  className="relative flex flex-col sm:flex-row items-start group"
                >
                  {/* Timeline Dot Indicator */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 top-6 w-4 h-4 rounded-full bg-white dark:bg-slate-900 border-4 border-indigo-600 z-10 shadow-md group-hover:scale-125 transition-transform" />

                  {/* Card Container */}
                  <div
                    className={`w-full sm:w-[calc(50%-2rem)] pl-12 sm:pl-0 ${
                      idx % 2 === 0
                        ? "sm:mr-auto sm:text-right sm:pr-8"
                        : "sm:ml-auto sm:pl-8"
                    }`}
                  >
                    <div className="glass-card p-6 rounded-2xl">
                      {/* Meta Tags */}
                      <div
                        className={`flex flex-wrap items-center gap-2 mb-3 ${
                          idx % 2 === 0 ? "sm:justify-end" : "sm:justify-start"
                        }`}
                      >
                        <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                          <HiClock className="w-3.5 h-3.5" />
                          {event.time}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg border ${
                            CATEGORY_COLORS[event.category] ||
                            "bg-slate-500/10 text-slate-600"
                          }`}
                        >
                          <HiTag className="w-3.5 h-3.5" />
                          {event.category}
                        </span>
                      </div>

                      {/* Title */}
                      <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                        {event.title}
                      </h4>

                      {/* Description */}
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {event.description}
                      </p>

                      {/* Location Badge */}
                      <div
                        className={`mt-4 flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 ${
                          idx % 2 === 0 ? "sm:justify-end" : "sm:justify-start"
                        }`}
                      >
                        <HiMapPin className="w-4 h-4 text-pink-500" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </AnimatedSection>
  );
}
