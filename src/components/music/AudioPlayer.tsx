"use client";

import { useAudioPlayer } from "@/hooks/useAudioPlayer";
import { formatDuration } from "@/lib/utils";
import type { Track } from "@/types/music";

export function AudioPlayer({ tracks }: { tracks: Track[] }) {
  const {
    isPlaying,
    currentTime,
    duration,
    currentTrackIndex,
    currentTrack,
    toggle,
    seek,
    next,
    previous,
    setTrack,
  } = useAudioPlayer(tracks);

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="space-y-8">
      {/* Now Playing */}
      <div className="rounded-2xl bg-surface-800 p-6 sm:p-8">
        <div className="flex flex-col items-center gap-6 sm:flex-row">
          {/* Album art placeholder */}
          <div className="h-40 w-40 flex-shrink-0 overflow-hidden rounded-xl bg-surface-700 sm:h-48 sm:w-48">
            <div className="flex h-full w-full items-center justify-center text-sm text-cream-200/30">
              Album Art
            </div>
          </div>

          <div className="w-full flex-1 text-center sm:text-left">
            {currentTrack && (
              <>
                <p className="text-xs font-medium uppercase tracking-wider text-gold-400">
                  Now Playing
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-cream-50 sm:text-3xl">
                  {currentTrack.title}
                </h2>
                <p className="mt-1 text-cream-200">{currentTrack.album}</p>
              </>
            )}

            {/* Progress bar */}
            <div className="mt-6">
              <div
                className="group relative h-2 cursor-pointer rounded-full bg-surface-600"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = e.clientX - rect.left;
                  const pct = x / rect.width;
                  seek(pct * duration);
                }}
              >
                <div
                  className="absolute left-0 top-0 h-full rounded-full bg-gold-500 transition-all duration-100"
                  style={{ width: `${progress}%` }}
                />
                <div
                  className="absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-gold-400 opacity-0 shadow-lg transition-opacity group-hover:opacity-100"
                  style={{ left: `${progress}%`, marginLeft: "-8px" }}
                />
              </div>
              <div className="mt-2 flex justify-between text-xs text-cream-200/60">
                <span>{formatDuration(currentTime)}</span>
                <span>{formatDuration(duration)}</span>
              </div>
            </div>

            {/* Controls */}
            <div className="mt-4 flex items-center justify-center gap-6 sm:justify-start">
              {/* Previous */}
              <button
                onClick={previous}
                className="text-cream-200 transition-colors hover:text-gold-400"
                aria-label="Previous track"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
                  <path d="M9.195 18.44c1.25.714 2.805-.189 2.805-1.629v-2.34l6.945 3.968c1.25.715 2.805-.188 2.805-1.628V7.19c0-1.44-1.555-2.343-2.805-1.628L12 9.53v-2.34c0-1.44-1.555-2.343-2.805-1.628l-7.108 4.061c-1.26.72-1.26 2.536 0 3.256l7.108 4.061Z" />
                </svg>
              </button>

              {/* Play/Pause */}
              <button
                onClick={toggle}
                className="flex h-14 w-14 items-center justify-center rounded-full bg-gold-500 text-surface-950 transition-colors hover:bg-gold-400"
                aria-label={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
                    <path fillRule="evenodd" d="M6.75 5.25a.75.75 0 0 1 .75-.75H9a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H7.5a.75.75 0 0 1-.75-.75V5.25Zm7.5 0A.75.75 0 0 1 15 4.5h1.5a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H15a.75.75 0 0 1-.75-.75V5.25Z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7 ml-1">
                    <path fillRule="evenodd" d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z" clipRule="evenodd" />
                  </svg>
                )}
              </button>

              {/* Next */}
              <button
                onClick={next}
                className="text-cream-200 transition-colors hover:text-gold-400"
                aria-label="Next track"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
                  <path d="M5.055 7.06C3.805 6.347 2.25 7.25 2.25 8.69v6.622c0 1.44 1.555 2.343 2.805 1.628L12 12.97v2.34c0 1.44 1.555 2.343 2.805 1.628l7.108-4.061c1.26-.72 1.26-2.536 0-3.256l-7.108-4.06C13.555 4.716 12 5.62 12 7.06v2.34L5.055 5.44Z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Track List */}
      <div>
        <h3 className="mb-4 font-display text-xl font-semibold text-cream-50">
          All Tracks
        </h3>
        <div className="space-y-1">
          {tracks.map((track, index) => (
            <button
              key={track.id}
              onClick={() => setTrack(index)}
              className={`flex w-full items-center gap-4 rounded-lg px-4 py-3 text-left transition-all duration-200 ${
                index === currentTrackIndex
                  ? "bg-gold-500/10 text-gold-400"
                  : "text-cream-100 hover:bg-surface-800"
              }`}
            >
              <span className="w-8 text-center text-sm text-cream-200/60">
                {index === currentTrackIndex && isPlaying ? (
                  <span className="flex items-center justify-center gap-0.5">
                    <span className="inline-block h-3 w-0.5 animate-pulse bg-gold-400" />
                    <span className="inline-block h-4 w-0.5 animate-pulse bg-gold-400 [animation-delay:0.15s]" />
                    <span className="inline-block h-2 w-0.5 animate-pulse bg-gold-400 [animation-delay:0.3s]" />
                  </span>
                ) : (
                  index + 1
                )}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{track.title}</p>
                <p className="truncate text-xs text-cream-200/60">
                  {track.album} &middot; {track.year}
                </p>
              </div>
              <span className="text-xs text-cream-200/60">
                {formatDuration(track.duration)}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
