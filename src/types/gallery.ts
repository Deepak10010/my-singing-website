export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: "performance" | "backstage" | "studio" | "press";
  caption?: string;
  date?: string;
  featured: boolean;
}
