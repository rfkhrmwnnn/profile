"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import TypingText from "./TypingText";

export default function HeroSection() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-[100dvh] text-center overflow-hidden pt-24 sm:pt-28 px-4 sm:px-6">
      <div className="absolute inset-0 w-full h-full bg-background overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] animate-aurora mix-blend-screen" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[120px] animate-aurora delay-1000 mix-blend-screen" />
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.4]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center gap-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-white/5 border border-white/10 text-xs sm:text-sm text-primary-light font-medium mb-6 sm:mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Available for Freelance Projects
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight text-white mb-4 sm:mb-6 leading-[1.1]">
            Portfolio Premium untuk
            <br />
            <span className="text-gradient-premium">Developer & Automation</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="h-8 md:h-12 flex items-center justify-center"
        >
          <TypingText />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed"
        >
          Saya membantu brand dan bisnis membangun website, aplikasi, dashboard, dan automation workflow dengan tampilan modern, performa cepat, serta pengalaman responsif di semua perangkat.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease: "easeOut" }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-3xl mt-4"
        >
          {[
            ["35+", "Project selesai"],
            ["4+", "Tahun eksplorasi"],
            ["100%", "Responsif design"],
          ].map(([value, label]) => (
            <div key={label} className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-md">
              <p className="text-2xl font-black text-white">{value}</p>
              <p className="text-sm text-gray-400">{label}</p>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mt-6 sm:mt-8 w-full sm:w-auto"
        >
          <Link
            href="/projects"
            className="group relative px-7 py-3.5 rounded-xl bg-primary text-white font-semibold transition-all shadow-[0_0_40px_-10px_rgba(99,102,241,0.5)] hover:-translate-y-1 w-full sm:w-auto text-center overflow-hidden"
          >
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shine" />
            Lihat Project
          </Link>
          <Link
            href="/cv"
            className="px-7 py-3.5 rounded-xl bg-surface-light border border-white/10 hover:bg-surface text-gray-200 font-medium transition-all hover:-translate-y-1 w-full sm:w-auto text-center"
          >
            Lihat CV
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
