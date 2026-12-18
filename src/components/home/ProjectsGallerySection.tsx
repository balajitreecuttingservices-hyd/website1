"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Expand, X } from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { CLIENT_PROJECT_PHOTOS } from "@/data/business";

interface ProjectsGallerySectionProps {
  limit?: number;
  showViewAllLink?: boolean;
}

export function ProjectsGallerySection({
  limit = 6,
  showViewAllLink = true,
}: ProjectsGallerySectionProps) {
  const [activePhoto, setActivePhoto] = useState<
    (typeof CLIENT_PROJECT_PHOTOS)[number] | null
  >(null);

  const photos = limit ? CLIENT_PROJECT_PHOTOS.slice(0, limit) : CLIENT_PROJECT_PHOTOS;

  return (
    <section id="projects" className="bg-[#F5F3EC] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#315C3B]">
                Our Work in Hyderabad
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#14251B] sm:text-4xl lg:text-[42px]">
                Real Field Operations &amp; Tree Cutting Projects
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#202522]/80">
                Genuine site photographs from Balaji Tree Cutting Services
                field operations—spanning crane-assisted palm removals, canopy
                rigging near apartments, and residential site clearing.
              </p>
            </div>

            {showViewAllLink && (
              <Link
                href="/our-work"
                className="inline-flex shrink-0 items-center gap-2 rounded-md border border-[#14251B]/25 bg-white px-5 py-3 text-sm font-semibold text-[#14251B] transition-colors hover:border-[#14251B] hover:bg-[#14251B] hover:text-white"
              >
                <span>View All Field Photos</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo, idx) => (
            <Reveal key={photo.id} delayMs={(idx % 3) * 70}>
              <button
                type="button"
                onClick={() => setActivePhoto(photo)}
                className="group relative block w-full overflow-hidden rounded-xl bg-[#14251B] text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14251B]/90 via-[#14251B]/15 to-transparent" />
                  <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#14251B] opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <span className="inline-block rounded-full bg-[#D9A441] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#14251B]">
                      {photo.category}
                    </span>
                    <h3 className="mt-2 font-serif text-xl font-semibold text-white">
                      {photo.title}
                    </h3>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#14251B]/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              aria-label="Close photo preview"
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#14251B]/85 text-white transition-colors hover:bg-[#14251B]"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative aspect-[4/5] max-h-[75vh] w-full bg-[#14251B]">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-contain"
              />
            </div>
            <div className="p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#315C3B]">
                {activePhoto.category}
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-[#14251B]">
                {activePhoto.title}
              </h3>
              <p className="mt-1 text-sm text-[#202522]/75">{activePhoto.alt}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
