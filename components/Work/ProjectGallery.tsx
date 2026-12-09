"use client";

import { useState } from "react";
import Image from "next/image";
import type { ProjectImage } from "@/const/works";

export default function ProjectGallery({
  images,
  cover,
  portrait,
}: {
  images: ProjectImage[];
  cover: string;
  portrait: boolean;
}) {
  const [selected, setSelected] = useState(0);
  const current = images[selected];
  const isPortraitImage = current.height > current.width;

  return (
    <figure aria-label="Project images" className="mt-8">
      <div
        className={`relative overflow-hidden rounded-xl border border-border bg-background-light ${portrait ? "aspect-square sm:aspect-video" : "aspect-[16/10] sm:aspect-video"}`}
      >
        <Image
          key={current.src}
          src={selected === 0 ? cover : current.src}
          alt={current.alt}
          fill
          preload={selected === 0}
          loading={selected === 0 ? undefined : "eager"}
          className="object-contain"
          sizes={
            isPortraitImage
              ? "(min-width: 640px) 270px, 45vw"
              : "(min-width: 1152px) 1072px, (min-width: 640px) calc(100vw - 80px), calc(100vw - 40px)"
          }
        />
      </div>
      {images.length > 1 && (
        <ul
          aria-label="Choose a project image"
          className="mt-3 flex flex-wrap gap-2"
        >
          {images.map((image, index) => (
            <li key={image.src}>
              <button
                type="button"
                aria-label={`View image ${index + 1}: ${image.alt}`}
                aria-pressed={index === selected}
                onClick={() => setSelected(index)}
                className="relative block h-12 w-16 cursor-pointer overflow-hidden rounded-md border-2 border-border bg-background-light hover:border-secondary aria-pressed:border-primary-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary sm:h-14 sm:w-20"
              >
                <Image
                  src={image.src}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 80px, 64px"
                  className="object-contain"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
      <figcaption
        aria-live="polite"
        aria-atomic="true"
        className="mt-3 flex gap-3 text-sm text-foreground-muted"
      >
        {images.length > 1 && (
          <span className="shrink-0 tabular-nums text-secondary">
            {selected + 1} / {images.length}
          </span>
        )}
        {current.alt}
      </figcaption>
    </figure>
  );
}
