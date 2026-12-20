import Image from "next/image";
import { SHOW_DRAFT } from "@/lib/draft";

// Case sans photo : « Photo » en brouillon, logo discret en production.
export function PhotoFallback({ label = "Photo" }: { label?: string }) {
  if (SHOW_DRAFT) return <span className="photo-placeholder">{label}</span>;
  return (
    <span className="photo-fallback" aria-hidden="true">
      <Image src="/icone-nuevoo.svg" alt="" width={56} height={56} unoptimized />
    </span>
  );
}
