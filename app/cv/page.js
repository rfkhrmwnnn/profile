import Link from "next/link";
import CvActions from "../../components/CvActions";
import FadeInSection from "../../components/FadeInSection";

export const metadata = {
  title: "CV Pribadi | Rifki Hermawan",
  description: "CV pribadi Rifki Hermawan — Full Stack Developer, UI/UX Enthusiast, dan Automation Specialist.",
};

const profile = [
  ["Nama", "Rifki Hermawan"],
  ["Role", "Full Stack Developer & Automation Specialist"],
  ["Lokasi", "Indonesia"],
  ["Email", "rifki.dev@mail.com"],
  ["WhatsApp", "+62 812 0000 0000"],
];

const experiences = [
  {
    role: "Freelance Full Stack Developer",
    period: "2022 — Sekarang",
    details: [
      "Membangun website company profile, e-commerce, dashboard admin, dan aplikasi operasional berbasis web.",
      "Mengintegrasikan payment flow, autentikasi, database, dan reporting real-time sesuai kebutuhan bisnis.",
      "Menerapkan responsive design agar produk nyaman dipakai di mobile, tablet, dan desktop.",
    ],
  },
  {
    role: "Automation & Bot Developer",
    period: "2023 — Sekarang",
    details: [
      "Membuat bot WhatsApp untuk autoresponder, manajemen pelanggan, dan notifikasi operasional.",
      "Merancang workflow otomatis untuk mengurangi pekerjaan manual dan mempercepat respon layanan.",
    ],
  },
];

const skills = [
  "Next.js",
  "React.js",
  "Tailwind CSS",
  "Node.js",
  "Firebase",
  "REST API",
  "UI/UX Design",
  "WhatsApp Bot",
  "Automation Workflow",
  "Responsive Design",
];

const projects = [
  "E-Commerce Modern dengan dashboard admin dan checkout flow.",
  "Bot WhatsApp untuk otomatisasi customer service dan campaign.",
  "Aplikasi Absensi berbasis QR dengan laporan real-time.",
];

export default function CvPage() {
  return (
    <FadeInSection>
      <section className="pt-32 pb-20 px-4 sm:px-6 print:pt-8 print:pb-8 print:bg-white">
        <div className="max-w-5xl mx-auto space-y-6 print:max-w-none">
          <div className="flex items-center justify-between gap-4 print:hidden">
            <Link href="/" className="text-sm text-gray-400 hover:text-white transition">
              ← Kembali ke Beranda
            </Link>
            <span className="rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-primary-light">
              Personal CV
            </span>
          </div>

          <article className="glass-premium rounded-[2rem] border border-white/10 p-6 sm:p-8 lg:p-10 print:rounded-none print:border-0 print:bg-white print:text-gray-900 print:shadow-none">
            <header className="grid lg:grid-cols-[1fr_auto] gap-6 lg:gap-10 border-b border-white/10 pb-8 print:border-gray-200">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-primary-light print:text-gray-500">Curriculum Vitae</p>
                <h1 className="mt-3 text-4xl sm:text-5xl font-black text-white print:text-gray-950">Rifki Hermawan</h1>
                <p className="mt-4 text-xl text-gray-300 print:text-gray-700">
                  Full Stack Developer, UI/UX Enthusiast, dan Automation Specialist.
                </p>
                <p className="mt-4 text-gray-400 max-w-3xl print:text-gray-600">
                  Developer yang fokus membuat solusi digital modern, cepat, responsif, dan mudah digunakan. Berpengalaman membangun platform e-commerce,
                  bot WhatsApp, aplikasi absensi, dashboard admin, serta workflow otomatis untuk kebutuhan bisnis.
                </p>
              </div>
              <CvActions />
            </header>

            <div className="grid lg:grid-cols-[0.9fr_1.35fr] gap-8 pt-8">
              <aside className="space-y-6">
                <section>
                  <h2 className="text-xl font-bold text-white print:text-gray-950">Profil Singkat</h2>
                  <div className="mt-4 grid gap-3">
                    {profile.map(([label, value]) => (
                      <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4 print:border-gray-200 print:bg-white">
                        <p className="text-xs uppercase tracking-wide text-gray-500">{label}</p>
                        <p className="mt-1 text-sm font-semibold text-white print:text-gray-900">{value}</p>
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-white print:text-gray-950">Keahlian</h2>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <span key={skill} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-gray-200 print:border-gray-300 print:text-gray-800">
                        {skill}
                      </span>
                    ))}
                  </div>
                </section>
              </aside>

              <main className="space-y-8">
                <section>
                  <h2 className="text-2xl font-bold text-white print:text-gray-950">Pengalaman</h2>
                  <div className="mt-4 space-y-4">
                    {experiences.map((experience) => (
                      <article key={experience.role} className="rounded-3xl border border-white/10 bg-white/5 p-5 print:border-gray-200 print:bg-white">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                          <h3 className="text-lg font-bold text-white print:text-gray-950">{experience.role}</h3>
                          <span className="text-sm text-primary-light print:text-gray-600">{experience.period}</span>
                        </div>
                        <ul className="mt-4 space-y-2 text-gray-300 print:text-gray-700">
                          {experience.details.map((detail) => (
                            <li key={detail} className="flex gap-3">
                              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </article>
                    ))}
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-white print:text-gray-950">Project Relevan</h2>
                  <ul className="mt-4 grid gap-3">
                    {projects.map((project) => (
                      <li key={project} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-gray-300 print:border-gray-200 print:bg-white print:text-gray-700">
                        {project}
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="rounded-3xl border border-primary/20 bg-primary/10 p-5 print:border-gray-200 print:bg-gray-50">
                  <h2 className="text-xl font-bold text-white print:text-gray-950">Objective</h2>
                  <p className="mt-2 text-gray-300 print:text-gray-700">
                    Berkolaborasi dalam pengembangan produk digital yang memiliki tampilan profesional, performa optimal, dan workflow yang efisien untuk pengguna akhir maupun operasional bisnis.
                  </p>
                </section>
              </main>
            </div>
          </article>
        </div>
      </section>
    </FadeInSection>
  );
}
