import Image from "next/image";
import Link from "next/link";
import FadeInSection from "../../components/FadeInSection";

export const metadata = {
  title: "Tentang Saya | Rifki Hermawan",
  description:
    "Profil lengkap Rifki Hermawan — Full Stack Developer, Automation Expert, dan UI/UX Enthusiast.",
};

const highlights = [
  { label: "Tahun Pengalaman", value: "4+" },
  { label: "Project Selesai", value: "35+" },
  { label: "Client Puas", value: "25+" },
];

const principles = [
  "UI yang clean, cepat, dan fokus pada konversi.",
  "Arsitektur scalable untuk produk jangka panjang.",
  "Kolaborasi transparan dengan komunikasi yang jelas.",
];

export default function About() {
  return (
    <FadeInSection>
      <section className="pt-32 pb-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="glass-premium rounded-3xl border border-white/10 p-6 sm:p-8 lg:p-10">
            <div className="grid lg:grid-cols-[320px_1fr] gap-8 lg:gap-12 items-center">
              <div className="relative mx-auto lg:mx-0 w-52 h-52 sm:w-64 sm:h-64">
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/40 to-secondary/30 blur-3xl" />
                <Image
                  src="https://cdn.crypty.workers.dev/file/BQACAgUAAxkDAAIMJmmoy3kmtRrWhp5T17oSeK5oBMLFAAJvFwACVM9IVQuLXOOKpbUYOgQ"
                  alt="Foto Profil Rifki Hermawan"
                  fill
                  sizes="(max-width: 640px) 208px, 256px"
                  className="relative rounded-3xl object-cover border border-white/20 shadow-2xl"
                  priority
                />
              </div>

              <div className="space-y-6 text-center lg:text-left">
                <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs sm:text-sm tracking-wider uppercase text-primary-light">
                  Tentang Saya
                </span>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                  Full Stack Developer yang fokus pada
                  <span className="text-gradient-premium"> pengalaman digital premium</span>
                </h1>
                <p className="text-gray-300 leading-relaxed max-w-3xl">
                  Halo, saya <span className="font-semibold text-white">Rifki Hermawan</span>. Saya membantu bisnis membangun aplikasi web modern,
                  automation workflow, dan antarmuka yang konsisten di semua perangkat. Setiap produk yang saya kerjakan berfokus pada performa,
                  kemudahan penggunaan, dan visual profesional.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                  {highlights.map((item) => (
                    <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
                      <p className="text-2xl font-bold text-white">{item.value}</p>
                      <p className="text-xs sm:text-sm text-gray-400 mt-1">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
            <article className="glass-card rounded-3xl p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-white mb-4">Pendekatan Kerja</h2>
              <ul className="space-y-4">
                {principles.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-gray-300">
                    <span className="mt-2 h-2 w-2 rounded-full bg-primary" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="glass-card rounded-3xl p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-white mb-4">Stack yang sering digunakan</h2>
              <div className="flex flex-wrap gap-2">
                {["Next.js", "React", "Tailwind CSS", "Node.js", "Firebase", "Automation Bot", "UX Research"].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8">
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    href="/cv"
                    className="inline-flex items-center justify-center w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold shadow-lg shadow-primary/20 hover:brightness-110 transition"
                  >
                    Lihat CV Pribadi
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center w-full sm:w-auto px-6 py-3 rounded-xl border border-white/10 bg-white/5 text-white font-semibold hover:bg-white/10 transition"
                  >
                    Diskusikan Proyek
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </FadeInSection>
  );
}
