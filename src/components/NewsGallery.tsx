"use client";

import Image from "next/image";
import { skipOptimization } from "@/lib/image";
import { useRef, useState } from "react";

// Photos d'une actualité (jusqu'à 10, gérées dans FidelityApp) : flèches,
// glisser du doigt sur mobile et points pour savoir où l'on en est.
export function NewsGallery({ images, title }: { images: string[]; title: string }) {
  const [index, setIndex] = useState(0);
  const touchStart = useRef<number | null>(null);
  const count = images.length;
  if (count === 0) return null;

  const current = Math.min(index, count - 1);
  const go = (delta: number) => setIndex((current + delta + count) % count);

  return (
    <div
      className="news-item__media news-gallery"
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
        alt={count > 1 ? `${title} (photo ${current + 1} sur ${count})` : ""}
        fill
        sizes="(min-width: 768px) 320px, 100vw"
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
          <div className="news-gallery__dots" aria-hidden="true">
            {images.map((src, i) => (
              <span key={src} className={i === current ? "is-active" : undefined} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
