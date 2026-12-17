"use client";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, type Variants } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { featuredProjects } from "@/lib/content-order";
import { LinkButton } from "../ui/LinkButton";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const card: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function ProjectsPreview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });

  const projects = featuredProjects.slice(0, 3);

  return (
    <Section
      id="projects"
      className="justify-center bg-linear-to-b to-off-white/50"
    >
      <div className="flex flex-wrap items-center justify-between">
        <div className="font-bricolage flex flex-col gap-2">
          <h2 className="font-bricolage text-4xl md:text-5xl font-bold capitalize">/projetos</h2>
          <p className="text-gs-400 hover:text-gs-600 flex items-center gap-2 w-fit">
            <span>↳</span> uma coleção de produtos, identidades e experiências
            digitais construídas a partir de pesquisa, sistemas e execução
            cuidadosa.
          </p>
        </div>
        <LinkButton text="ver todos os projetos" href="/projects" />
      </div>

      <motion.div
        ref={ref}
        variants={container}
        initial="hidden"
        animate={isInView ? "show" : "hidden"}
        className="grid gap-4 md:grid-cols-3"
      >
        {projects.map((project) => (
          <motion.article key={project.slug} variants={card}>
            <Link
              href={`/projects/${project.slug}`}
              className="group flex h-full flex-col gap-4"
            >
              <div className="relative aspect-4/3 w-full overflow-hidden rounded-xl bg-white/40">
                <Image
                  src={project.cover.src}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-night-black/80 to-transparent p-5 pt-16">
                  <h3 className="font-bricolage text-2xl font-bold text-off-white">
                    {project.title}
                  </h3>
                </div>
              </div>
              <p className="text-sm text-gs-600 line-clamp-3">
                {project.description}
              </p>
              <span className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-night-black transition-colors group-hover:text-green-700 w-full justify-end">
                ver projeto
                <ArrowUpRight size={14} />
              </span>
            </Link>
          </motion.article>
        ))}
      </motion.div>
    </Section>
  );
}
