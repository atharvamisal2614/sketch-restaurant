"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

type Img = { src: string; alt: string };

export default function BanquetGallery({ images }: { images: Img[] }) {
  const [active, setActive] = useState<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (d: number) => setActive((i) => (i === null ? i : (i + d + images.length) % images.length)),
    [images.length]
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close, step]);

  return (
    <>
      <div className="columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4">
        {images.map((img, i) => (
          <button
            key={img.src}
            onClick={() => setActive(i)}
            className="group relative mb-3 block w-full overflow-hidden rounded-xl sm:mb-4"
            aria-label={`Open photo: ${img.alt}`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              width={900}
              height={1200}
              sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw"
              className={`w-full object-cover transition duration-700 group-hover:scale-105 ${i % 3 === 1 ? "aspect-[3/4]" : "aspect-[4/5]"}`}
            />
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent opacity-0 transition group-hover:opacity-100" />
          </button>
        ))}
      </div>

      {active !== null && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 p-4" onClick={close} role="dialog" aria-modal="true">
          <button onClick={close} className="absolute right-5 top-5 text-3xl text-cream/80 hover:text-gold" aria-label="Close">×</button>
          <button
            onClick={(e) => { e.stopPropagation(); step(-1); }}
            className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full border border-line px-4 py-3 text-cream hover:text-gold sm:left-6"
            aria-label="Previous"
          >‹</button>
          <div className="relative h-[85vh] w-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
            <Image src={images[active].src} alt={images[active].alt} fill sizes="90vw" className="object-contain" />
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); step(1); }}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full border border-line px-4 py-3 text-cream hover:text-gold sm:right-6"
            aria-label="Next"
          >›</button>
          <p className="absolute bottom-5 left-0 right-0 text-center text-sm text-cream/70">
            {images[active].alt} · {active + 1}/{images.length}
          </p>
        </div>
      )}
    </>
  );
}
