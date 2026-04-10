import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { getSiteMetadata } from "@/lib/data";

export function HeroSection() {
  const site = getSiteMetadata();

  return (
    <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden">
      {/* Hero background image */}
      <Image
        src={site.heroImage}
        alt={`${site.artistName} performing`}
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Dark overlay so text stays readable */}
      <div className="absolute inset-0 bg-black/50" />
      <div className="absolute inset-0 bg-gradient-to-t from-surface-950 via-surface-950/40 to-transparent" />

      {/* Gold ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-gold-900)_0%,_transparent_70%)] opacity-20" />

      {/* Content */}
      <div className="relative z-10 px-4 text-center">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-gold-400 animate-fade-in">
          Singer &middot; Performer &middot; Instructor
        </p>
        <h1 className="font-display text-5xl font-bold leading-tight text-cream-50 drop-shadow-lg sm:text-7xl lg:text-8xl animate-slide-up">
          {site.artistName}
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-xl text-cream-200 drop-shadow-md animate-fade-in">
          {site.tagline}
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center animate-fade-in">
          <Button href={site.heroCta.href}>{site.heroCta.text}</Button>
          <Button variant="secondary" href="/shows">
            Upcoming Shows
          </Button>
        </div>
      </div>

      {/* Bottom fade into page */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-surface-950 to-transparent" />
    </section>
  );
}
