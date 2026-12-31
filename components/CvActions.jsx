"use client";
import Link from "next/link";
export default function CvActions() {
  return (
    <div className="actions print:hidden">
      <button className="btn" onClick={() => window.print()}>
        Cetak / simpan PDF
      </button>
      <Link className="textLink" href="/contact">
        Hubungi saya ↗︎
      </Link>
    </div>
  );
}
