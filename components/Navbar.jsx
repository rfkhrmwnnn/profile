"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Bars3Icon,
  XMarkIcon,
  ArrowUpRightIcon,
} from "@heroicons/react/24/outline";
import ThemeToggle from "./ThemeToggle";

const links = [
  ["/", "Beranda"],
  ["/projects", "Proyek"],
  ["/about", "Tentang"],
  ["/cv", "CV"],
];

export default function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header
      className="mast"
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
    >
      <div className="wrap row">
        <Link
          href="/"
          onClick={close}
          className="brand"
          aria-label="Rifki Hermawan, beranda"
        >
          <span>rh.</span> Rifki Hermawan
        </Link>
        <nav id="links" data-open={open} aria-label="Utama">
          {links.map(([url, name]) => (
            <Link
              href={url}
              key={url}
              onClick={close}
              aria-current={
                path === url || path.startsWith(url + "/") ? "page" : undefined
              }
            >
              {name}
            </Link>
          ))}
        </nav>
        <div className="tools">
          <ThemeToggle />
          <Link href="/contact" className="btn small" onClick={close}>
            Kontak <ArrowUpRightIcon />
          </Link>
          <button
            className="menu icon"
            aria-expanded={open}
            aria-controls="links"
            aria-label="Menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <XMarkIcon /> : <Bars3Icon />}
          </button>
        </div>
      </div>
    </header>
  );
}
