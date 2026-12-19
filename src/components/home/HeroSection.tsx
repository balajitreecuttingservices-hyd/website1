"use client";

import Image from "next/image";
import { MessageCircle, Phone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BUSINESS_INFO } from "@/data/business";

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [enableVideo, setEnableVideo] = useState(true);
  const [videoPlaying, setVideoPlaying] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setEnableVideo(false);
      return;
    }

    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");

    const tryPlay = () => {
      if (video.readyState >= 2) {
        setVideoPlaying(true);
      }
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setVideoPlaying(true);
          })
          .catch(() => {
            // Mobile power-saving mode may wait for first user interaction
          });
      }
    };

    tryPlay();

    const handleFirstInteraction = () => {
      tryPlay();
    };
    window.addEventListener("touchstart", handleFirstInteraction, {
      once: true,
      passive: true,
    });
    return () => {
      window.removeEventListener("touchstart", handleFirstInteraction);
    };
  }, []);

  return (
    <section className="relative flex min-h-[100dvh] items-center overflow-hidden bg-[#14251B] pt-20">
      {/* Full-Screen Background Media (Seamless Frame-0 Poster + Cropped MP4 on Mobile & Desktop) */}
      <div className="absolute inset-0 h-full w-full overflow-hidden">
        {/* Static frame-0 poster fallback */}
        <Image
          src="/images/editorial/hero-video-poster.jpg"
          alt="Professional tree cutting specialists rigging and cutting a mature tree in Hyderabad"
          fill
          priority
          sizes="100vw"
          className="z-0 object-cover object-center"
        />

        {/* Full-screen background video on both mobile and desktop */}
        {enableVideo && (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/images/editorial/hero-video-poster.jpg"
            onLoadedData={() => setVideoPlaying(true)}
            onPlaying={() => setVideoPlaying(true)}
            aria-hidden="true"
            style={{ width: "100%", height: "100%" }}
            className={`absolute inset-0 z-[1] object-cover object-center transition-opacity duration-500 ${
              videoPlaying ? "opacity-100" : "opacity-0"
            }`}
          >
            <source src="/videos/hero-tree-cutting.mp4" type="video/mp4" />
          </video>
        )}

        {/* Dark Forest Green Gradient Overlays for White Text Readability */}
        <div className="absolute inset-0 z-[2] bg-gradient-to-r from-[#14251B]/92 via-[#14251B]/72 to-[#14251B]/40" />
        <div className="absolute inset-0 z-[2] bg-gradient-to-t from-[#14251B]/85 via-transparent to-[#14251B]/45" />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-8 pb-24 sm:px-6 sm:py-16 lg:py-24">
        <div className="max-w-3xl">
          <h1 className="font-serif text-3xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
            <span className="block">We Remove Trees With Care.</span>
            <span className="block">We Grow a Greener Tomorrow.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F5F3EC]/90 sm:mt-6 sm:text-lg">
            Professional tree cutting, safe removal and responsible tree care
            services across Hyderabad.
          </p>

          {/* WhatsApp Book Now & Call CTAs */}
          <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href={BUSINESS_INFO.whatsappPrefillHref(
                "Hello Balaji Tree Cutting Services, I would like to book a tree cutting / removal service in Hyderabad."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-md bg-[#315C3B] px-7 py-4 text-sm font-bold text-white shadow-lg transition-all duration-200 hover:bg-[#315C3B]/90 sm:w-auto"
            >
              <MessageCircle className="h-4 w-4 text-[#D9A441]" aria-hidden="true" />
              <span>Book Now on WhatsApp</span>
            </a>

            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-md border border-white/35 bg-white/10 px-6 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-white hover:bg-white/20 sm:w-auto"
            >
              <Phone className="h-4 w-4 text-[#D9A441]" aria-hidden="true" />
              <span>Call Now: {BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>

          {/* Grounded Service Strip */}
          <div className="mt-10 grid max-w-2xl grid-cols-1 gap-4 border-t border-white/15 pt-6 sm:mt-14 sm:grid-cols-3 sm:pt-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D9A441]">
                Coverage
              </p>
              <p className="mt-1 text-sm font-medium text-white">
                All Hyderabad, Telangana
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D9A441]">
                Properties Served
              </p>
              <p className="mt-1 text-sm font-medium text-white">
                Residential &amp; Commercial
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D9A441]">
                Direct Enquiries
              </p>
              <p className="mt-1 text-sm font-medium text-white">
                Phone, WhatsApp &amp; Site Visits
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
