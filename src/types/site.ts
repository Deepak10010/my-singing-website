export interface SiteMetadata {
  artistName: string;
  tagline: string;
  email: string;
  social: {
    instagram?: string;
    youtube?: string;
    spotify?: string;
    tiktok?: string;
    facebook?: string;
  };
  heroImage: string;
  heroCta: {
    text: string;
    href: string;
  };
}
