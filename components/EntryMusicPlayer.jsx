"use client";

import { useEffect, useMemo, useState } from "react";
import { MusicalNoteIcon, XMarkIcon, ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/24/outline";

const viralPlaylists = [
  {
    id: "viral-global",
    label: "Viral Global",
    description: "Lagu global paling ramai diputar (update berkala 2025/2026)",
    embedPath: "playlist/37i9dQZEVXbMDoHDwVN2tF",
  },
  {
    id: "viral-id",
    label: "Viral Indonesia",
    description: "Lagu yang sedang trending di Indonesia",
    embedPath: "playlist/37i9dQZEVXbObFQZ3JLcXt",
  },
  {
    id: "today-hits",
    label: "Today Hits",
    description: "Kumpulan hits populer terbaru lintas genre",
    embedPath: "playlist/37i9dQZF1DXcBWIGoYBM5M",
  },
];

const STORAGE_KEY = "rifki-music-player-closed";
const STORAGE_MINIMIZED_KEY = "rifki-music-player-minimized";

export default function EntryMusicPlayer() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [playlist, setPlaylist] = useState("viral-global");
  const [autoplayEnabled, setAutoplayEnabled] = useState(false);

  useEffect(() => {
    const isClosedBefore = window.localStorage.getItem(STORAGE_KEY) === "1";
    const wasMinimized = window.localStorage.getItem(STORAGE_MINIMIZED_KEY) === "1";

    if (!isClosedBefore) {
      setIsOpen(true);
      setIsMinimized(wasMinimized);
      setAutoplayEnabled(true);
    }
  }, []);

  const activePlaylist = useMemo(
    () => viralPlaylists.find((item) => item.id === playlist) ?? viralPlaylists[0],
    [playlist]
  );

  const iframeSrc = `https://open.spotify.com/embed/${activePlaylist.embedPath}?utm_source=generator&theme=0${
    autoplayEnabled ? "&autoplay=1" : ""
  }`;

  const closePlayer = () => {
    setIsOpen(false);
    window.localStorage.setItem(STORAGE_KEY, "1");
  };

  const reopenPlayer = () => {
    setIsOpen(true);
    setAutoplayEnabled(false);
    window.localStorage.removeItem(STORAGE_KEY);
  };

  const toggleMinimize = () => {
    setIsMinimized((prev) => {
      const next = !prev;
      window.localStorage.setItem(STORAGE_MINIMIZED_KEY, next ? "1" : "0");
      return next;
    });
  };

  if (!isOpen) {
    return (
      <button
        onClick={reopenPlayer}
        className="fixed bottom-5 right-4 sm:right-6 z-[70] rounded-full border border-white/15 bg-surface/90 backdrop-blur-xl p-3 text-white shadow-2xl hover:bg-surface-light transition"
        aria-label="Buka pemutar lagu"
      >
        <MusicalNoteIcon className="w-6 h-6" />
      </button>
    );
  }

  return (
    <aside className="fixed bottom-4 right-4 sm:right-6 z-[70] w-[calc(100%-2rem)] sm:w-[390px] glass-premium rounded-2xl border border-white/15 shadow-2xl overflow-hidden">
      <header className="flex items-start justify-between gap-3 p-4 border-b border-white/10">
        <div>
          <h3 className="text-sm sm:text-base text-white font-semibold">Spotify Viral Player 2025/2026</h3>
          <p className="text-xs text-gray-400 mt-1">
            Player bisa di-minimize, lagu akan lanjut sampai habis lalu lanjut lagu berikutnya otomatis.
          </p>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={toggleMinimize}
            className="rounded-full p-1.5 text-gray-400 hover:text-white hover:bg-white/10 transition"
            aria-label={isMinimized ? "Perbesar pemutar" : "Minimize pemutar"}
          >
            {isMinimized ? <ChevronUpIcon className="w-5 h-5" /> : <ChevronDownIcon className="w-5 h-5" />}
          </button>
          <button
            onClick={closePlayer}
            className="rounded-full p-1.5 text-gray-400 hover:text-white hover:bg-white/10 transition"
            aria-label="Tutup pemutar"
          >
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>
      </header>

      <div className={`${isMinimized ? "max-h-0 opacity-0 pointer-events-none" : "max-h-[320px] opacity-100"} overflow-hidden transition-all duration-500`}>
        <div className="px-4 pt-3 flex flex-wrap gap-2">
          {viralPlaylists.map((option) => {
            const isActive = option.id === playlist;
            return (
              <button
                key={option.id}
                onClick={() => {
                  setPlaylist(option.id);
                  setAutoplayEnabled(false);
                }}
                className={`px-3 py-1.5 rounded-full text-xs border transition ${
                  isActive
                    ? "bg-primary/20 border-primary/40 text-primary-light"
                    : "bg-white/5 border-white/10 text-gray-300 hover:text-white"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <div className="p-4 pt-3">
          <p className="text-xs text-gray-400 mb-2">{activePlaylist.description}</p>
          <iframe
            title={`Spotify ${activePlaylist.label}`}
            src={iframeSrc}
            width="100%"
            height="152"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="rounded-xl border border-white/10"
          />
          <p className="text-[11px] text-gray-500 mt-2">
            Jika autoplay diblokir browser, klik tombol Play pada player Spotify.
          </p>
        </div>
      </div>

      {isMinimized && (
        <button
          onClick={toggleMinimize}
          className="w-full flex items-center justify-between px-4 py-3 text-left text-gray-200 hover:bg-white/5 transition"
        >
          <span className="text-sm">{activePlaylist.label} • Sedang diputar</span>
          <ChevronUpIcon className="w-4 h-4 text-gray-400" />
        </button>
      )}
    </aside>
  );
}
