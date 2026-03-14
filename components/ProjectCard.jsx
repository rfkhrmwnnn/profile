"use client";

import Link from "next/link";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";

export default function ProjectCard({ title, desc, slug }) {
  return (
    <Link href={`/projects/${slug}`} className="group block relative h-full">
      <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl" />

      <div className="glass-premium h-full p-6 sm:p-7 rounded-3xl flex flex-col justify-between group-hover:bg-surface/80 group-hover:scale-[1.015] transition-all duration-500 border border-white/10 hover:border-white/20">
        <div>
          <div className="flex justify-between items-start mb-5 gap-3">
            <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-primary-light transition-colors line-clamp-2">
              {title}
            </h3>
            <div className="p-2 rounded-full bg-white/5 group-hover:bg-primary/20 transition-colors shrink-0">
              <ArrowUpRightIcon className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </div>
          </div>
          <p className="text-gray-300 leading-relaxed mb-6 text-sm sm:text-base line-clamp-4">{desc}</p>
        </div>

        <div className="flex items-center text-sm font-medium text-primary-light group-hover:text-white transition-colors gap-2">
          Lihat Detail Proyek
          <span className="h-px w-8 bg-current opacity-50 group-hover:w-14 transition-all duration-500" />
        </div>
      </div>
    </Link>
  );
}
