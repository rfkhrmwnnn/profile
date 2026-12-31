import GitHubInfo from "../../../components/GitHubInfo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { github, projects } from "../../../lib/portfolio";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }) {
  const project = projects.find((p) => p.slug === params.slug);
  return project ? { title: project.name, description: project.text } : {};
}

export default function Detail({ params }) {
  const p = projects.find((item) => item.slug === params.slug);
  if (!p) notFound();
  return (
    <main className="wrap page narrow">
      <Link className="textLink" href="/projects">
        ← Semua proyek
      </Link>
      <h1>
        {p.name}
        <span>.</span>
      </h1>
      <div className="tags">
        {p.tech.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
      <p>{p.text}</p>
      <p>{p.detail}</p>
      {p.repo ? (
        <a className="btn" href={github + "/" + p.repo}>
          Kode di GitHub ↗︎
        </a>
      ) : (
        <p>Repositori privat</p>
      )}
      {p.repo && <GitHubInfo key={p.repo} repo={p.repo} />}
    </main>
  );
}
