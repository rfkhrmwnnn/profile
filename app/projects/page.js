import PortfolioShowcase from "../../components/PortfolioShowcase";
export const metadata = { title: "Proyek" };

export default function Projects() {
  return (
    <main className="wrap page">
      <h1>
        Proyek<span>.</span>
      </h1>
      <PortfolioShowcase />
    </main>
  );
}
