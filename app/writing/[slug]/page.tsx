import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { writing } from "#site/content";
import { orderedWriting } from "@/lib/content-order";
import { RegisterToc } from "@/components/layout/RegisterToc";
import { MdxContent } from "@/components/project/MdxContent";
import { ArticleHeader } from "@/components/article/ArticleHeader";
import { ProjectNav } from "@/components/project/ProjectNav";
import SpyNav from "@/components/layout/SpyNav";

export function generateStaticParams() {
  return writing.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = writing.find((a) => a.slug === slug);
  if (!article) return {};

  return {
    title: `${article.title} — Artur Medeiros`,
    description: article.description,
    alternates: {
      canonical: `/writing/${article.slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.description,
      url: `/writing/${article.slug}`,
      type: "article",
      publishedTime: article.date,
      authors: ["Artur Medeiros"],
      images: [
        {
          url: article.cover.src,
          width: article.cover.width,
          height: article.cover.height,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
      images: [article.cover.src],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = orderedWriting.findIndex((a) => a.slug === slug);
  const article = orderedWriting[index];
  if (!article) notFound();

  const prev = orderedWriting[index - 1];
  const next = orderedWriting[index + 1];
  const toc = article.toc.map((h) => ({ id: h.id, label: h.label }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    author: {
      "@type": "Person",
      name: "Artur Medeiros",
      url: "https://www.arturmedeiros.com.br",
    },
    image: `https://www.arturmedeiros.com.br${article.cover.src}`,
    mainEntityOfPage: `https://www.arturmedeiros.com.br/writing/${article.slug}`,
  };

  return (
    <article className="px-4 md:px-24 2xl:px-64 pt-32 pb-8 flex flex-col gap-16 font-geist mx-auto w-full bg-off-white/50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SpyNav />
      <RegisterToc items={toc} />
      <ArticleHeader article={article} />
      <ProjectNav
        prev={prev}
        next={next}
        fixed
        basePath="/writing"
        backLabel="Todos os Textos"
      />
      <div className="article prose prose-neutral max-w-none prose-h2:font-bricolage prose-h2:text-3xl prose-h2:font-bold prose-h2:mt-16 prose-h2:mb-4 prose-h3:font-bricolage prose-h3:text-xl prose-h3:font-semibold prose-h3:mt-8 prose-p:text-gray-600 prose-p:leading-relaxed prose-strong:text-black text-justify">
        <MdxContent code={article.body} />
      </div>

      <ProjectNav
        prev={prev}
        next={next}
        basePath="/writing"
        backLabel="Todos os Textos"
      />
    </article>
  );
}
