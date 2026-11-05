"use client";

import { useState } from "react";
import Image from "next/image";
import type { Video } from "@/types/video";
import { formatDate } from "@/lib/utils";

function embedUrl(video: Video) {
  if (video.platform === "vimeo") {
    return `https://player.vimeo.com/video/${video.embedId}?autoplay=1`;
  }
  return `https://www.youtube-nocookie.com/embed/${video.embedId}?autoplay=1&rel=0`;
}

/**
 * Shows the thumbnail until the visitor clicks play, so a page with many
 * videos doesn't load a heavy player iframe for each one.
 */
export function VideoCard({ video, priority = false }: { video: Video; priority?: boolean }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="overflow-hidden rounded-xl bg-surface-800">
      <div className="relative aspect-video bg-surface-900">
        {playing ? (
          <iframe
            src={embedUrl(video)}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 h-full w-full"
            aria-label={`Play ${video.title}`}
          >
            <Image
              src={video.thumbnailUrl}
              alt=""
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              priority={priority}
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-black/30 transition-colors group-hover:bg-black/10" />
            <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold-500 text-surface-950 shadow-lg transition-transform group-hover:scale-110">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="ml-1 h-7 w-7"
              >
                <path
                  fillRule="evenodd"
                  d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
          </button>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-semibold text-cream-50">{video.title}</h3>
        {video.description && (
          <p className="mt-1 text-sm text-cream-200">{video.description}</p>
        )}
        <p className="mt-2 text-xs text-cream-200/60">{formatDate(video.date)}</p>
      </div>
    </div>
  );
}
