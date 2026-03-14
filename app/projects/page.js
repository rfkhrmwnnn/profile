import ProjectCard from "../../components/ProjectCard";
import FadeInSection from "../../components/FadeInSection";

const projects = [
  {
    title: "E-Commerce Modern",
    desc: "Platform e-commerce dengan payment gateway, dashboard analytics, dan checkout flow yang dioptimasi untuk conversion.",
    slug: "ecommerce",
  },
  {
    title: "Bot WhatsApp",
    desc: "Otomatisasi layanan pelanggan dengan alur chatbot, autoresponder, dan integrasi CRM yang stabil 24/7.",
    slug: "bot-wa",
  },
  {
    title: "Aplikasi Absensi",
    desc: "Sistem absensi web berbasis QR dan monitoring real-time dengan role access untuk HR dan manajemen.",
    slug: "absensi",
  },
];

export default function Projects() {
  return (
    <FadeInSection>
      <section className="pt-32 pb-20 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-14 max-w-3xl mx-auto">
          <span className="inline-flex rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs sm:text-sm uppercase tracking-wider text-primary-light">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 text-white leading-tight">
            Project pilihan dengan standar <span className="text-gradient-premium">desain & performa modern</span>
          </h2>
          <p className="text-gray-300 mt-4">
            Setiap project dirancang responsif, cepat, dan mudah dipelihara agar bisa tumbuh bersama kebutuhan bisnis.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 auto-rows-fr">
          {projects.map((p) => (
            <div key={p.slug} className="min-h-[270px] sm:min-h-[300px]">
              <ProjectCard {...p} />
            </div>
          ))}
        </div>
      </section>
    </FadeInSection>
  );
}
