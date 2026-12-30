"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { CaseStudy } from "@/types/content";

type GalleryView = "desktop" | "mobile";

type ProjectGalleryProps = Pick<
  CaseStudy,
  "platform" | "gallery" | "mobileGallery"
> & {
  title: string;
};

export function ProjectGallery({
  title,
  platform,
  gallery = [],
  mobileGallery = [],
}: ProjectGalleryProps) {
  const hasResponsiveGallery = platform === "web" && mobileGallery.length > 0;
  const [activeView, setActiveView] = useState<GalleryView>(
    platform === "web" && gallery.length === 0 && mobileGallery.length > 0
      ? "mobile"
      : "desktop",
  );
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lightboxRef = useRef<HTMLElement>(null);
  const lightboxOpenerRef = useRef<HTMLElement | null>(null);
  const images =
    platform === "mobile"
      ? gallery
      : activeView === "mobile" && hasResponsiveGallery
        ? mobileGallery
        : gallery;
  const selectedImage = images[selectedIndex];
  const lightboxImage =
    lightboxIndex === null ? undefined : images[lightboxIndex];
  const lightboxImageNumber =
    lightboxIndex === null ? selectedIndex + 1 : lightboxIndex + 1;
  const isPhoneFrame = platform === "mobile" || activeView === "mobile";

  useEffect(() => {
    if (lightboxIndex === null) {
      return;
    }

    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setLightboxIndex(null);
      } else if (event.key === "Tab") {
        const buttons =
          lightboxRef.current?.querySelectorAll<HTMLButtonElement>(
            "button:not([disabled])",
          );
        const firstButton = buttons?.item(0);
        const lastButton = buttons?.item((buttons.length ?? 1) - 1);

        if (
          buttons &&
          buttons.length > 0 &&
          ((event.shiftKey &&
            (document.activeElement === firstButton ||
              !lightboxRef.current?.contains(document.activeElement))) ||
            (!event.shiftKey &&
              (document.activeElement === lastButton ||
                !lightboxRef.current?.contains(document.activeElement))))
        ) {
          event.preventDefault();
          (event.shiftKey ? lastButton : firstButton)?.focus();
        }
      } else if (event.key === "ArrowRight") {
        setLightboxIndex((current) =>
          current === null ? null : (current + 1) % images.length,
        );
        setSelectedIndex((current) => (current + 1) % images.length);
      } else if (event.key === "ArrowLeft") {
        setLightboxIndex((current) =>
          current === null
            ? null
            : (current - 1 + images.length) % images.length,
        );
        setSelectedIndex(
          (current) => (current - 1 + images.length) % images.length,
        );
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [images.length, lightboxIndex]);

  useEffect(() => {
    if (lightboxIndex === null) {
      lightboxOpenerRef.current?.focus();
    }
  }, [lightboxIndex]);

  if (images.length === 0) {
    return null;
  }

  function openLightbox() {
    lightboxOpenerRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setLightboxIndex(selectedIndex);
  }

  function changeView(view: GalleryView) {
    setActiveView(view);
    setSelectedIndex(0);
    setLightboxIndex(null);
  }

  function changeLightboxImage(direction: -1 | 1) {
    const nextIndex =
      (selectedIndex + direction + images.length) % images.length;
    setSelectedIndex(nextIndex);
    setLightboxIndex(nextIndex);
  }

  return (
    <section aria-label={`${title} project gallery`} className="py-8">
      {hasResponsiveGallery ? (
        <div
          aria-label="Choose gallery view"
          className="mb-6 flex flex-wrap gap-3"
          role="group"
        >
          <button
            aria-pressed={activeView === "desktop"}
            className={`pill-button-compact border ${
              activeView === "desktop"
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background text-foreground hover:bg-muted"
            }`}
            disabled={gallery.length === 0}
            onClick={() => changeView("desktop")}
            type="button"
          >
            Desktop Views
          </button>
          <button
            aria-pressed={activeView === "mobile"}
            className={`pill-button-compact border ${
              activeView === "mobile"
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background text-foreground hover:bg-muted"
            }`}
            onClick={() => changeView("mobile")}
            type="button"
          >
            Mobile Responsive Views
          </button>
        </div>
      ) : null}

      {isPhoneFrame ? (
        <div className="mx-auto w-full max-w-xs rounded-[2.75rem] border-[10px] border-zinc-950 bg-zinc-950 p-1 shadow-2xl">
          <div className="relative aspect-[9/19] overflow-hidden rounded-[2rem] bg-background">
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-zinc-950"
            />
            <button
              aria-label={`Open ${title} screenshot ${selectedIndex + 1} full screen`}
              className="absolute inset-0 block cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-primary"
              onClick={openLightbox}
              type="button"
            >
              <Image
                alt={`${title} mobile screenshot ${selectedIndex + 1}`}
                className="object-contain"
                fill
                preload
                sizes="(max-width: 480px) 85vw, 320px"
                src={selectedImage}
              />
            </button>
          </div>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-xl">
          <div
            aria-hidden="true"
            className="flex items-center gap-2 border-b border-border bg-muted px-4 py-3"
          >
            <span className="size-2.5 rounded-full bg-red-400" />
            <span className="size-2.5 rounded-full bg-yellow-400" />
            <span className="size-2.5 rounded-full bg-green-400" />
            <span className="ml-3 h-6 flex-1 rounded-md bg-background" />
          </div>
          <div className="relative aspect-video bg-background">
            <button
              aria-label={`Open ${title} screenshot ${selectedIndex + 1} full screen`}
              className="absolute inset-0 block cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-primary"
              onClick={openLightbox}
              type="button"
            >
              <Image
                alt={`${title} desktop screenshot ${selectedIndex + 1}`}
                className="object-contain"
                fill
                preload
                sizes="(max-width: 768px) 100vw, 1152px"
                src={selectedImage}
              />
            </button>
          </div>
        </div>
      )}

      {images.length > 1 ? (
        <ul
          aria-label={`${title} screenshots`}
          className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6"
        >
          {images.map((image, index) => (
            <li key={image}>
              <button
                aria-label={`Show screenshot ${index + 1}`}
                aria-pressed={selectedIndex === index}
                className={`relative block w-full overflow-hidden rounded-lg border bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  isPhoneFrame ? "aspect-[9/16]" : "aspect-video"
                } ${
                  selectedIndex === index
                    ? "border-primary ring-2 ring-primary"
                    : "border-border"
                }`}
                onClick={() => setSelectedIndex(index)}
                type="button"
              >
                <Image
                  alt=""
                  className="object-cover"
                  fill
                  sizes="(max-width: 640px) 33vw, 180px"
                  src={image}
                />
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      {lightboxImage ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <section
            aria-label={`${title} screenshot viewer`}
            aria-modal="true"
            className="relative flex h-full w-full items-center justify-center"
            onClick={(event) => event.stopPropagation()}
            ref={lightboxRef}
            role="dialog"
          >
            <button
              aria-label="Close full-screen image"
              className="absolute right-0 top-0 z-10 rounded-full bg-white/10 px-4 py-3 text-sm font-medium text-white hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              onClick={() => setLightboxIndex(null)}
              ref={closeButtonRef}
              type="button"
            >
              Close
            </button>
            {images.length > 1 ? (
              <>
                <button
                  aria-label="Previous screenshot"
                  className="absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 px-4 py-3 text-2xl text-white hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  onClick={() => changeLightboxImage(-1)}
                  type="button"
                >
                  <span aria-hidden="true">‹</span>
                </button>
                <button
                  aria-label="Next screenshot"
                  className="absolute right-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 px-4 py-3 text-2xl text-white hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  onClick={() => changeLightboxImage(1)}
                  type="button"
                >
                  <span aria-hidden="true">›</span>
                </button>
              </>
            ) : null}
            <div className="relative h-full w-full">
              <Image
                alt={`${title} screenshot ${lightboxImageNumber}`}
                className="object-contain"
                fill
                sizes="100vw"
                src={lightboxImage}
              />
            </div>
          </section>
        </div>
      ) : null}
    </section>
  );
}
