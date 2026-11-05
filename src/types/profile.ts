export interface LinkItem {
  label: string;
  href: string;
}

export interface Band {
  name: string;
  role: string;
  description: string;
}

export interface Stage {
  date: string | null;
  /** Shown instead of the exact date when only the month is known */
  dateLabel?: string;
  title: string;
  venue: string;
  city: string;
  note: string;
}

export interface ArtistProfile {
  headline: string;
  subtitle: string;
  bio: string[];
  facts: { label: string; value: string }[];
  stats: { value: string; label: string }[];
  photos: { src: string; alt: string }[];
  achievements: string[];
  bands: Band[];
  collaborators: Record<string, string[]>;
  stages: Stage[];
  listen: LinkItem[];
  sources: LinkItem[];
}

export interface CreditSong {
  title: string;
  with: string[];
  url?: string;
}

export interface Credit {
  title: string;
  year: number;
  language: string;
  songs: CreditSong[];
}

export interface Filmography {
  films: Credit[];
  releases: Credit[];
}
