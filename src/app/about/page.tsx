import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getAbout } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Deepak Doddera — his journey, story, and passion for music.",
};

export default function AboutPage() {
  const about = getAbout();

  return (
    <section className="py-24">
      <Container className="max-w-4xl">
        <SectionHeading title={about.headline} />

        <div className="grid gap-12 md:grid-cols-5">
          {/* Bio text */}
          <div className="space-y-6 md:col-span-3">
            {about.bio.map((paragraph, i) => (
              <p key={i} className="text-cream-200 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Photos placeholder */}
          <div className="space-y-6 md:col-span-2">
            {about.photos.map((photo, i) => (
              <div
                key={i}
                className="aspect-[3/4] overflow-hidden rounded-xl bg-surface-800"
              >
                <div className="flex h-full w-full items-center justify-center text-sm text-cream-200/30">
                  {photo.alt}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="mt-20">
          <h3 className="mb-8 text-center font-display text-2xl font-bold text-cream-50">
            Highlights
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {about.achievements.map((achievement, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-lg bg-surface-800 p-5"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="mt-0.5 h-5 w-5 flex-shrink-0 text-gold-500"
                >
                  <path
                    fillRule="evenodd"
                    d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-sm text-cream-100">{achievement}</span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
