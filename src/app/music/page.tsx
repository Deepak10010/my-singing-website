import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AudioPlayer } from "@/components/music/AudioPlayer";
import { getTracks } from "@/lib/data";

export const metadata: Metadata = {
  title: "Music",
  description: "Listen to Deepak Doddera's latest tracks and albums.",
};

export default function MusicPage() {
  const tracks = getTracks();

  return (
    <section className="py-24">
      <Container className="max-w-4xl">
        <SectionHeading
          title="Music"
          subtitle="Explore the discography"
        />
        <AudioPlayer tracks={tracks} />
      </Container>
    </section>
  );
}
