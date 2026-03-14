"use client";

import { motion } from "framer-motion";

export default function SkillsAndCerts() {
  const skills = [
    { name: "Next.js", level: 90 },
    { name: "React.js", level: 85 },
    { name: "Tailwind CSS", level: 92 },
    { name: "Node.js", level: 80 },
    { name: "Firebase", level: 75 },
    { name: "UI/UX Design", level: 85 },
  ];

  const certificates = [
    { title: "Front-End Web Development", issuer: "Dicoding Indonesia", year: "2023" },
    { title: "JavaScript Programming Mastery", issuer: "FreeCodeCamp", year: "2022" },
    { title: "React Advanced Development", issuer: "Udemy", year: "2024" },
  ];

  return (
    <section className="py-16 sm:py-20 max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10 sm:mb-14"
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-4">
          <span className="text-gradient-premium">Skills & Sertifikasi</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Kombinasi kemampuan engineering dan UX untuk menghasilkan produk digital yang stabil, cepat, dan mudah dipakai.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-premium rounded-3xl p-6 sm:p-8 border border-white/10 space-y-6"
        >
          <h3 className="text-xl sm:text-2xl font-bold text-white">Technical Proficiency</h3>

          <div className="space-y-5">
            {skills.map((skill, i) => (
              <div key={skill.name} className="group">
                <div className="flex justify-between text-sm mb-2 text-gray-300 group-hover:text-white transition-colors">
                  <span className="font-medium tracking-wide">{skill.name}</span>
                  <span className="text-primary font-mono">{skill.level}%</span>
                </div>
                <div className="w-full bg-surface-light rounded-full h-2.5 overflow-hidden border border-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: i * 0.08, ease: "easeOut" }}
                    className="bg-gradient-to-r from-primary to-secondary h-full rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-premium rounded-3xl p-6 sm:p-8 border border-white/10"
        >
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-5">Achievements</h3>
          <ul className="grid gap-4">
            {certificates.map((cert, i) => (
              <motion.li
                key={cert.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="p-4 sm:p-5 glass-card rounded-2xl"
              >
                <div className="flex justify-between items-start gap-3">
                  <div>
                    <h4 className="font-semibold text-base sm:text-lg text-white">{cert.title}</h4>
                    <p className="text-gray-400 text-sm mt-1">{cert.issuer}</p>
                  </div>
                  <span className="bg-surface-light text-xs font-mono px-2.5 py-1 rounded-md text-gray-300 border border-white/5">
                    {cert.year}
                  </span>
                </div>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
