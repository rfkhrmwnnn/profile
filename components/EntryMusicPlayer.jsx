"use client";

import { useEffect, useMemo, useState } from "react";
import { MusicalNoteIcon, XMarkIcon } from "@heroicons/react/24/outline";

const spotifyOptions = [
  {
    id: "pop",
    label: "Pop",
    description: "Pop Hits Indonesia",
    embedPath: "playlist/37i9dQZF1DX4o1oenSJRJd",
  },
  {
    id: "dangdut",
    label: "Dangdut",
    description: "Dangdut Mania",
    embedPath: "playlist/37i9dQZF1DX8Rwf1sQfVQz",
  },
  {
    id: "barat",
    label: "Barat",
    description: "Top 50 Global",
    embedPath: "playlist/37i9dQZEVXbMDoHDwVN2tF",
  },
];

const STORAGE_KEY = "rifki-music-player-closed";

export default function EntryMusicPlayer() {
  const [isOpen, setIsOpen] = useState(false);
  const [genre, setGenre] = useState("pop");
  const [autoplayEnabled, setAutoplayEnabled] = useState(false);

  useEffect(() => {
    const isClosedBefore = window.localStorage.getItem(STORAGE_KEY) === "1";
    if (!isClosedBefore) {
      setIsOpen(true);
      setAutoplayEnabled(true);
    }
  }, []);

  const activeOption = useMemo(
    () => spotifyOptions.find((item) => item.id === genre) ?? spotifyOptions[0],
    [genre]
  );

  const iframeSrc = `https://open.spotify.com/embed/${activeOption.embedPath}?utm_source=generator&theme=0${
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
    <aside className="fixed bottom-4 right-4 sm:right-6 z-[70] w-[calc(100%-2rem)] sm:w-[390px] glass-premium rounded-2xl border border-white/15 shadow-2xl">
      <header className="flex items-start justify-between gap-3 p-4 pb-3 border-b border-white/10">
        <div>
          <h3 className="text-sm sm:text-base text-white font-semibold">Now Playing • Spotify</h3>
          <p className="text-xs text-gray-400 mt-1">Playlist populer: Pop, Dangdut, dan Barat.</p>
        </div>
        <button
          onClick={closePlayer}
          className="rounded-full p-1.5 text-gray-400 hover:text-white hover:bg-white/10 transition"
          aria-label="Tutup pemutar"
        >
          <XMarkIcon className="w-5 h-5" />
        </button>
      </header>

      <div className="px-4 pt-3 flex flex-wrap gap-2">
        {spotifyOptions.map((option) => {
          const isActive = option.id === genre;
          return (
            <button
              key={option.id}
              onClick={() => {
                setGenre(option.id);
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
        <p className="text-xs text-gray-400 mb-2">{activeOption.description}</p>
        <iframe
          title={`Spotify ${activeOption.label}`}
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
    </aside>
  );
}
