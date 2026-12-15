// components/visuals/VisualModal.tsx
"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { X, ArrowLeft, ArrowRight } from "lucide-react";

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
      className="fixed inset-0 z-50 flex items-center justify-center bg-off-white/20 p-4 backdrop-blur-xl lg:p-12"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 lg:top-6 lg:right-6 flex items-center justify-center rounded-full border border-white/30 bg-white/45 p-3 text-gs-700 shadow-sm backdrop-blur-md transition-colors hover:bg-white/65 hover:text-night-black cursor-pointer"
        aria-label="Fechar"
      >
        <X size={18} />
      </button>

      <div
        className="flex h-[82dvh] w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-off-white/20 bg-true-white/50 shadow backdrop-blur-sm lg:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative min-h-0 flex-1 p-4 lg:p-8">
          <div className="relative h-full w-full">
            <Image
              key={current.src}
              src={current.src}
              alt={visual.title}
              fill
              className="object-contain"
              sizes="(min-width: 1024px) 70vw, 100vw"
              priority
            />
          </div>
        </div>

        <div className="flex min-h-0 w-full flex-col gap-4 overflow-y-auto border-t border-white/40 p-6 lg:w-80 lg:shrink-0 lg:border-t-0 lg:border-l lg:p-8">
          <div className="flex flex-col gap-2 border-b border-gs-200 pb-4">
            {hasCarousel && (
              <span className="font-bricolage text-sm text-gs-500">
                <span className="font-bricolage text-sm text-gs-600">
                  {String(imgIndex + 1).padStart(2, "0")}{" "}
                </span>
                <span className="font-bricolage text-sm text-gs-700">
                  / {String(visual.images.length).padStart(2, "0")}
                </span>
              </span>
            )}
            <h2 className="font-bricolage text-2xl font-bold">
              {visual.title}
            </h2>
            <p className="text-sm text-gs-600">{visual.type}</p>
          </div>

          {visual.tags.length > 0 && (
            <div className="flex gap-3 flex-col">
              <span className="text-sm text-gs-600">Tags:</span>
              <div className="flex flex-wrap gap-2">
                {visual.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full px-3 py-1 text-xs text-gs-700 bg-white/50"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {hasCarousel && (
            <div className="mt-auto flex items-center justify-between gap-4 pt-2">
              <div className="flex gap-1.5">
                {visual.images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setImgIndex(i)}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      i === imgIndex ? "w-8 bg-green-700" : "w-1.5 bg-gs-400"
                    }`}
                    aria-label={`Imagem ${i + 1}`}
                  />
                ))}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setImgIndex((i) => Math.max(0, i - 1))}
                  disabled={imgIndex === 0}
                  className="flex items-center justify-center rounded-full border border-gs-300 p-2 text-gs-700 transition-colors hover:border-gs-700 hover:text-night-black disabled:opacity-30 cursor-pointer"
                  aria-label="Imagem anterior"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  onClick={() =>
                    setImgIndex((i) =>
                      Math.min(visual.images.length - 1, i + 1),
                    )
                  }
                  disabled={imgIndex === visual.images.length - 1}
                  className="flex items-center justify-center rounded-full border border-gs-300 p-2 text-gs-700 transition-colors hover:border-gs-700 hover:text-night-black disabled:opacity-30 cursor-pointer"
                  aria-label="Próxima imagem"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
