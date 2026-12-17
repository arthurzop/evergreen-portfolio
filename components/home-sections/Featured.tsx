"use client";
import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Section } from "@/components/layout/Section";
import { LinkButton } from "@/components/ui/LinkButton";
import Image from "next/image";
import cover from "@/content/projects/the-thirteen/cover.png";

const stats = [
  {
    label: "Meu Papel",
    value: "Design de produto, design visual, desenvolvimento web",
  },
  {
    label: "Tipo de Projeto",
    value: "Pessoal",
  },
  {
    label: "Habilidades",
    value: "Arquitetura da Informação, Sistemas Visuais",
  },
  {
    label: "Tecnologias",
    value: "Next.js, React, Tailwind",
  },
];

export function Featured() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <Section id="featured">
      <div className="flex flex-col gap-4 lg:gap-8 bg-white/35 backdrop-blur-md p-5 md:p-8 rounded-2xl border border-white/30 shadow-sm">
        <div className="font-bricolage flex flex-col gap-2">
          <p className="text-gs-500 uppercase tracking-wider text-sm">
            Em destaque:
          </p>
          <h2 className="font-bricolage text-4xl md:text-5xl font-bold capitalize">the thirteen</h2>
          <p className="text-gs-400 hover:text-gs-600 flex items-center gap-2 w-fit">
            <span>↳</span> um arquivo visual curado para referências de design.
          </p>
        </div>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col xl:grid grid-cols-[1.4fr_1fr] gap-12 items-start h-auto "
        >
          <Image
            alt="Capa de The Thirteen"
            src={cover}
            className="aspect-video w-full h-auto bg-neutral-900 rounded-xl"
          />

          <div className="flex flex-col gap-6 h-full justify-between">
            <div>
              <h3 className="font-semibold mb-2 text-3xl font-bricolage first-letter:capitalize">
                sobre o projeto
              </h3>
              <p className="text-justify md:text-left text-gs-700 leading-relaxed">
                The Thirteen é um arquivo pessoal criado a partir da ideia de
                que boas referências merecem mais do que um bookmark. O projeto
                reúne identidades visuais, interfaces, tipografia, trabalhos
                editoriais e outras referências em um sistema estruturado para
                exploração e curadoria contínua. O projeto investiga como uma
                coleção pessoal pode se transformar em uma ferramenta de design,
                organizando referências dispersas em uma linguagem visual que
                pode ser revisitada, expandida e conectada ao longo do tempo.
              </p>
            </div>

            <div className="hidden md:grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-xs text-gs-500 uppercase tracking-wider">
                    {stat.label}
                  </p>
                  <p className=" font-semibold">{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="w-full flex justify-end">
              <LinkButton
                text="ver projeto completo"
                href="/projects/the-thirteen"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
