"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useInView,
  type Variants,
} from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { featuredWriting, orderedWriting } from "@/lib/content-order";
import { LinkButton } from "../ui/LinkButton";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const card: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

const chronologicalWriting = [...orderedWriting].reverse();

function writingCode(slug: string) {
  const index = chronologicalWriting.findIndex(
    (article) => article.slug === slug,
  );
  return `W.${String(index + 1).padStart(3, "0")}`;
}

export function WritingPreview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });

  const articles = featuredWriting.slice(0, 3);
  const [activeSlug, setActiveSlug] = useState(articles[0]?.slug ?? "");
  const [pendingSlug, setPendingSlug] = useState<string | null>(null);

  const displayedSlug = pendingSlug ?? activeSlug;
  const lead =
    articles.find((article) => article.slug === displayedSlug) ?? articles[0];
  const rest = articles.filter(
    (article) => article.slug !== activeSlug && article.slug !== displayedSlug,
  );

  return (
    <Section id="writing" className="justify-between bg-off-white/50">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="font-bricolage flex flex-col gap-2">
          <h2 className="font-bricolage text-4xl md:text-5xl font-bold capitalize">/escrita</h2>
          <p className="text-gs-400 hover:text-gs-600 flex items-center gap-2 w-fit">
            <span>↳</span> ensaios, pesquisas e reflexões sobre design para além
            da interface.
          </p>
        </div>
        <LinkButton text="ver todos os textos" href="/writing" />
      </div>

      <motion.div
        ref={ref}
        variants={container}
        initial="hidden"
        animate={isInView ? "show" : "hidden"}
        className="flex flex-col gap-8"
      >
        <AnimatePresence
          mode="wait"
          onExitComplete={() => {
            if (pendingSlug) {
              setActiveSlug(pendingSlug);
              setPendingSlug(null);
            }
          }}
        >
          {lead && (
            <motion.article
              key={lead.slug}
              variants={card}
              exit={{
                opacity: 0,
                y: -12,
                transition: { duration: 0.2, ease: "easeIn" },
              }}
            >
              <div className="group grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
                <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-white/40">
                  <Image
                    src={lead.cover.src}
                    alt={lead.title}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 58vw, 100vw"
                  />
                </div>
                <div className="flex flex-col gap-4">
                  <span className="font-bricolage text-sm text-gs-500">
                    {writingCode(lead.slug)}
                  </span>

                  <h3 className="font-bricolage text-3xl md:text-4xl font-bold">
                   / {lead.title}
                  </h3>
                  <p className="text-sm md:text-base text-gs-600 max-w-xl">
                    {lead.description}
                  </p>
                  <Link
                    href={`/writing/${lead.slug}`}
                    className="group/cta mt-2 inline-flex w-fit items-center gap-1.5 self-end text-sm  text-night-black underline decoration-gs-400 underline-offset-4 transition-colors hover:text-green-700 hover:decoration-green-700"
                  >
                    ler texto completo
                    <ArrowUpRight
                      size={14}
                      
                    />
                  </Link>
                </div>
              </div>
            </motion.article>
          )}
        </AnimatePresence>

        {rest.length > 0 && (
          <motion.div
            variants={container}
            className="flex flex-col gap-px overflow-hidden rounded-xl border border-white/30 bg-white/20"
          >
            <AnimatePresence>
              {rest.map((article) => {
                return (
                  <motion.div
                    key={article.slug}
                    variants={card}
                    layout
                    exit={{
                      opacity: 0,
                      x: 12,
                      transition: { duration: 0.18, ease: "easeIn" },
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        if (!pendingSlug) setPendingSlug(article.slug);
                      }}
                      aria-label={`Destacar ${article.title}`}
                      className="group flex w-full cursor-pointer items-center gap-4 bg-off-white/60 px-4 py-4 text-left transition-colors hover:bg-white/60 md:gap-6 md:px-6 md:py-5"
                    >
                      <span className="font-bricolage text-sm text-gs-500 shrink-0">
                        {writingCode(article.slug)}
                      </span>
                      <div className="flex flex-col gap-1 flex-1 md:flex-row md:items-baseline md:justify-between">
                        <h4 className="font-bricolage text-lg md:text-xl font-semibold">
                          {article.title}
                        </h4>
                        <span className="text-xs text-gs-600 shrink-0">
                          {formatDate(article.date)}
                        </span>
                      </div>
                    </button>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </motion.div>
    </Section>
  );
}
