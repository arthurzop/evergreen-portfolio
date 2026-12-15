"use client";
import { SpyNav } from "@/components/layout/SpyNav";
import { RegisterToc } from "@/components/layout/RegisterToc";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { Hero } from "@/components/home-sections/Hero";
import { Featured } from "@/components/home-sections/Featured";
import { ProjectsPreview } from "@/components/home-sections/ProjectsPreview";
import { WritingPreview } from "@/components/home-sections/WritingPreview";
import { VisualsPreview } from "@/components/home-sections/VisualsPreview";
import { AboutPreview } from "@/components/home-sections/AboutSection";

const homeToc = [
  { id: "hero", label: "Intro" },
  { id: "featured", label: "Em Destaque" },
  { id: "projects", label: "Projetos" },
  { id: "writing", label: "Escrita" },
  { id: "visuals", label: "Visuals" },
  { id: "about", label: "Sobre Mim" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "Artur Medeiros",
      url: "https://www.arturmedeiros.com.br",
      description:
        "UI & Product Designer de São Paulo. Um arquivo evergreen de projetos, escritos e experimentos.",
      inLanguage: "pt-BR",
      author: { "@id": "https://www.arturmedeiros.com.br/#person" },
    },
    {
      "@type": "Person",
      "@id": "https://www.arturmedeiros.com.br/#person",
      name: "Artur Medeiros",
      url: "https://www.arturmedeiros.com.br",
      jobTitle: "UI & Product Designer",
      homeLocation: { "@type": "Place", name: "São Paulo, Brasil" },
      sameAs: [
        "https://linkedin.com/in/arthurzop",
        "https://substack.com/@arthurzop",
        "https://github.com/arthurzop",
        "https://instagram.com/arthurzop",
      ],
    },
  ],
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <RegisterToc items={homeToc} />
      <ScrollProgress />
      <SpyNav />
      <Hero />
      <Featured />
      <ProjectsPreview />
      <WritingPreview />
      <VisualsPreview />
      <AboutPreview />
    </main>
  );
}
