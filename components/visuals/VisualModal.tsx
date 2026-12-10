// components/visuals/VisualModal.tsx
"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

type Visual = {
  slug: string;
  title: string;
  type: string;
  tags: string[];
  images: { src: string; width: number; height: number }[];
};

export function VisualModal({
  visual,
  onClose,
}: {
  visual: Visual;
  onClose: () => void;
}) {
  const [imgIndex, setImgIndex] = useState(0);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") setImgIndex((i) => Math.max(0, i - 1));
      if (e.key === "ArrowRight")
        setImgIndex((i) => Math.min(visual.images.length - 1, i + 1));
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visual.images.length, onClose]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const hasCarousel = visual.images.length > 1;
  const current = visual.images[imgIndex];

  return (
    <div
      className="fixed inset-0 z-50 bg-off-white/20 backdrop-blur-xl flex items-center justify-center p-4 lg:p-16"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 lg:top-6 lg:right-6 flex items-center justify-center rounded-full border border-white/30 bg-white/45 backdrop-blur-md p-3 text-gs-700 shadow-sm transition-colors hover:bg-white/65 hover:text-night-black cursor-pointer"
        aria-label="Fechar"
      >
        <X size={20} />
      </button>

      <div
        className="flex w-full max-w-6xl flex-col gap-4 overflow-y-auto rounded-xl border border-off-white/20 bg-true-white/50 py-4 shadow backdrop-blur-sm h-[82dvh] lg:overflow-y-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex min-h-0 w-full flex-1 flex-col items-center lg:flex-row">
          <div className="flex min-h-0 w-full flex-1 items-center justify-center px-4 pt-4 lg:h-full lg:px-6 lg:pt-0">
            <Image
              key={current.src}
              src={current.src}
              alt={visual.title}
              width={current.width}
              height={current.height}
              className="h-auto max-h-full w-auto max-w-full rounded-lg object-contain shadow-2xl"
              priority
            />
          </div>

          <div className="flex w-full flex-col gap-6 p-6 pt-2 text-center lg:w-72 lg:shrink-0 lg:p-8 lg:ps-2 lg:text-left">
            <div>
              <h2 className="font-bricolage text-xl font-semibold">
                {visual.title}
              </h2>
              <p className="text-sm text-gs-700">{visual.type}</p>
            </div>

            {visual.tags.length > 0 && (
              <div className="flex flex-col gap-2 items-center lg:items-start">
                <p className="text-gs-600 text-sm uppercase">tags:</p>
                <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                  {visual.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-gs-800 rounded-full px-3 py-1.5 text-gs-100"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {hasCarousel && (
          <div className="flex items-center justify-center gap-4 px-4">
            <button
              onClick={() => setImgIndex((i) => Math.max(0, i - 1))}
              disabled={imgIndex === 0}
              className="px-3 py-2 rounded-full border border-white/30 bg-white/45 backdrop-blur-md shadow-sm hover:bg-white/65 disabled:opacity-30 transition-colors cursor-pointer text-gs-700"
              aria-label="Imagem anterior"
            >
              <ChevronLeft size={16} />
            </button>

            <div className="flex gap-1.5">
              {visual.images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setImgIndex(i)}
                  className={`h-1.5 rounded-full transition-all  ${
                    i === imgIndex ? "w-10 bg-green-700" : "w-1.5 bg-gs-500"
                  }`}
                  aria-label={`Imagem ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() =>
                setImgIndex((i) => Math.min(visual.images.length - 1, i + 1))
              }
              disabled={imgIndex === visual.images.length - 1}
              className="px-3 py-2 rounded-full border border-white/30 bg-white/45 backdrop-blur-md shadow-sm hover:bg-white/65 disabled:opacity-30 transition-colors cursor-pointer text-gs-700"
              aria-label="Próxima imagem"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
