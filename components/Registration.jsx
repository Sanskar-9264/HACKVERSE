"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";
import { TRACKS } from "@/lib/constants";
import {
  HiUser,
  HiEnvelope,
  HiGlobeAlt,
  HiCheckCircle,
  HiSparkles,
  HiExclamationCircle,
} from "react-icons/hi2";

// Zod Validation Schema
const registrationSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  github: z
    .string()
    .url("Please enter a valid URL (e.g. https://github.com/username)")
    .or(z.string().length(0)),
  track: z.string().min(1, "Please select a target hackathon track."),
  teamType: z.string().min(1, "Please select your team setup."),
  teamName: z.string().optional(),
  experience: z.string().min(1, "Please select your experience level."),
  tshirt: z.string().min(1, "Please select a T-Shirt size."),
  agreedToTerms: z.boolean().refine((val) => val === true, {
    message: "You must accept the hackathon rules and code of conduct.",
  }),
});

export default function Registration() {
  const [submittedData, setSubmittedData] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      fullName: "",
      email: "",
      github: "",
      track: "ai-agents",
      teamType: "Solo Hacker",
      teamName: "",
      experience: "Intermediate",
      tshirt: "L",
      agreedToTerms: false,
    },
  });

  const teamTypeWatch = watch("teamType");

  const onSubmit = (data) => {
    setIsSubmitting(true);

    // Trigger Confetti Blast
    setTimeout(() => {
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#6366f1", "#8b5cf6", "#ec4899", "#10b981", "#f59e0b"],
      });

      setSubmittedData(data);
      setIsSubmitting(false);
    }, 800);
  };

  return (
    <AnimatedSection id="register" className="py-24 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="JOIN HACKVERSE"
          title="Secure Your Spot Today"
          subtitle="Registration is 100% free. Reserve your spot to access workshops, swag bags, and $15,000+ in rewards."
        />

        <div className="glass-card p-8 sm:p-12 rounded-3xl relative border border-indigo-500/30 shadow-2xl">
          <AnimatePresence mode="wait">
            {submittedData ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-10"
              >
                <div className="w-20 h-20 mx-auto rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center mb-6">
                  <HiCheckCircle className="w-12 h-12" />
                </div>
                <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white">
                  Registration Confirmed! 🎉
                </h3>
                <p className="mt-3 text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
                  Welcome to HackVerse 2026, <strong className="text-indigo-600 dark:text-indigo-400">{submittedData.fullName}</strong>! We've dispatched your confirmation ticket to <strong>{submittedData.email}</strong>.
                </p>

                <div className="mt-8 p-6 rounded-2xl glass text-left max-w-md mx-auto space-y-2 text-sm text-slate-700 dark:text-slate-300 border border-indigo-500/20">
                  <div><strong>Track:</strong> {TRACKS.find((t) => t.id === submittedData.track)?.title || submittedData.track}</div>
                  <div><strong>Setup:</strong> {submittedData.teamType} {submittedData.teamName ? `(${submittedData.teamName})` : ""}</div>
                  <div><strong>Experience:</strong> {submittedData.experience}</div>
                  <div><strong>T-Shirt Size:</strong> {submittedData.tshirt}</div>
                </div>

                <button
                  onClick={() => {
                    setSubmittedData(null);
                    reset();
                  }}
                  className="mt-8 glow-btn px-8 py-3.5 rounded-full text-white font-semibold"
                >
                  Register Another Team Member
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-6"
              >
                {/* Full Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                      Full Name *
                    </label>
                    <div className="relative">
                      <HiUser className="absolute left-3.5 top-3.5 w-5 h-5 text-slate-400" />
                      <input
                        {...register("fullName")}
                        type="text"
                        placeholder="Alex Rivera"
                        className={`w-full pl-11 pr-4 py-3 rounded-xl bg-white/70 dark:bg-slate-900/80 border text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                          errors.fullName
                            ? "border-red-500"
                            : "border-slate-300/60 dark:border-slate-800"
                        }`}
                      />
                    </div>
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                        <HiExclamationCircle className="w-3.5 h-3.5" />
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                      Email Address *
                    </label>
                    <div className="relative">
                      <HiEnvelope className="absolute left-3.5 top-3.5 w-5 h-5 text-slate-400" />
                      <input
                        {...register("email")}
                        type="email"
                        placeholder="alex@hackverse.io"
                        className={`w-full pl-11 pr-4 py-3 rounded-xl bg-white/70 dark:bg-slate-900/80 border text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                          errors.email
                            ? "border-red-500"
                            : "border-slate-300/60 dark:border-slate-800"
                        }`}
                      />
                    </div>
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                        <HiExclamationCircle className="w-3.5 h-3.5" />
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* GitHub & Track */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                      GitHub / Portfolio URL
                    </label>
                    <div className="relative">
                      <HiGlobeAlt className="absolute left-3.5 top-3.5 w-5 h-5 text-slate-400" />
                      <input
                        {...register("github")}
                        type="text"
                        placeholder="https://github.com/alexrivera"
                        className={`w-full pl-11 pr-4 py-3 rounded-xl bg-white/70 dark:bg-slate-900/80 border text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                          errors.github
                            ? "border-red-500"
                            : "border-slate-300/60 dark:border-slate-800"
                        }`}
                      />
                    </div>
                    {errors.github && (
                      <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                        <HiExclamationCircle className="w-3.5 h-3.5" />
                        {errors.github.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                      Target Track *
                    </label>
                    <select
                      {...register("track")}
                      className="w-full px-4 py-3 rounded-xl bg-white/70 dark:bg-slate-900/80 border border-slate-300/60 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      {TRACKS.map((t) => (
                        <option key={t.id} value={t.id} className="dark:bg-slate-900">
                          {t.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Team Type & Team Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                      Participation Format *
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {["Solo Hacker", "Team of 2-4"].map((type) => (
                        <label
                          key={type}
                          className={`flex items-center justify-center p-3 rounded-xl border text-xs font-bold cursor-pointer transition-all ${
                            teamTypeWatch === type
                              ? "bg-indigo-600 text-white border-indigo-600 shadow-md"
                              : "glass text-slate-700 dark:text-slate-300 border-slate-300/60 dark:border-slate-800"
                          }`}
                        >
                          <input
                            {...register("teamType")}
                            type="radio"
                            value={type}
                            className="sr-only"
                          />
                          {type}
                        </label>
                      ))}
                    </div>
                  </div>

                  {teamTypeWatch === "Team of 2-4" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                    >
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                        Team Name
                      </label>
                      <input
                        {...register("teamName")}
                        type="text"
                        placeholder="CyberSynthetics"
                        className="w-full px-4 py-3 rounded-xl bg-white/70 dark:bg-slate-900/80 border border-slate-300/60 dark:border-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </motion.div>
                  )}
                </div>

                {/* Experience & T-Shirt */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                      Experience Level *
                    </label>
                    <select
                      {...register("experience")}
                      className="w-full px-4 py-3 rounded-xl bg-white/70 dark:bg-slate-900/80 border border-slate-300/60 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="Beginner">First-Time Hacker (Beginner)</option>
                      <option value="Intermediate">Intermediate Developer</option>
                      <option value="Advanced">Experienced Veteran</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                      Swag T-Shirt Size *
                    </label>
                    <select
                      {...register("tshirt")}
                      className="w-full px-4 py-3 rounded-xl bg-white/70 dark:bg-slate-900/80 border border-slate-300/60 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="S">Small (S)</option>
                      <option value="M">Medium (M)</option>
                      <option value="L">Large (L)</option>
                      <option value="XL">Extra Large (XL)</option>
                      <option value="2XL">Double XL (2XL)</option>
                    </select>
                  </div>
                </div>

                {/* Terms Checkbox */}
                <div className="pt-2">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      {...register("agreedToTerms")}
                      type="checkbox"
                      className="mt-1 rounded text-indigo-600 focus:ring-indigo-500 h-4 w-4"
                    />
                    <span className="text-xs text-slate-600 dark:text-slate-400">
                      I agree to the HackVerse Code of Conduct, event policies, and consent to receive hackathon updates.
                    </span>
                  </label>
                  {errors.agreedToTerms && (
                    <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                      <HiExclamationCircle className="w-3.5 h-3.5" />
                      {errors.agreedToTerms.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full glow-btn py-4 rounded-2xl text-white font-extrabold text-base flex items-center justify-center gap-2 shadow-xl hover:scale-[1.01] active:scale-[0.99] transition-transform"
                  >
                    {isSubmitting ? (
                      <span className="inline-flex items-center gap-2">
                        <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Confirming Spot...
                      </span>
                    ) : (
                      <>
                        <HiSparkles className="w-5 h-5" />
                        <span>Complete Hackathon Registration</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </AnimatedSection>
  );
}
