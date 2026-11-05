export interface Track {
  id: string;
  title: string;
  /** Film or album the song is from */
  album: string;
  year: number;
  language: string;
  duration: number;
  /** Other artists credited on the track */
  with: string[];
  /** Where the song can be streamed (JioSaavn, Spotify, ...) */
  listenUrl: string;
  featured: boolean;
  /** Self-hosted recording, only for songs Deepak owns the rights to */
  audioSrc?: string;
  coverImage?: string;
}
