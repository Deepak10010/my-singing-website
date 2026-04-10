"use client";

import { useState } from "react";
import Image from "next/image";
import type { GalleryImage } from "@/types/gallery";

const categories = [
  { value: "all", label: "All" },
  { value: "performance", label: "Performances" },
  { value: "backstage", label: "Backstage" },
  { value: "studio", label: "Studio" },
  { value: "press", label: "Press" },
] as const;

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === "all"
      ? images
      : images.filter((img) => img.category === activeCategory);

  function openLightbox(index: number) {
    setLightboxIndex(index);
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    setLightboxIndex(null);
    document.body.style.overflow = "";
  }

  function goNext() {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filtered.length);
    }
  }

  function goPrev() {
    if (lightboxIndex !== null) {
      setLightboxIndex(
        (lightboxIndex - 1 + filtered.length) % filtered.length
      );
    }
  }

  const lightboxImage = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <>
      {/* Category Filter */}
      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setActiveCategory(cat.value)}
            className={`rounded-full px-5 py-2 text-sm font-medium transition-colors duration-200 ${
              activeCategory === cat.value
                ? "bg-gold-500 text-surface-950"
                : "border border-surface-600 text-cream-200 hover:border-gold-500/50 hover:text-gold-400"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Masonry-style Grid */}
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {filtered.map((image, index) => (
          <button
            key={image.id}
            onClick={() => openLightbox(index)}
            className="group mb-4 block w-full overflow-hidden rounded-xl bg-surface-800 break-inside-avoid text-left transition-all duration-300 hover:shadow-lg hover:shadow-gold-500/10"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="p-4">
                  {image.caption && (
                    <p className="text-sm font-medium text-cream-50">
                      {image.caption}
                    </p>
                  )}
                  <p className="text-xs capitalize text-gold-400">
                    {image.category}
                  </p>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="py-20 text-center text-cream-200">
          No photos in this category yet.
        </p>
      )}

      {/* Lightbox */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 backdrop-blur-sm"
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute right-4 top-4 z-10 p-2 text-cream-200 transition-colors hover:text-gold-400"
            aria-label="Close lightbox"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="h-8 w-8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          </button>

          {/* Previous */}
          {filtered.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-surface-800/80 p-3 text-cream-100 transition-colors hover:bg-gold-500 hover:text-surface-950"
              aria-label="Previous image"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-6 w-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 19.5 8.25 12l7.5-7.5"
                />
              </svg>
            </button>
          )}

          {/* Image */}
          <div
            className="relative mx-16 max-h-[85vh] max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              width={1200}
              height={800}
              className="max-h-[85vh] w-auto rounded-lg object-contain"
              priority
            />
            {/* Caption */}
            <div className="absolute bottom-0 left-0 right-0 rounded-b-lg bg-gradient-to-t from-black/80 to-transparent px-6 py-4">
              {lightboxImage.caption && (
                <p className="text-lg font-medium text-cream-50">
                  {lightboxImage.caption}
                </p>
              )}
              <p className="text-sm text-cream-200/80">
                {lightboxImage.alt}
              </p>
            </div>
          </div>

          {/* Next */}
          {filtered.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-surface-800/80 p-3 text-cream-100 transition-colors hover:bg-gold-500 hover:text-surface-950"
              aria-label="Next image"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-6 w-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m8.25 4.5 7.5 7.5-7.5 7.5"
                />
              </svg>
            </button>
          )}

          {/* Counter */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-surface-800/80 px-4 py-1.5 text-sm text-cream-200">
            {lightboxIndex! + 1} / {filtered.length}
          </div>
        </div>
      )}
    </>
  );
}
