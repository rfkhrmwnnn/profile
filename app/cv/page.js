import Experience from "../../components/Experience";
import CvActions from "../../components/CvActions";
import { github, projects } from "../../lib/portfolio";
export const metadata = { title: "CV" };

export default function CV() {
  return (
    <main className="wrap page resume">
      <h1>
        Rifki Hermawan<span>.</span>
      </h1>
      <h3>Full-stack Developer · Cirebon, Indonesia</h3>
      <p>
        Sistem Informasi, STMIK IKMI Cirebon ·{" "}
        <a className="textLink" href={github}>
          github.com/rfkhrmwnnn
        </a>
      </p>
      <CvActions />
      <Experience />
      <h2>Proyek & teknologi</h2>
      {projects.map((p) => (
        <p key={p.slug}>
          <strong>{p.name}</strong> · {p.tech.join(", ")}
        </p>
      ))}
    </main>
  );
}
