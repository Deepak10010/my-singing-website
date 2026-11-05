import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getAbout, getFilmography, getTracks } from "@/lib/data";
import { formatDuration } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Music",
  description:
    "Listen to Deepak Doddera's film songs from Kannada, Tamil and Telugu cinema on Spotify, JioSaavn and Apple Music.",
};

const SPOTIFY_ARTIST_ID = "0SGmikcgmj4djshtt85Nh0";
const STREAMING = ["Spotify", "JioSaavn", "Apple Music", "YouTube", "SoundCloud"];

export default function MusicPage() {
  const tracks = getTracks();
  const { films } = getFilmography();
  const platforms = getAbout().listen.filter((l) => STREAMING.includes(l.label));

  return (
    <section className="py-24">
      <Container className="max-w-4xl">
        <SectionHeading
          title="Music"
          subtitle="Popular songs from Kannada, Tamil and Telugu films"
        />

        {/* Spotify player */}
        <div className="overflow-hidden rounded-2xl bg-surface-800">
          <iframe
            title="Deepak Doddera on Spotify"
            src={`https://open.spotify.com/embed/artist/${SPOTIFY_ARTIST_ID}?utm_source=generator&theme=0`}
            className="block h-[352px] w-full"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
        </div>

        <ul className="mt-6 flex flex-wrap justify-center gap-3">
          {platforms.map((p) => (
            <li key={p.label}>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-full border border-gold-500/50 px-4 py-1.5 text-sm text-gold-300 transition-colors hover:bg-gold-500 hover:text-surface-950"
              >
                {p.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Most-played songs */}
        <div className="mt-16">
          <h3 className="mb-4 font-display text-xl font-semibold text-cream-50">
            Most-played songs
          </h3>
          <ol className="divide-y divide-surface-700/60">
            {tracks.map((track, i) => (
              <li key={track.id}>
                <a
                  href={track.listenUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-lg px-3 py-3 transition-colors hover:bg-surface-800"
                >
                  <span className="w-6 text-center text-sm tabular-nums text-cream-200/60 group-hover:hidden">
                    {i + 1}
                  </span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="hidden h-5 w-6 text-gold-400 group-hover:block"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-cream-50 group-hover:text-gold-300">
                      {track.title}
                    </p>
                    <p className="truncate text-xs text-cream-200/60">
                      {track.album} · {track.year} · {track.language}
                      {track.with.length > 0 && <> · with {track.with.join(", ")}</>}
                    </p>
                  </div>
                  <span className="text-xs tabular-nums text-cream-200/60">
                    {formatDuration(track.duration)}
                  </span>
                </a>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-xs text-cream-200/50">
            Songs open on JioSaavn. Order follows JioSaavn&apos;s most-played list.
          </p>
        </div>

        <div className="mt-12 rounded-xl border border-gold-700/40 bg-surface-900 p-6 text-center">
          <p className="text-cream-200">
            These are the highlights. Deepak has {films.length} film credits in four languages.
          </p>
          <Link
            href="/about#filmography"
            className="mt-3 inline-block font-medium text-gold-400 underline-offset-4 hover:text-gold-300 hover:underline"
          >
            See the full filmography →
          </Link>
        </div>
      </Container>
    </section>
  );
}
