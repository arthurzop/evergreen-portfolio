import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { BackLink } from "@/components/ui/BackLink";
import { writing } from "#site/content";

export const metadata: Metadata = {
  title: "Escrita — Artur Medeiros",
  description:
    "Ensaios, pesquisas e reflexões sobre design para além da interface.",
  alternates: {
    canonical: "/writing",
  },
  openGraph: {
    title: "Escrita — Artur Medeiros",
    description:
      "Ensaios, pesquisas e reflexões sobre design para além da interface.",
    url: "/writing",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Escrita — Artur Medeiros",
    description:
      "Ensaios, pesquisas e reflexões sobre design para além da interface.",
  },
};

export default function WritingIndexPage() {
  const articles = [...writing].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  return (
    <main className="px-4 md:px-24 2xl:px-64 pt-32 pb-16 flex flex-col gap-12 font-geist bg-off-white/50 min-h-screen">
      <div className="lg:fixed inset-x-4 md:inset-x-16 2xl:inset-x-64 top-8 z-20 mx-2">
        <BackLink href="/" label="home" />
      </div>
      <div className="font-bricolage flex flex-col gap-2">
        <h1 className="text-4xl md:text-6xl font-bold capitalize">/escrita</h1>
        <p className="text-gs-400 flex items-center gap-2 w-fit">
          <span>↳</span> ensaios, pesquisas e reflexões sobre design para além
          da interface.
        </p>
      </div>

      <div className="flex flex-col gap-8">
        {articles.map((article) => (
          <Link
            key={article.slug}
            href={`/writing/${article.slug}`}
            className="group flex flex-col lg:flex-row gap-6 items-start lg:items-center"
          >
            <div className="relative aspect-video w-full lg:w-64 shrink-0 rounded-xl overflow-hidden">
              <Image
                src={article.cover.src}
                alt={article.title}
                fill
                className="object-cover transition-transform group-hover:scale-[1.02]"
                sizes="(min-width: 1024px) 256px, 100vw"
              />
            </div>
            <div className="flex flex-col gap-1 flex-1 w-full">
              <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
                <h3 className="font-semibold text-2xl font-bricolage">
                  {article.title}
                </h3>
                <span className="text-xs text-gray-400 shrink-0">
                  {new Date(article.date).toLocaleDateString("pt-BR", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                    timeZone: "UTC",
                  })}
                </span>
              </div>
              <p className="text-sm text-gray-500 max-w-xl">
                {article.description}
              </p>
              <span className="inline-flex items-center gap-1 text-sm mt-2 text-gray-700 group-hover:text-green-700 transition-colors w-fit">
                ver <ArrowUpRight size={14} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
