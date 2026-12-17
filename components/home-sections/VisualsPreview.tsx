"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, type Variants } from "motion/react";
import { Section } from "@/components/layout/Section";
import { featuredVisuals, orderedVisuals } from "@/lib/content-order";
import { VisualModal } from "@/components/visuals/VisualModal";
import { LinkButton } from "../ui/LinkButton";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const card: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

const ROW_HEIGHT = 280;

type Visual = (typeof orderedVisuals)[number];

export function VisualsPreview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  const featured = featuredVisuals.slice(0, 3);
  const openIndex = orderedVisuals.findIndex((v) => v.slug === openSlug);
  const openVisual: Visual | null =
    openIndex >= 0 ? orderedVisuals[openIndex] : null;

  return (
    <Section id="visuals" className="justify-between bg-off-white/50">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="font-bricolage flex flex-col gap-2">
          <h2 className="font-bricolage text-4xl md:text-5xl font-bold capitalize">/visuals</h2>
          <p className="text-gs-400 hover:text-gs-600 flex items-center gap-2 w-fit">
            <span>↳</span> peças gráficas soltas: social media, email marketing,
            design gráfico, etc.
          </p>
        </div>
        <LinkButton text="ver todos os visuais" href="/visuals" />
      </div>

      <motion.div
        ref={ref}
        variants={container}
        initial="hidden"
        animate={isInView ? "show" : "hidden"}
        className="flex flex-wrap gap-4"
      >
        {featured.map((visual) => {
          const ratio = visual.images[0].width / visual.images[0].height;

          return (
            <motion.button
              key={visual.slug}
              variants={card}
              onClick={() => setOpenSlug(visual.slug)}
              style={{ flexGrow: ratio, flexBasis: `${ratio * ROW_HEIGHT}px` }}
              className="group min-w-0 cursor-pointer"
            >
              <Image
                src={visual.images[0].src}
                alt={visual.title}
                width={visual.images[0].width}
                height={visual.images[0].height}
                className="block h-auto w-full rounded-xl border border-white/30 transition-transform duration-300 group-hover:scale-[1.01]"
                sizes="(min-width: 768px) 33vw, 50vw"
              />
            </motion.button>
          );
        })}
      </motion.div>

      {openVisual && (
        <VisualModal
          key={openVisual.slug}
          visual={openVisual}
          onClose={() => setOpenSlug(null)}
        />
      )}
    </Section>
  );
}
