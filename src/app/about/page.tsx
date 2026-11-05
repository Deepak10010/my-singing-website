import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { Filmography } from "@/components/about/Filmography";
import { getAbout, getFilmography } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Deepak Doddera: playback singer with 50+ Kannada, Tamil and Telugu film songs, former lead vocalist of Bryden-Parth, and live performer.",
};

function formatStageDate(date: string | null) {
  if (!date) return "Earlier career";
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-8 text-center font-display text-2xl font-bold text-cream-50 sm:text-3xl">
      {children}
    </h3>
  );
}

export default function AboutPage() {
  const about = getAbout();
  const { films, releases } = getFilmography();

  return (
    <section className="py-24">
      <Container className="max-w-5xl">
        <SectionHeading title={about.headline} subtitle={about.subtitle} />

        {/* Stats */}
        <dl className="mb-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {about.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-surface-700 bg-surface-900 px-4 py-6 text-center"
            >
              <dd className="font-display text-3xl font-bold tabular-nums text-gold-400 sm:text-4xl">
                {stat.value}
              </dd>
              <dt className="mt-1 text-xs uppercase tracking-wider text-cream-200">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>

        {/* Bio + quick facts */}
        <div className="grid gap-12 md:grid-cols-5">
          <div className="space-y-6 md:col-span-3">
            {about.bio.map((paragraph, i) => (
              <p key={i} className="leading-relaxed text-cream-200">
                {paragraph}
              </p>
            ))}
          </div>

          <aside className="space-y-6 md:col-span-2">
            <div className="rounded-xl border border-gold-700/40 bg-surface-900 p-6">
              <h3 className="mb-4 font-display text-lg font-bold text-gold-400">
                Quick facts
              </h3>
              <dl className="space-y-3">
                {about.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-xs uppercase tracking-wider text-cream-200/60">
                      {fact.label}
                    </dt>
                    <dd className="text-sm text-cream-50">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="aspect-[4/5] overflow-hidden rounded-xl bg-surface-800">
              <div className="flex h-full w-full items-center justify-center p-6 text-center text-sm text-cream-200/30">
                {about.photos[0]?.alt}
              </div>
            </div>
          </aside>
        </div>

        {/* Highlights */}
        <div className="mt-20">
          <SubHeading>Highlights</SubHeading>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {about.achievements.map((achievement, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-lg bg-surface-800 p-5"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 flex-shrink-0 text-gold-500"
                >
                  <path
                    fillRule="evenodd"
                    d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-sm text-cream-100">{achievement}</span>
              </div>
            ))}
          </div>
        </div>

        <GoldDivider className="my-20" />

        {/* Bands */}
        <div>
          <SubHeading>Bands &amp; Ensembles</SubHeading>
          <div className="grid gap-4 md:grid-cols-2">
            {about.bands.map((band) => (
              <div
                key={band.name}
                className="rounded-xl border border-surface-700 bg-surface-900 p-6"
              >
                <p className="text-xs uppercase tracking-wider text-gold-400">
                  {band.role}
                </p>
                <h4 className="mt-1 font-display text-xl font-bold text-cream-50">
                  {band.name}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-cream-200">
                  {band.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <GoldDivider className="my-20" />

        {/* Filmography */}
        <div id="filmography" className="scroll-mt-28">
          <SubHeading>Film Songs</SubHeading>
          <Filmography films={films} releases={releases} />
        </div>

        <GoldDivider className="my-20" />

        {/* Live stages */}
        <div>
          <SubHeading>On Stage</SubHeading>
          <ol className="relative space-y-8 border-l border-gold-700/40 pl-6 sm:pl-8">
            {about.stages.map((stage) => (
              <li key={stage.title} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-gold-500 ring-4 ring-surface-950 sm:-left-[39px]"
                />
                <p className="text-xs uppercase tracking-wider text-gold-400">
                  {stage.dateLabel ?? formatStageDate(stage.date)} · {stage.city}
                </p>
                <h4 className="mt-1 font-display text-xl font-bold text-cream-50">
                  {stage.title}
                </h4>
                <p className="text-sm text-cream-200">{stage.venue}</p>
                <p className="mt-2 text-sm leading-relaxed text-cream-200/70">
                  {stage.note}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <GoldDivider className="my-20" />

        {/* Collaborators */}
        <div>
          <SubHeading>Worked With</SubHeading>
          <div className="space-y-8">
            {Object.entries(about.collaborators).map(([group, names]) => (
              <div key={group}>
                <h4 className="mb-3 text-center text-xs uppercase tracking-wider text-cream-200/60">
                  {group}
                </h4>
                <ul className="flex flex-wrap justify-center gap-2">
                  {names.map((name) => (
                    <li
                      key={name}
                      className="rounded-full border border-surface-600 bg-surface-900 px-3 py-1 text-sm text-cream-100"
                    >
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <GoldDivider className="my-20" />

        {/* Listen + sources */}
        <div className="text-center">
          <SubHeading>Listen &amp; Follow</SubHeading>
          <ul className="flex flex-wrap justify-center gap-3">
            {about.listen.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-full border border-gold-500/50 px-5 py-2 text-sm font-medium text-gold-300 transition-colors hover:bg-gold-500 hover:text-surface-950"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <details className="mx-auto mt-12 max-w-2xl text-left text-sm text-cream-200/70">
            <summary className="cursor-pointer text-center text-cream-200 hover:text-gold-300">
              Sources
            </summary>
            <ul className="mt-4 list-disc space-y-1 pl-5">
              {about.sources.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-surface-600 underline-offset-4 hover:text-gold-300"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </Container>
    </section>
  );
}
