"use client";
import { useEffect, useState } from "react";

export default function GitHubInfo({ repo }) {
  const [info, setInfo] = useState(null);
  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const endpoint = repo ? "repos/rfkhrmwnnn/" + repo : "users/rfkhrmwnnn";
    fetch("https://api.github.com/" + endpoint, {
      signal: controller.signal,
      referrerPolicy: "no-referrer",
    })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (controller.signal.aborted || !data) return;
        if (!repo && Number.isInteger(data.public_repos))
          setInfo(data.public_repos + " repositori publik");
        if (repo && data.pushed_at)
          setInfo(
            "Pembaruan kode terakhir · " +
              new Date(data.pushed_at).toLocaleDateString("id-ID", {
                dateStyle: "long",
              }),
          );
      })
      .catch(() => {}) // Keep the permanent GitHub link when offline or rate limited.
      .finally(() => clearTimeout(timer));
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [repo]);
  return info ? <small className="ghInfo">{info}</small> : null;
}
