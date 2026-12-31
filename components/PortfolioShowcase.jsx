"use client";
import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRightIcon,
  QrCodeIcon,
  ChatBubbleLeftRightIcon,
  ChartBarIcon,
  ShoppingBagIcon,
  CheckBadgeIcon,
  AcademicCapIcon,
} from "@heroicons/react/24/outline";
import { projects } from "../lib/portfolio";

const icons = {
  absensi: QrCodeIcon,
  "bot-wa": ChatBubbleLeftRightIcon,
  "spk-pkh": ChartBarIcon,
  ecommerce: ShoppingBagIcon,
  pemira: CheckBadgeIcon,
  bem: AcademicCapIcon,
};

export default function PortfolioShowcase({ featured = false }) {
  const [filter, setFilter] = useState("Semua");
  const items = featured
    ? projects.slice(0, 3)
    : projects.filter((p) => filter === "Semua" || p.group === filter);
  return (
    <>
      {!featured && (
        <div className="filters" role="group" aria-label="Kategori proyek">
          {["Semua", "Web", "Otomasi", "Data"].map((label) => (
            <button
              key={label}
              aria-pressed={label === filter}
              onClick={() => setFilter(label)}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <div className="cards" aria-live="polite">
        {items.map((p) => {
          const Icon = icons[p.slug];
          return (
            <Link key={p.slug} className="project" href={"/projects/" + p.slug}>
              <div className="cover" data-group={p.group}>
                <span>{p.group}</span>
                <Icon />
                <ArrowUpRightIcon />
              </div>
              <div className="copy">
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <div className="tags">
                  {p.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}
