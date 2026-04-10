import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { getUpcomingShows } from "@/lib/data";
import { formatShortDate, formatTime } from "@/lib/utils";

export function UpcomingShows() {
  const shows = getUpcomingShows().slice(0, 3);

  if (shows.length === 0) return null;

  return (
    <section className="bg-surface-900 py-24">
      <Container>
        <SectionHeading
          title="Upcoming Shows"
          subtitle="Catch a live performance near you"
        />

        <div className="space-y-4">
          {shows.map((show) => (
            <div
              key={show.id}
              className="flex flex-col items-start gap-4 rounded-xl bg-surface-800 p-6 transition-all duration-300 hover:bg-surface-700 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-6">
                <div className="hidden flex-col items-center rounded-lg bg-gold-500/10 px-4 py-2 text-center sm:flex">
                  <span className="text-2xl font-bold text-gold-400">
                    {new Date(show.date).getDate()}
                  </span>
                  <span className="text-xs uppercase text-gold-400/80">
                    {new Date(show.date).toLocaleDateString("en-US", {
                      month: "short",
                    })}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-cream-50">
                    {show.title}
                  </h3>
                  <p className="text-sm text-cream-200">
                    {show.venue} &middot; {show.city}
                  </p>
                  <p className="mt-1 text-xs text-cream-200/60 sm:hidden">
                    {formatShortDate(show.date)} at {formatTime(show.date)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Badge text={show.status} variant={show.status} />
                <span className="text-sm font-medium text-cream-100">
                  {show.price}
                </span>
                {show.status === "on-sale" && show.ticketUrl && (
                  <Button
                    variant="primary"
                    href={show.ticketUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs"
                  >
                    Tickets
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button variant="secondary" href="/shows">
            View All Shows
          </Button>
        </div>
      </Container>
    </section>
  );
}
