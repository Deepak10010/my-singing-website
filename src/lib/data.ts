import musicData from "@/data/music.json";
import videosData from "@/data/videos.json";
import showsData from "@/data/shows.json";
import classesData from "@/data/classes.json";
import productsData from "@/data/products.json";
import aboutData from "@/data/about.json";
import galleryData from "@/data/gallery.json";
import filmographyData from "@/data/filmography.json";
import siteData from "@/data/site.json";
import type { Track } from "@/types/music";
import type { Video } from "@/types/video";
import type { Show } from "@/types/show";
import type { ClassSession } from "@/types/class";
import type { Product } from "@/types/product";
import type { GalleryImage } from "@/types/gallery";
import type { SiteMetadata } from "@/types/site";
import type { ArtistProfile, Filmography } from "@/types/profile";

export function getSiteMetadata(): SiteMetadata {
  return siteData as SiteMetadata;
}

export function getTracks(): Track[] {
  return musicData as Track[];
}

export function getFeaturedTracks(): Track[] {
  return getTracks().filter((t) => t.featured);
}

export function getVideos(): Video[] {
  return videosData as Video[];
}

export function getFeaturedVideos(): Video[] {
  return getVideos().filter((v) => v.featured);
}

export function getShows(): Show[] {
  return showsData as Show[];
}

export function getUpcomingShows(): Show[] {
  const now = new Date();
  return getShows()
    .filter((s) => new Date(s.date) >= now && s.status !== "cancelled")
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}

export function getClasses(): ClassSession[] {
  return classesData as ClassSession[];
}

export function getProducts(): Product[] {
  return productsData as Product[];
}

export function getProductBySlug(slug: string): Product | undefined {
  return getProducts().find((p) => p.slug === slug);
}

export function getAbout(): ArtistProfile {
  return aboutData as ArtistProfile;
}

export function getFilmography(): Filmography {
  return filmographyData as Filmography;
}

export function getGalleryImages(): GalleryImage[] {
  return galleryData as GalleryImage[];
}

export function getFeaturedGalleryImages(): GalleryImage[] {
  return getGalleryImages().filter((img) => img.featured);
}
