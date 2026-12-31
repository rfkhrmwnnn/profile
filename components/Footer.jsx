import Link from "next/link";
import { github } from "../lib/portfolio";
export default function Footer() {
  return (
    <footer>
      <div className="wrap row">
        <span>© {new Date().getFullYear()} Rifki Hermawan</span>
        <a href={github}>GitHub ↗︎</a>
        <Link href="/contact">Hubungi saya ↗︎</Link>
      </div>
    </footer>
  );
}
