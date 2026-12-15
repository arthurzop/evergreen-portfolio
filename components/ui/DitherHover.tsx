"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const BAYER_4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const DARK = [20, 83, 45];
const LIGHT = [248, 249, 250];
const SPOT_RADIUS = 200;
const DITHER_CELL = 2;

function drawDither(canvas: HTMLCanvasElement, img: HTMLImageElement) {
  const width = Math.max(1, Math.round(canvas.clientWidth / DITHER_CELL));
  const height = Math.max(1, Math.round(canvas.clientHeight / DITHER_CELL));
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  const offscreen = document.createElement("canvas");
  offscreen.width = width;
  offscreen.height = height;
  const octx = offscreen.getContext("2d");
  if (!ctx || !octx) return;

  const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight);
  const dw = img.naturalWidth * scale;
  const dh = img.naturalHeight * scale;
  octx.drawImage(img, (width - dw) / 2, (height - dh) / 2, dw, dh);

  const { data } = octx.getImageData(0, 0, width, height);
  const out = ctx.createImageData(width, height);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const luminance =
        (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
      const threshold = (BAYER_4[(y % 4) * 4 + (x % 4)] + 0.5) / 16;
      const color = luminance > threshold ? LIGHT : DARK;
      out.data[i] = color[0];
      out.data[i + 1] = color[1];
      out.data[i + 2] = color[2];
      out.data[i + 3] = 255;
    }
  }

  ctx.putImageData(out, 0, 0);
}

export function DitherHover({
  src,
  alt,
  sizes,
  className = "",
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const img = new window.Image();
    img.src = src;
    img.onload = () => {
      imageRef.current = img;
    };
  }, [src]);

  function handleEnter(e: React.MouseEvent) {
    const canvas = canvasRef.current;
    const img = imageRef.current;
    if (canvas && img) drawDither(canvas, img);
    updateSpot(e);
    setActive(true);
  }

  function updateSpot(e: React.MouseEvent) {
    const root = rootRef.current;
    if (!root) return;
    const rect = root.getBoundingClientRect();
    root.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    root.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  }

  const spotMask = `radial-gradient(circle ${SPOT_RADIUS}px at var(--spot-x, 50%) var(--spot-y, 50%), #000 55%, transparent 100%)`;

  return (
    <div
      ref={rootRef}
      className={`group relative overflow-hidden rounded-xl ${className}`}
      onMouseEnter={handleEnter}
      onMouseMove={updateSpot}
      onMouseLeave={() => setActive(false)}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover transition-transform duration-500"
        sizes={sizes}
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-300 ${
          active ? "opacity-100" : "opacity-0"
        }`}
        style={{
          imageRendering: "pixelated",
          maskImage: spotMask,
          WebkitMaskImage: spotMask,
        }}
      />
    </div>
  );
}
