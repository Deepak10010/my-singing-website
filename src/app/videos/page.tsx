import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VideoCard } from "@/components/videos/VideoCard";
import { getSiteMetadata, getVideos } from "@/lib/data";
import type { Video } from "@/types/video";

export const metadata: Metadata = {
  title: "Videos",
  description:
    "Film song videos, live performances, covers and TV appearances by Deepak Doddera.",
};

const SECTIONS: { category: Video["category"]; title: string; subtitle: string }[] = [
  {
    category: "performance",
    title: "Live, Covers & TV",
    subtitle: "From Saregamapa in 2009 to stages in the Netherlands",
  },
  {
    category: "film",
    title: "Official Song Videos",
    subtitle: "Film and album songs featuring Deepak's voice",
  },
];

function byFeaturedThenNewest(a: Video, b: Video) {
  if (a.featured !== b.featured) return a.featured ? -1 : 1;
  return new Date(b.date).getTime() - new Date(a.date).getTime();
}

export default function VideosPage() {
  const videos = getVideos();
  const youtube = getSiteMetadata().social.youtube;

  return (
    <section className="py-24">
      <Container>
        <SectionHeading
          title="Videos"
          subtitle="Live performances, covers and film songs"
        />

        {SECTIONS.map((section, sectionIndex) => {
          const items = videos
            .filter((v) => v.category === section.category)
            .sort(byFeaturedThenNewest);
          if (items.length === 0) return null;
          return (
            <div key={section.category} className="mb-20 last:mb-0">
              <div className="mb-8">
                <h3 className="font-display text-2xl font-bold text-cream-50">
                  {section.title}
                </h3>
                <p className="mt-1 text-sm text-cream-200">{section.subtitle}</p>
              </div>
              <div className="grid gap-8 md:grid-cols-2">
                {items.map((video, i) => (
                  <VideoCard
                    key={video.id}
                    video={video}
                    priority={sectionIndex === 0 && i < 2}
                  />
                ))}
              </div>
            </div>
          );
        })}

        {youtube && (
          <p className="mt-16 text-center">
            <a
              href={youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full border border-gold-500/50 px-6 py-2.5 text-sm font-medium text-gold-300 transition-colors hover:bg-gold-500 hover:text-surface-950"
            >
              More on YouTube
            </a>
          </p>
        )}
      </Container>
    </section>
  );
}
