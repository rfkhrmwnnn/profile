import Image from "next/image";
export default function Testimonials() {
  const testimonials = [
    {
      name: "Andi Setiawan",
      role: "CEO PT Digital Nusantara",
      quote:
        "Rifki membangun sistem e-commerce kami dengan cepat dan hasilnya luar biasa!",
      avatar: "https://i.pravatar.cc/100?img=11",
    },
    {
      name: "Sinta Dewi",
      role: "HR Manager",
      quote:
        "Aplikasi absensi buatan Rifki sangat mempermudah manajemen kehadiran tim kami.",
      avatar: "https://i.pravatar.cc/100?img=32",
    },
    {
      name: "Rama Aditya",
      role: "Founder Chatify",
      quote: "Bot WhatsApp-nya keren! Integrasi otomatis dan stabil.",
      avatar: "https://i.pravatar.cc/100?img=22",
    },
  ];

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto relative z-10">
      <div className="text-center mb-10 sm:mb-14">
        <h2 className="text-3xl md:text-5xl font-bold text-white">
          Kepercayaan dari Klien
        </h2>
        <p className="text-gray-400 mt-3 max-w-2xl mx-auto">
          Hasil kerja yang fokus pada kualitas teknis, desain profesional, dan
          pengalaman pengguna yang nyaman di semua device.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
        {testimonials.map((t) => (
          <div
            key={t.name}
            className="glass-premium p-6 rounded-3xl flex flex-col group hover:-translate-y-1.5 transition-transform duration-500 border border-white/10"
          >
            <div className="flex items-center gap-4 mb-4">
              <Image
                width={56}
                height={56}
                src={t.avatar}
                alt={t.name}
                className="w-14 h-14 rounded-2xl border border-white/20 object-cover"
              />
              <div>
                <h4 className="font-bold text-white group-hover:text-primary-light transition-colors">
                  {t.name}
                </h4>
                <p className="text-xs sm:text-sm text-gray-500">{t.role}</p>
              </div>
            </div>

            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
              “{t.quote}”
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
