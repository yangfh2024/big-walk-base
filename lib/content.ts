import pagesData from "@/content/pages.json";

export type Fact = {
  label: string;
  value: string;
};

export type ContentSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type Faq = {
  question: string;
  answer: string;
};

export type Source = {
  title: string;
  url: string;
  tier: 1 | 2 | 3;
  kind: "official" | "editorial" | "community";
};

export type EvidenceStatus = "verified" | "partial" | "pending";

export type PageContent = {
  path: string;
  heroImagePath?: string;
  keyword: string;
  title: string;
  description: string;
  section: string;
  pageType: string;
  status: string;
  reviewedAt: string;
  evidenceStatus: EvidenceStatus;
  answer: string;
  facts: Fact[];
  sections: ContentSection[];
  faqs: Faq[];
  sources: Source[];
  relatedPaths: string[];
};

export const pages = pagesData as PageContent[];
export const pageByPath = new Map(pages.map((page) => [page.path, page]));

export function pathFromSlug(slug: string[] | undefined) {
  return slug?.length ? `/${slug.join("/")}/` : "/";
}

export function getPage(path: string) {
  return pageByPath.get(path);
}

export function getRelatedPages(page: PageContent) {
  return page.relatedPaths
    .map((path) => pageByPath.get(path))
    .filter((relatedPage): relatedPage is PageContent => Boolean(relatedPage));
}

export function getSectionPages(section: string) {
  return pages.filter((page) => page.section === section && page.path !== "/");
}

export function getIndexablePages() {
  return pages.filter((page) => page.evidenceStatus !== "pending");
}
