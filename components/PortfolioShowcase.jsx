import Link from "next/link";

const services = [
  {
    title: "Web App Development",
    desc: "Membangun aplikasi web cepat, aman, dan scalable dengan Next.js, React, dan API modern.",
    metric: "Next.js • React • API",
  },
  {
    title: "Automation & Bot",
    desc: "Menyederhanakan proses bisnis lewat bot WhatsApp, dashboard monitoring, dan workflow otomatis.",
    metric: "WA Bot • CRM • Report",
  },
  {
    title: "Premium UI/UX",
    desc: "Mendesain interface responsif yang rapi, mudah digunakan, dan siap meningkatkan kredibilitas brand.",
    metric: "Design System • Responsive",
  },
];

const process = ["Discovery", "Design", "Build", "Launch"];

export default function PortfolioShowcase() {
  return (
    <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
      <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-6 lg:gap-8 items-stretch">
        <div className="glass-premium rounded-[2rem] border border-white/10 p-6 sm:p-8 lg:p-10 overflow-hidden relative">
          <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
          <span className="inline-flex rounded-full border border-secondary/30 bg-secondary/10 px-4 py-1.5 text-xs sm:text-sm uppercase tracking-[0.25em] text-secondary-light">
            What I Do
          </span>
          <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Portfolio yang bukan cuma indah, tapi juga siap dipakai bisnis.
          </h2>
          <p className="mt-5 text-gray-300 max-w-xl">
            Saya menggabungkan engineering, visual design, dan automation agar website terasa premium sekaligus memberi dampak nyata untuk operasional.
          </p>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {process.map((step, index) => (
              <div key={step} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs text-gray-500">0{index + 1}</p>
                <p className="text-sm font-semibold text-white mt-1">{step}</p>
              </div>
            ))}
          </div>

          <Link
            href="/cv"
            className="mt-8 inline-flex w-full sm:w-auto items-center justify-center rounded-xl bg-white text-background px-6 py-3 font-semibold hover:bg-primary-light hover:text-white transition"
          >
            Lihat CV Pribadi
          </Link>
        </div>

        <div className="grid gap-4 sm:gap-5">
          {services.map((service) => (
            <article key={service.title} className="glass-card rounded-3xl p-5 sm:p-6 border border-white/10">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div>
                  <h3 className="text-xl font-bold text-white">{service.title}</h3>
                  <p className="mt-2 text-sm sm:text-base text-gray-300">{service.desc}</p>
                </div>
                <span className="shrink-0 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs text-primary-light">
                  {service.metric}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
