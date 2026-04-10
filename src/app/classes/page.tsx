import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { getClasses } from "@/lib/data";

export const metadata: Metadata = {
  title: "Classes",
  description: "Vocal lessons and workshops with Deepak Doddera. Beginner to advanced levels.",
};

export default function ClassesPage() {
  const classes = getClasses();

  return (
    <section className="py-24">
      <Container>
        <SectionHeading
          title="Classes & Workshops"
          subtitle="Learn from an experienced vocalist and performer"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {classes.map((cls) => (
            <div
              key={cls.id}
              className="flex flex-col justify-between rounded-xl bg-surface-800 p-6 transition-all duration-300 hover:bg-surface-700"
            >
              <div>
                <div className="mb-4 flex items-start justify-between">
                  <h3 className="font-display text-xl font-semibold text-cream-50">
                    {cls.name}
                  </h3>
                  <Badge text={cls.level} />
                </div>
                <p className="mb-4 text-sm text-cream-200 leading-relaxed">
                  {cls.description}
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-cream-200/80">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-gold-500">
                      <path fillRule="evenodd" d="M5.75 2a.75.75 0 0 1 .75.75V4h7V2.75a.75.75 0 0 1 1.5 0V4h.25A2.75 2.75 0 0 1 18 6.75v8.5A2.75 2.75 0 0 1 15.25 18H4.75A2.75 2.75 0 0 1 2 15.25v-8.5A2.75 2.75 0 0 1 4.75 4H5V2.75A.75.75 0 0 1 5.75 2Zm-1 5.5c-.69 0-1.25.56-1.25 1.25v6.5c0 .69.56 1.25 1.25 1.25h10.5c.69 0 1.25-.56 1.25-1.25v-6.5c0-.69-.56-1.25-1.25-1.25H4.75Z" clipRule="evenodd" />
                    </svg>
                    {cls.dayOfWeek} &middot; {cls.time}
                  </div>
                  <div className="flex items-center gap-2 text-cream-200/80">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-gold-500">
                      <path fillRule="evenodd" d="m9.69 18.933.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 0 0 .281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 1 0 3 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 0 0 2.273 1.765 11.842 11.842 0 0 0 .976.544l.062.029.018.008.006.003ZM10 11.25a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Z" clipRule="evenodd" />
                    </svg>
                    {cls.location}
                  </div>
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-surface-600 pt-4">
                <div>
                  <span className="text-lg font-bold text-gold-400">
                    {cls.price}
                  </span>
                  <span className="ml-3 text-xs text-cream-200/60">
                    {cls.spotsAvailable} spots left
                  </span>
                </div>
                <Button
                  href={cls.registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs"
                >
                  Register
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
