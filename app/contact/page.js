"use client";
import { useState } from "react";
import { github } from "../../lib/portfolio";

export default function Contact() {
  const [status, setStatus] = useState("");
  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("loading");
    try {
      const response = await fetch("https://formspree.io/2915012873463791529", {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error();
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }
  return (
    <main className="wrap page narrow">
      <h1>
        Hubungi saya<span>.</span>
      </h1>
      <p>
        Ceritakan proyek yang ingin kamu bangun atau lihat pekerjaan saya di{" "}
        <a className="textLink" href={github}>
          GitHub ↗︎
        </a>
      </p>
      <form onSubmit={submit}>
        <label>
          Nama
          <input required autoComplete="name" name="name" />
        </label>
        <label>
          Email
          <input required autoComplete="email" name="email" type="email" />
        </label>
        <label>
          Pesan
          <textarea required name="message" rows={5} />
        </label>
        <button className="btn" disabled={status === "loading"}>
          {status === "loading" ? "Mengirim…" : "Kirim pesan ↗︎"}
        </button>
        <p role="status">
          {status === "success"
            ? "Pesan terkirim. Terima kasih!"
            : status === "error"
              ? "Pesan belum terkirim. Silakan coba lagi."
              : ""}
        </p>
      </form>
    </main>
  );
}
