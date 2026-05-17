import Link from "next/link";

const cards = [
  { title: "POS", href: "/pos", desc: "Checkout cepat + shortcut keyboard" },
  { title: "Inventory", href: "/inventory", desc: "Stok real-time + konversi unit" },
  { title: "AI Center", href: "/ai", desc: "Forecast stok & rekomendasi reorder" },
  { title: "Reports", href: "/reports", desc: "Laba rugi, cashflow, export" },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white">
      <h1 className="text-2xl font-bold">POS SaaS Dashboard</h1>
      <p className="mt-2 text-slate-300">Modern multi-tenant, real-time, dan AI-powered.</p>
      <section className="mt-6 grid gap-4 md:grid-cols-2">
        {cards.map((card) => (
          <Link key={card.href} href={card.href} className="rounded-xl border border-slate-800 p-5 hover:bg-slate-900">
            <h2 className="text-xl font-semibold">{card.title}</h2>
            <p className="text-slate-400">{card.desc}</p>
          </Link>
        ))}
      </section>
    </main>
  );
}
