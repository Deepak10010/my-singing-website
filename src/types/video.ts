export interface Video {
  id: string;
  title: string;
  platform: "youtube" | "vimeo";
  embedId: string;
  thumbnailUrl: string;
  date: string;
  description: string;
  /** "film" = official film song videos, "performance" = covers, live shows, TV */
  category: "film" | "performance";
  featured: boolean;
}
