import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { BackLink } from "@/components/ui/BackLink";
import { orderedProjects } from "@/lib/content-order";

export const metadata: Metadata = {
  title: "Projetos — Artur Medeiros",
  description:
    "Uma coleção de produtos, identidades e experiências digitais construídas a partir de pesquisa, sistemas e execução cuidadosa.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Projetos — Artur Medeiros",
    description:
      "Uma coleção de produtos, identidades e experiências digitais construídas a partir de pesquisa, sistemas e execução cuidadosa.",
    url: "/projects",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Projetos — Artur Medeiros",
    description:
      "Uma coleção de produtos, identidades e experiências digitais construídas a partir de pesquisa, sistemas e execução cuidadosa.",
  },
};

export default function ProjectsIndexPage() {
  return (
    <main className="px-4 md:px-24 2xl:px-64 pt-16 md:pt-32 pb-16 flex flex-col gap-12 font-geist bg-off-white/50 min-h-screen">
      <div className="lg:fixed inset-x-4 md:inset-x-16 2xl:inset-x-64 top-8 z-20 mx-2">
        <BackLink href="/" label="home" />
      </div>
      <div className="font-bricolage flex flex-col gap-2">
        <h1 className="font-bricolage text-4xl md:text-5xl font-bold capitalize">/projetos</h1>

        <p className="text-gs-400 flex items-center gap-2 w-fit">
          <span>↳</span>
          uma coleção de produtos, identidades e experiências digitais
          construídas a partir de pesquisa, sistemas e execução cuidadosa.
        </p>
      </div>

      <div className="flex flex-col lg:grid grid-cols-2 gap-x-6 gap-y-6  md:gap-y-12">
        {orderedProjects.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="group block"
          >
            <div className="relative aspect-video rounded-xl overflow-hidden mb-4">
              <Image
                src={project.cover.src}
                alt={project.title}
                fill
                className="object-cover transition-transform group-hover:scale-[1.02]"
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              />
            </div>

            <div className="flex justify-between items-end">
              <div className="flex flex-col">
                <h3 className="font-semibold text-xl font-bricolage">
                  {project.title}
                </h3>

                <p className="text-sm text-gs-500">
                  {project.category.join(" · ")}
                </p>
              </div>

              <span className="inline-flex items-center gap-1 text-sm text-gs-700 group-hover:text-green-700 transition-colors">
                ver <ArrowUpRight size={14} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
