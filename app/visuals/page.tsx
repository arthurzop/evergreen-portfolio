import type { Metadata } from "next";
import { VisualsGallery } from "@/components/visuals/VisualsGallery";

export const metadata: Metadata = {
  title: "Visuals — Artur Medeiros",
  description:
    "Peças gráficas soltas: social media, email marketing, design gráfico e outros estudos visuais.",
  alternates: {
    canonical: "/visuals",
  },
  openGraph: {
    title: "Visuals — Artur Medeiros",
    description:
      "Peças gráficas soltas: social media, email marketing, design gráfico e outros estudos visuais.",
    url: "/visuals",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Visuals — Artur Medeiros",
    description:
      "Peças gráficas soltas: social media, email marketing, design gráfico e outros estudos visuais.",
  },
};

export default function VisualsPage() {
  return (
    <main className="px-4 md:px-24 2xl:px-64 py-24 flex flex-col gap-12 font-geist bg-off-white/50 min-h-screen">
      <div className="font-bricolage flex flex-col gap-2">
        <h1 className="text-6xl font-bold capitalize">/visuals</h1>
        <p className="text-gs-400 flex items-center gap-2 w-fit">
          <span>↳</span> peças gráficas soltas: social media, email marketing,
          design gráfico, etc.
        </p>
      </div>

      <VisualsGallery />
    </main>
  );
}
