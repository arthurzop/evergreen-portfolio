import type { Metadata } from "next";
import { BackLink } from "@/components/ui/BackLink";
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
    <main className="px-4 md:px-24 2xl:px-64 pt-16 md:pt-32 pb-16 flex flex-col gap-12 font-geist bg-off-white/50 min-h-screen">
      <div className="lg:fixed inset-x-4 md:inset-x-16 2xl:inset-x-64 top-8 z-20 mx-2">
        <BackLink href="/" label="home" />
      </div>
      <div className="font-bricolage flex flex-col gap-2">
        <h1 className="font-bricolage text-4xl md:text-5xl font-bold capitalize">/visuals</h1>
        <p className="text-gs-400 flex items-center gap-2 w-fit">
          <span>↳</span> peças gráficas soltas: social media, email marketing,
          design gráfico, etc.
        </p>
      </div>

      <VisualsGallery />
    </main>
  );
}
