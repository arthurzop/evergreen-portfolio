import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projects } from "#site/content";
import { orderedProjects } from "@/lib/content-order";
import { RegisterToc } from "@/components/layout/RegisterToc";
import { MdxContent } from "@/components/project/MdxContent";
import { ProjectHeader } from "@/components/project/ProjectHeader";
import { ProjectLinksBar } from "@/components/project/ProjectLinkBar";
import { ProjectNav } from "@/components/project/ProjectNav";
import SpyNav from "@/components/layout/SpyNav";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: `${project.title} — Artur Medeiros`,
    description: project.description,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: project.title,
      description: project.description,
      url: `/projects/${project.slug}`,
      type: "article",
      images: [
        {
          url: project.cover.src,
          width: project.cover.width,
          height: project.cover.height,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      images: [project.cover.src],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = orderedProjects.findIndex((p) => p.slug === slug);
  const project = orderedProjects[index];
  if (!project) notFound();

  const prev = orderedProjects[index - 1];
  const next = orderedProjects[index + 1];
  const toc = project.toc.map((h) => ({ id: h.id, label: h.label }));

  return (
    <article className="px-4 md:px-24 2xl:px-64 pt-32 pb-8 flex flex-col gap-16 font-geist mx-auto w-full bg-off-white/50">
      <SpyNav />
      <RegisterToc items={toc} />
      <ProjectNav
        prev={prev}
        next={next}
        fixed
        basePath="/projects"
        backLabel="Todos os Projetos"
      />
      <div className="flex flex-col px-4 rounded-2xl gap-2">
        <ProjectHeader project={project} />
        <div className="article prose prose-neutral max-w-none prose-h2:font-bricolage prose-h2:text-3xl prose-h2:font-bold prose-h2:mt-16 prose-h2:mb-4 prose-h3:font-bricolage prose-h3:text-xl prose-h3:font-semibold prose-h3:mt-8 prose-p:text-gray-600 prose-p:leading-relaxed prose-strong:text-black text-justify prose-img:mx-auto prose-img:max-w-full prose-img:h-auto prose-img:w-auto">
          <MdxContent code={project.body} />
        </div>
        <ProjectLinksBar links={project.links} />
      </div>
      <ProjectNav prev={prev} next={next} />
    </article>
  );
}
