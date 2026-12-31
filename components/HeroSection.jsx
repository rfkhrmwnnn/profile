import Link from "next/link";
import {
  ArrowDownRightIcon,
  ArrowUpRightIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";
import { github } from "../lib/portfolio";

// Isometric planes share a projection so the edges stay aligned during motion.
function Stack() {
  return (
    <svg className="stackArt" viewBox="0 0 540 480" aria-hidden="true">
      <defs>
        <linearGradient id="face" x2=".9" y2="1">
          <stop stopColor="#779cff" />
          <stop offset=".53" stopColor="#345dff" />
          <stop offset="1" stopColor="#2020cc" />
        </linearGradient>
        <linearGradient id="edge">
          <stop stopColor="#2843e4" />
          <stop offset=".49" stopColor="#142482" />
          <stop offset=".52" stopColor="#090e59" />
          <stop offset="1" stopColor="#526aff" />
        </linearGradient>
        <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="6" cy="6" r="1.2" fill="currentColor" />
        </pattern>
        <filter id="blur">
          <feGaussianBlur stdDeviation="15" />
        </filter>
        <path
          id="plate"
          d="M-182 -10 L-18 -101 Q0 -111 18 -101 L182 -10 Q200 0 182 10 L18 101 Q0 111 -18 101 L-182 10 Q-200 0 -182 -10Z"
        />
        <path
          id="rim"
          d="M-191 0V20 Q-191 26 -182 30 L-18 121 Q0 131 18 121 L182 30 Q191 26 191 20V0Z"
        />
      </defs>
      <rect width="100%" height="100%" fill="url(#dots)" opacity=".2" />
      <g fill="none" stroke="currentColor" opacity=".42">
        <path
          d="M20 150L270 12 520 150V333L270 472 20 333Z M20 150L270 289 520 150 M270 289V472"
          strokeDasharray="4 6"
        />
        <path d="M20 333L520 56M20 56L520 333M20 242L410 458M520 242L130 458" />
      </g>
      {[
        [20, 150],
        [520, 150],
        [20, 333],
        [520, 333],
        [270, 12],
        [270, 472],
      ].map(([x, y]) => (
        <path
          key={x + "-" + y}
          transform={`translate(${x} ${y})`}
          d="M-6 0H6 M0 -6V6"
          stroke="currentColor"
          strokeWidth="2"
        />
      ))}
      <use
        href="#plate"
        x="270"
        y="338"
        fill="#2235ca"
        opacity=".42"
        filter="url(#blur)"
      />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(270 ${311 - i * 78})`}>
          <g className={"plane layer" + i}>
            <use href="#rim" fill="url(#edge)" />
            <use
              href="#plate"
              fill={i === 2 ? "url(#face)" : i === 1 ? "#bcd3ff" : "#729aff"}
              stroke="#cadcff"
              strokeWidth="2"
            />
            <g
              transform="matrix(.87 .48 -.87 .48 0 0)"
              fill="none"
              stroke="white"
            >
              <rect
                x="-97"
                y="-97"
                width="194"
                height="194"
                rx="11"
                opacity=".6"
              />
              {i === 2 ? (
                <path
                  d="M-42 -40L-82 0L-42 40 M42 -40L82 0L42 40 M14 -56L-14 56"
                  strokeWidth="15"
                  strokeLinejoin="round"
                />
              ) : (
                [0, 1, 2, 3, 4, 5].map((n) => (
                  <path key={n} d={`M-86 ${n * 32 - 80}H86`} strokeWidth="2" />
                ))
              )}
            </g>
            {[0, 1, 2].map((n) => (
              <circle
                key={n}
                cx={-150 + n * 11}
                cy={39 + n * 6}
                r="3"
                fill={n === 0 ? "#65ffcd" : "#acbaff"}
              />
            ))}
          </g>
        </g>
      ))}
    </svg>
  );
}

export default function HeroSection() {
  return (
    <section className="hero">
      <div>
        <div className="kicker">
          <MapPinIcon /> Cirebon, Indonesia
        </div>
        <h1>
          Rifki
          <br />
          Hermawan<span>.</span>
        </h1>
        <h2>Full-stack Developer</h2>
        <p>
          Saya membangun aplikasi web dan bot untuk kampus dan bisnis, dari
          absensi QR hingga otomasi WhatsApp.
        </p>
        <div className="actions">
          <Link className="btn" href="#proyek">
            Lihat proyek <ArrowDownRightIcon />
          </Link>
          <a className="btn secondaryBtn" href={github}>
            GitHub <ArrowUpRightIcon />
          </a>
        </div>
      </div>
      <Stack />
    </section>
  );
}
