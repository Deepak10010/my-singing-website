import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { getFeaturedTracks } from "@/lib/data";
import { formatDuration } from "@/lib/utils";

export function FeaturedMusic() {
  const tracks = getFeaturedTracks().slice(0, 3);

  return (
    <section className="py-24">
      <Container>
        <SectionHeading
          title="Popular Songs"
          subtitle="Fan favourites from Kannada and Tamil cinema"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tracks.map((track) => (
            <a
              key={track.id}
              href={track.listenUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-xl bg-surface-800 p-4 transition-all duration-300 hover:bg-surface-700"
            >
              <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-lg bg-surface-700 group-hover:bg-gold-500/20">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-6 w-6 text-gold-400"
                >
                  <path
                    fillRule="evenodd"
                    d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-sm font-semibold text-cream-50">
                  {track.title}
                </h3>
                <p className="truncate text-xs text-cream-200">
                  {track.album} · {track.year}
                </p>
              </div>
              <span className="text-xs text-cream-200/60">
                {formatDuration(track.duration)}
              </span>
            </a>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button variant="secondary" href="/music">
            View All Music
          </Button>
        </div>
      </Container>
    </section>
  );
}
