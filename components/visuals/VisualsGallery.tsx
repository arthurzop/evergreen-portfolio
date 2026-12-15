"use client";

import { useState } from "react";
import Image from "next/image";
import { orderedVisuals } from "@/lib/content-order";
import { VisualModal } from "@/components/visuals/VisualModal";

export function VisualsGallery() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  const openIndex = orderedVisuals.findIndex((v) => v.slug === openSlug);
  const openVisual = openIndex >= 0 ? orderedVisuals[openIndex] : null;

  return (
    <>
      <div className="columns-1 sm:columns-2 lg:columns-4 gap-4">
        {orderedVisuals.map((visual) => (
          <button
            key={visual.slug}
            onClick={() => setOpenSlug(visual.slug)}
            className="block w-full mb-4 break-inside-avoid group cursor-pointer"
          >
            <Image
              src={visual.images[0].src}
              alt={visual.title}
              width={visual.images[0].width}
              height={visual.images[0].height}
              className="w-full h-auto rounded-xl transition-transform group-hover:scale-[1.02]"
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            />
          </button>
        ))}
      </div>

      {openVisual && (
        <VisualModal
          key={openVisual.slug}
          visual={openVisual}
          onClose={() => setOpenSlug(null)}
        />
      )}
    </>
  );
}
