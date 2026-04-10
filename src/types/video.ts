export interface Video {
  id: string;
  title: string;
  platform: "youtube" | "vimeo";
  embedId: string;
  thumbnailUrl: string;
  date: string;
  description: string;
  featured: boolean;
}
