"use client";

import Image from "next/image";
import { skipOptimization } from "@/lib/image";
import { useRef, useState } from "react";
import { PhotoFallback } from "@/components/PhotoFallback";

type Props = {
  images: string[];
  alt: string;
};

// Photos de la page produit : grande photo, flèches, glisser du doigt sur
// mobile et vignettes cliquables (jusqu'à 10 photos, gérées dans FidélityApp).
export function ProductGallery({ images, alt }: Props) {
  const [index, setIndex] = useState(0);
  const touchStart = useRef<number | null>(null);
  const count = images.length;

  if (count === 0) {
    return (
      <div className="product-page__media">
        <PhotoFallback />
      </div>
    );
  }

  const current = Math.min(index, count - 1);
  const go = (delta: number) => setIndex((current + delta + count) % count);

  return (
    <div className="product-gallery">
      <div
        className="product-page__media"
        onTouchStart={(e) => {
          touchStart.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          const start = touchStart.current;
          touchStart.current = null;
          const end = e.changedTouches[0]?.clientX;
          if (start === null || end === undefined || count < 2) return;
          if (Math.abs(end - start) > 40) go(end < start ? 1 : -1);
        }}
      >
        <Image
          key={images[current]}
          src={images[current]}
          alt={count > 1 ? `${alt} (photo ${current + 1} sur ${count})` : alt}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          priority={current === 0}
          unoptimized={skipOptimization(images[current])}
        />
        {count > 1 && (
          <>
            <button type="button" className="product-gallery__nav product-gallery__nav--prev" onClick={() => go(-1)} aria-label="Photo précédente">
              ‹
            </button>
            <button type="button" className="product-gallery__nav product-gallery__nav--next" onClick={() => go(1)} aria-label="Photo suivante">
              ›
            </button>
            <span className="product-gallery__count" aria-hidden="true">
              {current + 1} / {count}
            </span>
          </>
        )}
      </div>

      {count > 1 && (
        <ul className="product-gallery__thumbs" aria-label="Toutes les photos">
          {images.map((src, i) => (
            <li key={src}>
              <button
                type="button"
                className={`product-gallery__thumb${i === current ? " is-active" : ""}`}
                onClick={() => setIndex(i)}
                aria-label={`Voir la photo ${i + 1}`}
                aria-current={i === current ? "true" : undefined}
              >
                <Image src={src} alt="" fill sizes="72px" unoptimized={skipOptimization(src)} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
