"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { Copy, Check } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { LinkButton } from "../ui/LinkButton";
import artur from "@/public/artur.jpeg";
import { DitherHover } from "@/components/ui/DitherHover";

const links = [
  { label: "instagram", href: "https://instagram.com/arthurzop" },
  { label: "linkedin", href: "https://linkedin.com/in/arthurzop" },
  { label: "substack", href: "https://substack.com/@arthurzop" },
  { label: "github", href: "https://github.com/arthurzop" },
  { label: "cv", href: "/cv.pdf" },
];

const EMAIL = "medeirosartur48@gmail.com";

export function AboutPreview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <Section id="about" className="bg-off-white/50 items-center">
      <div className="font-bricolage flex flex-col gap-2 w-full">
        <h2 className="font-bricolage text-4xl md:text-5xl font-bold capitalize">
          /sobre mim
        </h2>
        <p className="text-gs-400 hover:text-gs-600 flex items-center gap-2 w-fit">
          <span>↳</span> um UI &amp; Product Designer de SP - Brasil.
        </p>
      </div>

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 24 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="flex flex-col xl:flex-row justify-between w-full gap-12"
      >
        <DitherHover
          src={artur.src}
          alt="me :)"
          sizes="(min-width: 1280px) 40vw, 100vw"
          className="aspect-video w-full"
        />

        <div className="flex flex-col justify-between gap-8 lg:w-200">
          <div className="flex flex-col gap-4">
            <h3 className="font-bricolage font-semibold text-2xl">
              Oii! Sou o Artur Medeiros
            </h3>
            <p className="text-gs-600 leading-relaxed">
              Sou um UI &amp; Product Designer e trabalho principalmente com
              produtos digitais. Também atuo com desenvolvimento web, identidade
              visual e direção de arte, sempre olhando para a relação entre
              interface, percepção e experiência.
            </p>
            <p className="text-gs-600 leading-relaxed">
              Além dos projetos para clientes, eu trato o design como uma
              prática de pesquisa. Gosto de investigar os conceitos que
              sustentam uma interface, e costumo construir pequenas ferramentas
              quando o processo pede. Registrar as razões por trás de cada
              decisão é o que faz um trabalho poder ser explicado e refeito.
            </p>
            <p className="text-gs-600 leading-relaxed">
              Este portfólio reúne o que faço e o que ando pensando. A ideia de{" "}
              <span className="underline decoration-dotted decoration-gs-500 underline-offset-4">
                evergreen
              </span>{" "}
              aparece por aqui como uma direção: trabalhos que continuam fazendo
              sentido depois que a novidade passa. Não é uma regra fechada, mas
              é o que tento seguir quando decido o que entra.
            </p>
          </div>

          <div className="flex flex-col gap-4 h-fit">
            <span>entre em contato ou veja mais do meu trabalho:</span>
            <div className="flex flex-wrap gap-2">
              {links.map((link) => (
                <LinkButton
                  key={link.label}
                  text={link.label}
                  href={link.href}
                ></LinkButton>
              ))}
              <button
                onClick={handleCopy}
                className="isolate cursor-pointer flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/45 px-6 py-1.5 font-geist text-sm text-gs-700 shadow-sm backdrop-blur-md transition-colors hover:bg-white/65 hover:text-night-black"
              >
                {copied ? "copiado!" : EMAIL}
                {copied ? (
                  <Check size={14} className="text-green-700" />
                ) : (
                  <Copy size={14} />
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
