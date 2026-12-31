import Link from "next/link";
import HeroSection from "../components/HeroSection";
import PortfolioShowcase from "../components/PortfolioShowcase";
import Experience from "../components/Experience";

export default function Home() {
  return (
    <main className="wrap">
      <HeroSection />
      <section id="proyek" className="blockSection">
        <div className="row">
          <h2>Proyek pilihan</h2>
          <Link className="textLink" href="/projects">
            Semua proyek ↗︎
          </Link>
        </div>
        <PortfolioShowcase featured />
      </section>
      <Experience />
    </main>
  );
}
