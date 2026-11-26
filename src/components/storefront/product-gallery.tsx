"use client";

import { useState } from "react";

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [activeImage, setActiveImage] = useState(images[0]);

  return (
    <div className="min-w-0">
      <div className="grid min-h-[340px] place-items-center overflow-hidden rounded-2xl border border-[#e8ebee] bg-white p-0 sm:min-h-[500px]">
        <img src={activeImage} alt={name} className="max-h-[440px] w-full object-contain" />
      </div>
      {images.length > 1 && (
        <div className="mt-4 grid auto-cols-[calc((100%-2rem)/5)] grid-flow-col gap-2 overflow-x-auto sm:gap-3">
          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setActiveImage(image)}
              aria-label={`View ${name} image ${index + 1}`}
              aria-pressed={activeImage === image}
              className={`grid aspect-square place-items-center overflow-hidden rounded-xl border bg-white p-2 transition ${activeImage === image ? "border-primary ring-2 ring-primary/15" : "border-[#e8ebee] hover:border-primary/50"}`}
            >
              <img src={image} alt="" loading="lazy" className="size-full object-contain" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
