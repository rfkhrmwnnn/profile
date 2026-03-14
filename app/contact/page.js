"use client";

import { useState } from "react";
import FadeInSection from "../../components/FadeInSection";

const channels = [
  { label: "Email", value: "owner@rfkhrmwn.com" },
  { label: "WhatsApp", value: "+62 838 6978 5398" },
  { label: "Domisili", value: "Jawa Barat, Indonesia" },
];

export default function Contact() {
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    const formData = new FormData(e.target);
    const response = await fetch("https://formspree.io/2915012873463791529", {
      method: "POST",
      body: formData,
      headers: { Accept: "application/json" },
    });

    if (response.ok) {
      setStatus("success");
      e.target.reset();
    } else {
      setStatus("error");
    }
  };

  return (
    <FadeInSection>
      <section className="pt-32 pb-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[0.9fr_1.1fr] gap-6 lg:gap-8">
          <div className="glass-premium rounded-3xl p-6 sm:p-8 border border-white/10">
            <span className="inline-flex rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs sm:text-sm uppercase tracking-wider text-primary-light">
              Contact
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-white mt-4">Mari bangun produk digital yang modern dan impactful.</h1>
            <p className="text-gray-300 mt-4">
              Punya project, redesign aplikasi, atau butuh partner pengembangan? Isi form di samping, saya akan balas secepatnya.
            </p>

            <div className="mt-8 space-y-3">
              {channels.map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <p className="text-xs uppercase tracking-wide text-gray-500">{item.label}</p>
                  <p className="text-white text-sm sm:text-base">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="glass-premium rounded-3xl p-6 sm:p-8 border border-white/10 space-y-5">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-200">Nama Lengkap</label>
              <input
                type="text"
                name="name"
                required
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="Contoh: Rifki Hermawan"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-gray-200">Email</label>
              <input
                type="email"
                name="email"
                required
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="nama@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-gray-200">Pesan</label>
              <textarea
                name="message"
                rows="6"
                required
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="Ceritakan kebutuhan project Anda..."
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full sm:w-auto px-7 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold shadow-lg shadow-primary/20 hover:brightness-110 transition disabled:opacity-70"
            >
              {status === "loading" ? "Mengirim..." : "Kirim Pesan"}
            </button>

            {status === "success" && <p className="text-green-400 mt-2">✅ Pesan berhasil dikirim.</p>}
            {status === "error" && <p className="text-red-400 mt-2">❌ Gagal mengirim pesan, silakan coba lagi.</p>}
          </form>
        </div>
      </section>
    </FadeInSection>
  );
}
