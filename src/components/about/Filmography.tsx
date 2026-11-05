"use client";

import { useMemo, useState } from "react";
import type { Credit } from "@/types/profile";

function SongList({ credit }: { credit: Credit }) {
  if (credit.songs.length === 0) {
    return (
      <p className="text-sm italic text-cream-200/50">
        Playback credit, song title not listed publicly
      </p>
    );
  }
  return (
    <ul className="space-y-2">
      {credit.songs.map((song) => (
        <li key={song.title} className="text-sm leading-snug">
          {song.url ? (
            <a
              href={song.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-cream-50 underline decoration-gold-500/40 underline-offset-4 transition-colors hover:text-gold-300 hover:decoration-gold-300"
            >
              {song.title}
            </a>
          ) : (
            <span className="font-medium text-cream-50">{song.title}</span>
          )}
          {song.with.length > 0 && (
            <span className="block text-xs text-cream-200/60">
              with {song.with.join(", ")}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

function CreditCard({ credit }: { credit: Credit }) {
  return (
    <article className="flex flex-col gap-4 rounded-xl border border-surface-700 bg-surface-900 p-5 transition-colors hover:border-gold-700/60">
      <header className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h4 className="font-display text-lg font-bold text-cream-50 break-words">
            {credit.title}
          </h4>
          <p className="text-xs uppercase tracking-wider text-gold-400">
            {credit.language}
          </p>
        </div>
        <span className="shrink-0 rounded-full bg-surface-800 px-3 py-1 text-xs font-medium tabular-nums text-cream-200">
          {credit.year}
        </span>
      </header>
      <SongList credit={credit} />
    </article>
  );
}

export function Filmography({
  films,
  releases,
}: {
  films: Credit[];
  releases: Credit[];
}) {
  const languages = useMemo(() => {
    const counts = new Map<string, number>();
    films.forEach((f) => counts.set(f.language, (counts.get(f.language) ?? 0) + 1));
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }, [films]);

  const [active, setActive] = useState<string>("All");
  const visible = active === "All" ? films : films.filter((f) => f.language === active);
  const songCount = films.reduce((n, f) => n + f.songs.length, 0);

  const tabs: [string, number][] = [["All", films.length], ...languages];

  return (
    <div>
      <div className="mb-8 flex flex-col items-center gap-4">
        <p className="text-center text-sm text-cream-200">
          {films.length} film credits · {songCount} songs with known titles
        </p>
        <div
          role="tablist"
          aria-label="Filter films by language"
          className="flex flex-wrap justify-center gap-2"
        >
          {tabs.map(([lang, count]) => {
            const selected = active === lang;
            return (
              <button
                key={lang}
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(lang)}
                className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                  selected
                    ? "border-gold-500 bg-gold-500/20 text-gold-300"
                    : "border-surface-600 text-cream-200 hover:border-gold-700 hover:text-cream-50"
                }`}
              >
                {lang} <span className="tabular-nums opacity-60">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((credit) => (
          <CreditCard key={`${credit.title}-${credit.language}`} credit={credit} />
        ))}
      </div>

      <h3 className="mb-6 mt-16 text-center font-display text-2xl font-bold text-cream-50">
        Singles, Albums &amp; Devotional
      </h3>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {releases.map((credit) => (
          <CreditCard key={credit.title} credit={credit} />
        ))}
      </div>
    </div>
  );
}
