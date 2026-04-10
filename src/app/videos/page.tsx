import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getVideos } from "@/lib/data";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Videos",
  description: "Watch live performances, music videos, and behind-the-scenes content from Deepak Doddera.",
};

function getEmbedUrl(platform: string, embedId: string): string {
  if (platform === "vimeo") {
    return `https://player.vimeo.com/video/${embedId}`;
  }
  return `https://www.youtube.com/embed/${embedId}`;
}

export default function VideosPage() {
  const videos = getVideos();

  return (
    <section className="py-24">
      <Container>
        <SectionHeading
          title="Videos"
          subtitle="Live performances, music videos, and more"
        />

        <div className="grid gap-8 md:grid-cols-2">
          {videos.map((video) => (
            <div
              key={video.id}
              className="overflow-hidden rounded-xl bg-surface-800"
            >
              <div className="relative aspect-video">
                <iframe
                  src={getEmbedUrl(video.platform, video.embedId)}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-cream-50">{video.title}</h3>
                <p className="mt-1 text-sm text-cream-200">
                  {video.description}
                </p>
                <p className="mt-2 text-xs text-cream-200/60">
                  {formatDate(video.date)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
