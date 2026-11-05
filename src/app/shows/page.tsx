import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { getShows } from "@/lib/data";
import { formatDate, formatTime } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Shows",
  description: "Live performances by Deepak Doddera, from Auckland to Eindhoven, and how to book him.",
};

export default function ShowsPage() {
  const shows = getShows().sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );
  const now = new Date();
  const upcoming = shows.filter((s) => new Date(s.date) >= now);
  const past = shows.filter((s) => new Date(s.date) < now).reverse();

  return (
    <section className="py-24">
      <Container>
        <SectionHeading
          title="Live Shows"
          subtitle="Upcoming performances and past events"
        />

        {upcoming.length === 0 && (
          <div className="mb-16 rounded-xl border border-gold-700/40 bg-surface-900 p-8 text-center">
            <h3 className="font-display text-xl font-semibold text-gold-400">
              No upcoming dates announced
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-cream-200">
              Deepak performs at concerts, cultural festivals and private events
              across the Netherlands and Europe. Get in touch to book him.
            </p>
            <div className="mt-6">
              <Button href="/contact">Book Deepak</Button>
            </div>
          </div>
        )}

        {upcoming.length > 0 && (
          <div className="mb-16">
            <h3 className="mb-6 font-display text-xl font-semibold text-gold-400">
              Upcoming
            </h3>
            <div className="space-y-4">
              {upcoming.map((show) => (
                <div
                  key={show.id}
                  className="flex flex-col gap-4 rounded-xl bg-surface-800 p-6 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-6">
                    <div className="hidden flex-col items-center rounded-lg bg-gold-500/10 px-4 py-3 text-center sm:flex">
                      <span className="text-3xl font-bold text-gold-400">
                        {new Date(show.date).getDate()}
                      </span>
                      <span className="text-xs uppercase tracking-wider text-gold-400/80">
                        {new Date(show.date).toLocaleDateString("en-US", {
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-cream-50">
                        {show.title}
                      </h4>
                      <p className="mt-1 text-sm text-cream-200">
                        {show.venue} &middot; {show.city}
                      </p>
                      <p className="mt-1 text-xs text-cream-200/60">
                        {formatDate(show.date)} at {formatTime(show.date)}
                      </p>
                      <p className="mt-2 text-sm text-cream-200/80">
                        {show.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-shrink-0 items-center gap-4">
                    <Badge text={show.status} variant={show.status} />
                    <span className="text-sm font-medium text-cream-100">
                      {show.price}
                    </span>
                    {show.status === "on-sale" && show.ticketUrl && (
                      <Button
                        href={show.ticketUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Get Tickets
                      </Button>
                    )}
                    {show.status === "free" && show.ticketUrl && (
                      <Button
                        variant="secondary"
                        href={show.ticketUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        RSVP
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {past.length > 0 && (
          <div>
            <h3 className="mb-6 font-display text-xl font-semibold text-cream-200/60">
              Past Shows
            </h3>
            <div className="space-y-3">
              {past.map((show) => (
                <div
                  key={show.id}
                  className="flex flex-col gap-2 rounded-lg bg-surface-800/60 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                >
                  <div>
                    <h4 className="font-medium text-cream-100">
                      {show.title}
                    </h4>
                    <p className="text-sm text-cream-200/60">
                      {show.venue} &middot; {show.city} &middot;{" "}
                      {show.dateLabel ?? formatDate(show.date)}
                    </p>
                    {show.description && (
                      <p className="mt-1 text-sm text-cream-200/80">
                        {show.description}
                      </p>
                    )}
                  </div>
                  {show.ticketUrl ? (
                    <a
                      href={show.ticketUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 text-sm text-gold-400 underline-offset-4 hover:text-gold-300 hover:underline"
                    >
                      Details
                    </a>
                  ) : (
                    <Badge text={show.status} variant={show.status} />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
