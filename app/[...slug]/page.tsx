import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticlePage } from "@/components/article-page";
import { getPage, pages, pathFromSlug } from "@/lib/content";
import { siteConfig, siteName, siteUrl } from "@/lib/site";

type PageProps = {
  params: Promise<{ slug?: string[] }>;
};

export function generateStaticParams() {
  return pages
    .filter((page) => page.path !== "/")
    .map((page) => ({ slug: page.path.split("/").filter(Boolean) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const path = pathFromSlug(slug);
  const page = getPage(path);

  if (!page) return {};

  return {
    title: page.title,
    description: page.description,
    keywords: [page.keyword, siteConfig.gameName, page.section],
    alternates: { canonical: page.path },
    openGraph: {
      type: "article",
      siteName,
      title: page.title,
      description: page.description,
      url: `${siteUrl}${page.path}`,
      images: [{ url: "/og.svg", width: 1200, height: 630, alt: `${page.title} on ${siteName}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: ["/og.svg"],
    },
  };
}

export default async function ContentPage({ params }: PageProps) {
  const { slug } = await params;
  const page = getPage(pathFromSlug(slug));

  if (!page) notFound();

  return <ArticlePage page={page} />;
}
