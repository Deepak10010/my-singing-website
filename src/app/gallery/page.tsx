import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { getGalleryImages } from "@/lib/data";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos from Deepak Doddera's live performances, studio sessions, and backstage moments.",
};

export default function GalleryPage() {
  const images = getGalleryImages();

  return (
    <section className="py-24">
      <Container>
        <SectionHeading
          title="Gallery"
          subtitle="Moments from the stage, the studio, and everything in between"
        />
        <GalleryGrid images={images} />
      </Container>
    </section>
  );
}
