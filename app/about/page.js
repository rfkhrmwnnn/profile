import Link from "next/link";
import Experience from "../../components/Experience";
import GitHubInfo from "../../components/GitHubInfo";
import { github } from "../../lib/portfolio";
export const metadata = { title: "Tentang" };

export default function About() {
  return (
    <main className="wrap page">
      <h1>
        Tentang saya<span>.</span>
      </h1>
      <p>
        Saya Rifki Hermawan, mahasiswa Sistem Informasi di STMIK IKMI Cirebon.
        Saya mengembangkan aplikasi web dengan React, Next.js, dan Vue, serta
        membangun bot dengan Node.js.
      </p>
      <div className="actions">
        <Link className="btn" href="/cv">
          Lihat CV →
        </Link>
        <a className="textLink" href={github}>
          GitHub ↗︎
        </a>
        <GitHubInfo />
      </div>
      <Experience />
    </main>
  );
}
